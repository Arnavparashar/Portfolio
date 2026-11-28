// Shared by the contact form (pages/contact.js) and its API route
// (pages/api/contact.js) so both enforce the same rules and messages.

export const LIMITS = { name: 100, email: 254, message: 5000 };

// Something@something.tld – rejects "a@b" and addresses with spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact({ name = "", email = "", message = "" }) {
  const errors = {};
  const n = String(name).trim();
  const e = String(email).trim();
  const m = String(message).trim();

  if (!n) errors.name = "Enter your name.";
  else if (n.length > LIMITS.name) errors.name = `Keep your name under ${LIMITS.name} characters.`;

  if (!e) errors.email = "Enter your email address.";
  else if (e.length > LIMITS.email || !EMAIL_RE.test(e)) errors.email = "Enter a valid email address, like name@company.com.";

  if (!m) errors.message = "Enter the details of your message.";
  else if (m.length > LIMITS.message) errors.message = `Keep your message under ${LIMITS.message} characters.`;

  return { errors, values: { name: n, email: e, message: m } };
}
