import { validateContact } from "../../lib/contactValidation";

// Contact form endpoint: validates the message and emails it to you through
// Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
//
// Required environment variables (set in .env.local and in Vercel):
//   RESEND_API_KEY      API key from resend.com
//   CONTACT_TO_EMAIL    where messages are delivered (your inbox)
// Optional:
//   CONTACT_FROM_EMAIL  verified sender, e.g. "Portfolio <hello@yourdomain.com>".
//                       Defaults to Resend's test sender, which can only deliver
//                       to the email address that owns the Resend account.

export const config = {
  api: { bodyParser: { sizeLimit: "32kb" } },
};

// Best-effort rate limit: 5 messages per IP per 10 minutes. Kept in memory,
// so it resets when a serverless instance is recycled; it stops bursts, not
// a determined attacker.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const body = req.body || {};

  // Honeypot: a hidden field real visitors never fill in. Pretend success.
  if (body.company) return res.status(200).json({ status: "ok" });

  const { errors, values } = validateContact(body);
  if (Object.keys(errors).length) {
    return res.status(422).json({ error: "Please fix the highlighted fields.", fields: errors });
  }

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) {
    return res.status(429).json({ error: "Too many messages. Please try again later or email directly." });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] Email delivery is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return res.status(503).json({ error: "The form is temporarily unavailable. Please email directly." });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio contact <onboarding@resend.dev>",
        to: [to],
        reply_to: values.email,
        subject: `Portfolio contact from ${values.name}`,
        text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
      }),
    });
    if (!r.ok) {
      // Log the provider's status only; never the visitor's details.
      console.error(`[contact] Resend rejected the message: HTTP ${r.status}`);
      return res.status(502).json({ error: "The message could not be sent. Please try again or email directly." });
    }
  } catch (err) {
    console.error("[contact] Could not reach Resend:", err.message);
    return res.status(502).json({ error: "The message could not be sent. Please try again or email directly." });
  }

  return res.status(200).json({ status: "ok" });
}
