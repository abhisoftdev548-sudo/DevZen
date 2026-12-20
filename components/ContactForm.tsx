"use client";

import { useRef, useState } from "react";
import Button from "./ui/Button";
import { site } from "@/lib/site";

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "loading" | "success" | "error";

const empty: Fields = { name: "", email: "", subject: "", message: "" };
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please add a short subject.";
  else if (v.subject.length > 120) e.subject = "Keep the subject under 120 characters.";
  if (v.message.trim().length < 10) e.message = "Your message should be at least 10 characters.";
  else if (v.message.length > 2000) e.message = "Please keep your message under 2000 characters.";
  return e;
}

const fieldClass = (invalid: boolean) =>
  `w-full rounded-2xl border bg-panel px-5 py-4 text-[15px] text-white placeholder:text-white/30 transition-colors focus:outline-none ${
    invalid ? "border-red-400/70 focus:border-red-400" : "border-white/15 focus:border-violet"
  }`;

export default function ContactForm() {
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    // Clear an error as soon as the field becomes valid.
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: validate(next)[k] }));
  };

  const onBlur = (k: keyof Fields) => () => setErrors((prev) => ({ ...prev, [k]: validate(values)[k] }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;

    const found = validate(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (honeypot.current?.value) {
      setStatus("success");
      return;
    }

    if (!site.formspreeEndpoint) {
      console.warn("Contact form: set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local to enable submissions.");
      setServerError("This form isn't connected yet. Please reach out through one of our social links instead.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setServerError("");
    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });
      if (res.ok) {
        setStatus("success");
        setValues(empty);
        return;
      }
      const data = (await res.json().catch(() => null)) as { errors?: { message: string }[] } | null;
      setServerError(data?.errors?.map((x) => x.message).join(", ") || "Something went wrong while sending your message.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-[28px] border border-white/10 bg-panel p-8 sm:p-12">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h2 className="display mt-6 text-3xl sm:text-4xl">Message sent.</h2>
        <p className="mt-3 max-w-sm text-white/60">Thanks for reaching out — we&apos;ll get back to you as soon as we can.</p>
        <div className="mt-8">
          <Button variant="outline" arrow={false} onClick={() => setStatus("idle")}>
            Send another message
          </Button>
        </div>
      </div>
    );
  }

  const loading = status === "loading";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5" aria-describedby="form-status">
      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this empty
          <input ref={honeypot} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name}>
          <input
            id="name" name="name" type="text" autoComplete="name" required
            value={values.name} onChange={set("name")} onBlur={onBlur("name")}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Your name" className={fieldClass(!!errors.name)} disabled={loading}
          />
        </Field>
        <Field label="Email" id="email" error={errors.email}>
          <input
            id="email" name="email" type="email" autoComplete="email" required
            value={values.email} onChange={set("email")} onBlur={onBlur("email")}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
            placeholder="you@example.com" className={fieldClass(!!errors.email)} disabled={loading}
          />
        </Field>
      </div>

      <Field label="Subject" id="subject" error={errors.subject}>
        <input
          id="subject" name="subject" type="text" required
          value={values.subject} onChange={set("subject")} onBlur={onBlur("subject")}
          aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined}
          placeholder="What's this about?" className={fieldClass(!!errors.subject)} disabled={loading}
        />
      </Field>

      <Field label="Message" id="message" error={errors.message} hint={`${values.message.length}/2000`}>
        <textarea
          id="message" name="message" required rows={6}
          value={values.message} onChange={set("message")} onBlur={onBlur("message")}
          aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="Tell us about your idea, project or question…" className={`${fieldClass(!!errors.message)} resize-y`} disabled={loading}
        />
      </Field>

      <div className="flex flex-wrap items-center gap-5 pt-2">
        <Button type="submit" variant="violet" disabled={loading} arrow={loading ? false : "up-right"}>
          {loading ? "Sending…" : "Send message"}
        </Button>
        <p id="form-status" role="status" aria-live="polite" className={`text-sm ${status === "error" ? "text-red-300" : "text-white/50"}`}>
          {status === "error" ? serverError : loading ? "Sending your message…" : ""}
        </p>
      </div>
    </form>
  );
}

function Field({
  label, id, error, hint, children,
}: { label: string; id: string; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-white/85">
          {label}
        </label>
        {hint && <span className="font-mono text-[11px] text-white/35">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
