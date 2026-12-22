import { useRef, useState } from "react";
import { Copy, Mail } from "lucide-react";
import { socialLinks } from "../data/socialLinks";
import { btnPrimary, btnSecondary } from "../lib/classes";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import SocialLinks from "./SocialLinks";

const emptyForm = { name: "", email: "", subject: "", message: "" };

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.subject.trim().length < 3) errors.subject = "Enter a subject (at least 3 characters).";
  if (values.message.trim().length < 20) errors.message = "Enter a message (at least 20 characters).";
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ffb4b4]">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const fieldClass =
  "w-full rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-sm text-ink outline-none transition placeholder:text-faint focus:border-accent";

export default function Contact() {
  const [values, setValues] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [sendError, setSendError] = useState("");
  const [copyNote, setCopyNote] = useState("");
  const [emailNote, setEmailNote] = useState("");
  const refs = {
    name: useRef(null),
    email: useRef(null),
    subject: useRef(null),
    message: useRef(null),
  };
  function update(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (status === "invalid" || status === "failed") setStatus("idle");
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    setSendError("");
    const fields = Object.keys(nextErrors);
    if (fields.length) {
      setStatus("invalid");
      refs[fields[0]].current?.focus();
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 12000);
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${socialLinks.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _subject: values.subject.trim(),
          _replyto: values.email.trim(),
          _template: "table",
          _url: window.location.href,
        }),
      });
      const result = await response.json().catch(() => ({}));
      const accepted = result.success === true || result.success === "true";
      if (!response.ok || !accepted) {
        const message = String(result.message || "The mail service could not deliver this message.");
        if (/activ/i.test(message)) {
          throw new Error(
            `FormSubmit sent an activation link to ${socialLinks.email}. Open that email and confirm it once, then send this message again.`,
          );
        }
        throw new Error(message);
      }
      setStatus("success");
      setCopyNote("");
    } catch (error) {
      const timedOut = error.name === "AbortError";
      setStatus("failed");
      setSendError(
        timedOut
          ? "The mail service timed out. Use Open email draft below and press Send in your mail app."
          : error.message || "The message could not be sent. Use Open email draft below.",
      );
    } finally {
      window.clearTimeout(timer);
    }
  }

  async function copyMessage() {
    const text = `Name: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyNote("Copied to the clipboard.");
    } catch {
      setCopyNote("Clipboard access was blocked. Select the message and copy it manually.");
    }
  }

  const mailto = `mailto:${socialLinks.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(
    `${values.message}\n\n— ${values.name} (${values.email})`,
  )}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setEmailNote("Email copied.");
    } catch {
      setEmailNote("Clipboard access was blocked. Select the address and copy it manually.");
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <Reveal>
          <SectionHeading index="07" eyebrow="Contact" title="Start a conversation">
            For software development, backend, and AI engineering roles.
          </SectionHeading>

          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-10 items-center justify-center rounded-xl border border-line text-accent">
                <Mail className="size-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-faint">Email</p>
                <a href={`mailto:${socialLinks.email}`} className="font-medium text-ink hover:text-accent">
                  {socialLinks.email}
                </a>
                <button type="button" onClick={copyEmail} className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
                  <Copy className="size-3.5" aria-hidden="true" />
                  Copy email
                </button>
                {emailNote ? <p className="mt-1 text-sm text-cyan">{emailNote}</p> : null}
              </div>
            </div>

            <div>
              <p className="text-sm text-faint">Profiles</p>
              <div className="mt-3">
                <SocialLinks />
              </div>
              <div className="mt-4 space-y-2 text-sm">
                <a href={socialLinks.github} target="_blank" rel="noreferrer" className="block text-muted hover:text-ink">
                  GitHub · {socialLinks.github.replace("https://", "")}
                </a>
                <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="block break-all text-muted hover:text-ink">
                  LinkedIn · {socialLinks.linkedin.replace("https://", "")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="rounded-[1.6rem] border border-line bg-surface/80 p-6 sm:p-7">
            {status === "success" ? (
              <div role="status" className="space-y-4">
                <h3 className="font-display text-2xl font-bold">Message sent</h3>
                <p className="leading-relaxed text-muted">
                  Your message was sent to {socialLinks.email}.
                </p>
                <div className="rounded-2xl border border-line bg-black/20 p-4 text-sm leading-relaxed text-muted">
                  <p className="text-ink">{values.subject}</p>
                  <p className="mt-2">{values.message}</p>
                  <p className="mt-3 text-faint">
                    {values.name} · {values.email}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button type="button" className={btnPrimary} onClick={copyMessage}>
                    Copy message
                  </button>
                  <a className={btnSecondary} href={mailto}>
                    Open email draft
                  </a>
                  <button
                    type="button"
                    className={btnSecondary}
                    onClick={() => {
                      setValues(emptyForm);
                      setStatus("idle");
                      setCopyNote("");
                    }}
                  >
                    Write another
                  </button>
                </div>
                {copyNote ? <p className="text-sm text-cyan">{copyNote}</p> : null}
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="name" label="Name" error={errors.name}>
                    <input
                      ref={refs.name}
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={update}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={fieldClass}
                    />
                  </Field>
                  <Field id="email" label="Email" error={errors.email}>
                    <input
                      ref={refs.email}
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={update}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={fieldClass}
                    />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field id="subject" label="Subject" error={errors.subject}>
                    <input
                      ref={refs.subject}
                      id="subject"
                      name="subject"
                      value={values.subject}
                      onChange={update}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "subject-error" : undefined}
                      className={fieldClass}
                    />
                  </Field>
                </div>
                <div className="mt-4">
                  <Field id="message" label="Message" error={errors.message}>
                    <textarea
                      ref={refs.message}
                      id="message"
                      name="message"
                      rows="6"
                      value={values.message}
                      onChange={update}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      className={fieldClass}
                    />
                  </Field>
                </div>
                {status === "invalid" ? (
                  <p role="alert" className="mt-4 text-sm text-[#ffb4b4]">
                    Fix the highlighted fields before continuing.
                  </p>
                ) : null}
                {status === "failed" ? (
                  <p role="alert" className="mt-4 text-sm text-[#ffb4b4]">
                    {sendError}
                  </p>
                ) : (
                  <p className="mt-4 text-sm text-faint">
                    This sends the message to {socialLinks.email}.
                  </p>
                )}
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="submit" className={`${btnPrimary} disabled:cursor-wait disabled:opacity-70`} disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send message"}
                  </button>
                  {status === "failed" ? (
                    <a className={btnSecondary} href={mailto}>
                      Open email draft
                    </a>
                  ) : null}
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
