import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { useRef, useState } from "react";
import { LIMITS, validateContact } from "../lib/contactValidation";

const EMPTY = { name: "", email: "", message: "", company: "" };
const GENERIC_ERROR = "Something went wrong. Please try again or email directly.";

const fieldClass = (invalid) => `
  mt-1
  w-full
  p-3
  rounded-lg
  bg-bg
  border
  ${invalid ? "border-red-400" : "border-white/10"}
  placeholder:text-muted
  focus:outline-none
  focus:border-accent
  focus:ring-2
  focus:ring-accent
`;

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [errorText, setErrorText] = useState(GENERIC_ERROR);
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };
  // Set synchronously, so a fast double-click can't send twice before React re-renders
  const inFlight = useRef(false);

  const update = (key) => (e) => {
    setForm({ ...form, [key]: e.target.value });
    if (errors[key]) setErrors({ ...errors, [key]: undefined });
  };

  const showFieldErrors = (fieldErrors) => {
    setErrors(fieldErrors);
    const first = ["name", "email", "message"].find((k) => fieldErrors[k]);
    if (first) refs[first].current?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();
    if (inFlight.current) return; // no double submits

    const { errors: fieldErrors } = validateContact(form);
    if (Object.keys(fieldErrors).length) {
      setStatus(null);
      showFieldErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("sending");
    inFlight.current = true;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("sent");
        setForm(EMPTY);
        return;
      }

      const data = await res.json().catch(() => ({}));
      if (res.status === 422 && data.fields) {
        setStatus(null);
        showFieldErrors(data.fields);
        return;
      }
      setErrorText(data.error || GENERIC_ERROR);
      setStatus("error");
    } catch {
      // Network failure: never leave the visitor stuck on "Sending…"
      setErrorText(GENERIC_ERROR);
      setStatus("error");
    } finally {
      inFlight.current = false;
    }
  };

  const sending = status === "sending";

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />

      <main className="flex-grow pt-24 pb-16">
        <div className="wrap">

          {/* Header */}
          <div className="mb-12">
            <h1 data-reveal="mask" className="text-4xl font-semibold tracking-tight">
              <span className="mask-line"><span className="mask-inner">Contact</span></span>
            </h1>
            <p data-reveal="up" style={{ "--rd": "150ms" }} className="text-muted mt-3 max-w-xl">
              Currently open to full-time opportunities in forecasting, machine learning, and analytics.
            </p>
          </div>

          <div data-stagger="90" style={{ "--rd": "250ms" }} className="grid gap-8 md:grid-cols-2">

            {/* LEFT — Contact Info */}
            <div data-reveal="up" className="section-card">
              <h3 className="text-lg font-semibold">
                Full-Time Roles
              </h3>

              <p className="text-fg/70 mt-2">
                I'm actively seeking full-time positions and typically respond within 1-2 business days.
              </p>

              <div className="mt-6">
                <div className="text-sm text-fg/70">
                  Direct Email
                </div>
                <a
                  href="mailto:arnav.parashar2000@gmail.com"
                  className="block mt-1 font-medium text-fg hover:underline"
                >
                  arnav.parashar2000@gmail.com
                </a>
              </div>

              <div className="mt-4 text-sm text-fg/70">
                Connect on{" "}
                <a
                  href="https://www.linkedin.com/in/arnav-parashar-920212240/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-fg underline"
                >
                  LinkedIn
                </a>
                {" "}for professional inquiries
              </div>

              <div className="mt-8">
                <h4 className="font-medium">
                  Current Focus
                </h4>
                {/* div, not p: a <ul> inside a <p> is invalid HTML and broke hydration */}
                <div className="text-fg/70 mt-2">
                  Seeking full-time roles in:
                  <ul className="mt-2 ml-4 list-disc text-fg/70">
                    <li>Time Series Forecasting</li>
                    <li>Machine Learning Engineering</li>
                    <li>Data Analytics & Business Intelligence</li>
                    <li>Data Science & Statistical Modeling</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* RIGHT — Form */}
            <div data-reveal="up" className="section-card">
              <h3 className="text-lg font-semibold">
                Job Opportunity Form
              </h3>

              <p className="text-fg/70 mt-2">
                Please share details about the full-time position, including role, requirements, and company information.
              </p>

              <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
                <div>
                  <label htmlFor="contact-name" className="text-sm text-fg/70">
                    Your Name
                  </label>
                  <input
                    ref={refs.name}
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={LIMITS.name}
                    value={form.name}
                    onChange={update("name")}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Recruiter / Hiring Manager name"
                    className={fieldClass(errors.name)}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-sm text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="text-sm text-fg/70">
                    Work Email
                  </label>
                  <input
                    ref={refs.email}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={LIMITS.email}
                    value={form.email}
                    onChange={update("email")}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@company.com"
                    className={fieldClass(errors.email)}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-sm text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="text-sm text-fg/70">
                    Job Details
                  </label>
                  <textarea
                    ref={refs.message}
                    id="contact-message"
                    name="message"
                    required
                    maxLength={LIMITS.message}
                    value={form.message}
                    onChange={update("message")}
                    aria-invalid={errors.message ? "true" : undefined}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                    placeholder={"Please include:\n• Job title & level\n• Company name\n• Key responsibilities\n• Required skills/technologies\n• Location (remote/onsite/hybrid)\n• Compensation range (if available)"}
                    className={`${fieldClass(errors.message)} h-48 resize-none`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-sm text-red-400">{errors.message}</p>
                  )}
                </div>

                {/* Honeypot: hidden from people and assistive tech; bots fill it in */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.company}
                    onChange={update("company")}
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-fg/70">
                    I'll review and respond promptly.
                  </span>

                  <button
                    type="submit"
                    disabled={sending}
                    aria-busy={sending}
                    className="btn-solid w-full whitespace-nowrap disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                  >
                    Submit Opportunity
                  </button>
                </div>

                <div className="pt-2" role="status" aria-live="polite">
                  {status === "sending" && (
                    <div className="text-fg/70">Sending…</div>
                  )}
                  {status === "sent" && (
                    <div className="text-fg">
                      Thank you! I'll review this opportunity and get back to you soon.
                    </div>
                  )}
                  {status === "error" && (
                    <div className="text-red-400">
                      {errorText}
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
