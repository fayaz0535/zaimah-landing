"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { COMPANY, CONTACT_INTERESTS } from "@/lib/site";

type Fields = { name: string; email: string; company: string; interest: string; message: string; website: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "err"; message: string };

const EMPTY: Fields = { name: "", email: "", company: "", interest: "", message: "", website: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (!f.interest) e.interest = "Please choose one.";
  if (f.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  return e;
}

export default function ContactForm() {
  const [form, setForm] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof Fields]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus({ kind: "ok" });
        setForm(EMPTY);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus({
        kind: "err",
        message: res.status === 429
          ? "Too many messages from this connection. Please try again in a little while."
          : data.error || `Something went wrong. Please email us at ${COMPANY.email}.`,
      });
    } catch {
      setStatus({ kind: "err", message: `Network error. Please email us at ${COMPANY.email}.` });
    }
  };

  const field = (name: keyof Fields) => (errors[name] ? "field field--error" : "field");
  const sending = status.kind === "sending";

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-status">
      <div className="form-row">
        <div className={field("name")}>
          <label htmlFor="cf-name">Full name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" value={form.name} onChange={onChange} placeholder="Your name" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
          {errors.name && <span id="cf-name-err" className="field__err">{errors.name}</span>}
        </div>
        <div className={field("email")}>
          <label htmlFor="cf-email">Work email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" value={form.email} onChange={onChange} placeholder="you@company.ae" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} />
          {errors.email && <span id="cf-email-err" className="field__err">{errors.email}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="field">
          <label htmlFor="cf-company">Company <span className="muted" style={{ fontWeight: 400 }}>(optional)</span></label>
          <input id="cf-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={onChange} placeholder="Your company" />
        </div>
        <div className={field("interest")}>
          <label htmlFor="cf-interest">I&apos;m interested in</label>
          <div className="select-wrap">
            <select id="cf-interest" name="interest" value={form.interest} onChange={onChange} required aria-invalid={!!errors.interest}>
              <option value="">Select one…</option>
              {CONTACT_INTERESTS.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
            <ChevronDown size={16} aria-hidden="true" />
          </div>
          {errors.interest && <span className="field__err">{errors.interest}</span>}
        </div>
      </div>

      <div className={field("message")}>
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" name="message" value={form.message} onChange={onChange} placeholder="What are you working on? What would success look like?" required rows={4} aria-invalid={!!errors.message} />
        {errors.message && <span className="field__err">{errors.message}</span>}
      </div>

      {/* Honeypot: real users never see or fill this */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={onChange} />
      </div>

      <button type="submit" className="btn btn--primary btn--lg" style={{ width: "100%" }} disabled={sending}>
        {sending ? "Sending…" : "Send message"}
      </button>

      <div id="form-status" role="status" aria-live="polite">
        {status.kind === "ok" && <div className="form-status form-status--ok">Thanks, your message is on its way. We&apos;ll reply {COMPANY.responseTime}.</div>}
        {status.kind === "err" && <div className="form-status form-status--err">{status.message}</div>}
      </div>

      <p className="form-note">No spam. We only use your details to respond to this enquiry.</p>
    </form>
  );
}
