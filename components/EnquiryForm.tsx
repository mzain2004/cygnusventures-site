"use client";

import { useEffect, useRef, useState } from "react";
import { ENGAGEMENTS, LIMITS, TIMELINES, validate, type FieldErrors } from "@/lib/enquiry";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site";

type Status = "idle" | "submitting" | "sent" | "error";

/** Builds a mailto link carrying the visitor's answers, used when the form cannot send. */
function fallbackMailto(raw: Record<string, string>) {
  const lines = [
    `Name: ${raw.name ?? ""}`,
    `Work email: ${raw.email ?? ""}`,
    `Company: ${raw.company ?? ""}`,
    `Primary domain: ${raw.domain ?? ""}`,
    `Engagement: ${raw.engagement ?? ""}`,
    `Timeline: ${raw.timeline ?? ""}`,
    "",
    raw.message ?? "",
  ];
  const subject = `Website enquiry: ${raw.engagement ?? ""}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}

const SERVER_MESSAGES: Record<string, string> = {
  "rate-limited": "Too many enquiries from this connection in a short time. Please wait a few minutes, or email us directly.",
  "not-configured": "Our form could not send this just now. Use the button below to send the same details from your own email.",
  "send-failed": "Your enquiry could not be sent. Nothing was delivered. Use the button below to send the same details from your own email.",
  "too-large": "The message is too long. Please shorten it and try again.",
};

/**
 * Enquiry form. Submits to /api/enquiry, which sends the enquiry to the company inbox through Brevo.
 * Without JavaScript the browser posts the form and the server redirects to a result page.
 */
export default function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState("");
  const [mailtoHref, setMailtoHref] = useState("");
  const startedAt = useRef(0);
  // Browser validation stays on until scripts run, so the no-JavaScript form still checks required fields.
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
    if (formRef.current) formRef.current.noValidate = true;
  }, []);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
    if (status === "error") summaryRef.current?.focus();
  }, [status]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const raw = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { errors: clientErrors } = validate(raw);
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      setServerError("");
      setStatus("error");
      return;
    }
    setErrors({});
    setServerError("");
    setMailtoHref("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...raw, startedAt: startedAt.current }),
      });
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: FieldErrors };
      if (res.ok && body.ok) {
        setStatus("sent");
        return;
      }
      setErrors(body.errors ?? {});
      const hasFieldErrors = !!body.errors && Object.keys(body.errors).length > 0;
      setServerError(hasFieldErrors ? "" : SERVER_MESSAGES[body.error ?? ""] ?? SERVER_MESSAGES["send-failed"]);
      if (!hasFieldErrors && body.error !== "too-large") setMailtoHref(fallbackMailto(raw));
      setStatus("error");
    } catch {
      setServerError("We could not reach the server. Use the button below to send the same details from your own email.");
      setMailtoHref(fallbackMailto(raw));
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="grid gap-3 outline-none">
        <h3 className="font-display text-[1.875rem] font-semibold leading-tight">Thank you, your enquiry was received</h3>
        <p className="text-slate">
          It has been accepted for delivery to {CONTACT_EMAIL}. We are available during US and EU business hours and will reply to the email address you gave.
        </p>
        <p className="text-slate">
          Want to talk sooner?{" "}
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="font-semibold text-gold-ink underline-offset-4 hover:underline hover:text-gold-deep">
            Book a consultation
          </a>
          .
        </p>
      </div>
    );
  }

  const errorList = Object.entries(errors) as [keyof FieldErrors, string][];
  const fieldProps = (name: keyof FieldErrors) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : undefined,
  });
  const err = (name: keyof FieldErrors) =>
    errors[name] ? (
      <p id={`f-${name}-error`} className="mt-1.5 text-sm font-medium text-[#9A2E1F]">
        {errors[name]}
      </p>
    ) : null;

  return (
    <form action="/api/enquiry" method="post" ref={formRef} onSubmit={onSubmit} className="grid gap-5" aria-busy={status === "submitting"}>
      {status === "error" && (errorList.length > 0 || serverError) && (
        <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-ui-sm border border-[#E3B9AF] bg-[#FBEDEA] px-4 py-3 text-sm text-[#7A2418] outline-none">
          {serverError ? (
            <>
              <p>{serverError}</p>
              {mailtoHref && (
                <a href={mailtoHref} className="btn btn-dark btn-compact mt-3 inline-flex">
                  Email this enquiry
                </a>
              )}
            </>
          ) : (
            <>
              <p className="font-semibold">Please correct {errorList.length === 1 ? "this field" : "these fields"}:</p>
              <ul className="mt-1 list-disc pl-5">
                {errorList.map(([name, msg]) => (
                  <li key={name}>
                    <a href={`#f-${name}`} className="inline-flex min-h-6 items-center underline-offset-2 hover:underline">
                      {msg}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="field-label">Name</label>
          <input id="f-name" name="name" className="field" autoComplete="name" required maxLength={LIMITS.name} {...fieldProps("name")} />
          {err("name")}
        </div>
        <div>
          <label htmlFor="f-email" className="field-label">Work email</label>
          <input id="f-email" name="email" type="email" className="field" autoComplete="email" required maxLength={LIMITS.email} {...fieldProps("email")} />
          {err("email")}
        </div>
        <div>
          <label htmlFor="f-company" className="field-label">Company <span className="font-normal text-slate">(optional)</span></label>
          <input id="f-company" name="company" className="field" autoComplete="organization" maxLength={LIMITS.company} {...fieldProps("company")} />
          {err("company")}
        </div>
        <div>
          <label htmlFor="f-domain" className="field-label">Primary domain <span className="font-normal text-slate">(optional)</span></label>
          <input id="f-domain" name="domain" className="field" placeholder="example.com" inputMode="url" autoCapitalize="none" spellCheck={false} maxLength={LIMITS.domain} {...fieldProps("domain")} />
          {err("domain")}
        </div>
      </div>
      <div className="grid gap-5">
        <div>
          <label htmlFor="f-engagement" className="field-label">Engagement</label>
          <select id="f-engagement" name="engagement" className="field" defaultValue={ENGAGEMENTS[0].value} required {...fieldProps("engagement")}>
            {ENGAGEMENTS.map((e) => (
              <option key={e.value} value={e.value}>
                {e.label}
              </option>
            ))}
          </select>
          {err("engagement")}
        </div>
        <div>
          <label htmlFor="f-timeline" className="field-label">Timeline</label>
          <select id="f-timeline" name="timeline" className="field" defaultValue="No fixed deadline" {...fieldProps("timeline")}>
            {TIMELINES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err("timeline")}
        </div>
      </div>
      <div>
        <label htmlFor="f-message" className="field-label">What should we know? <span className="font-normal text-slate">(optional)</span></label>
        <textarea id="f-message" name="message" className="field" maxLength={LIMITS.message} aria-invalid={errors.message ? true : undefined} aria-describedby={`f-message-hint${errors.message ? " f-message-error" : ""}`} />
        <p id="f-message-hint" className="field-hint">
          For example, what the buyer has asked for, in general terms. Please don&apos;t send passwords or confidential documents. Up to {LIMITS.message.toLocaleString("en-US")} characters.
        </p>
        {err("message")}
      </div>

      {/* Spam trap: hidden from people and assistive technology, filled in by some bots. */}
      <div className="absolute -left-[9999px] size-px overflow-hidden" aria-hidden="true">
        <label htmlFor="f-website">Leave this field empty</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-dark btn-lg" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </button>
        <p className="text-sm text-slate">
          We use your details only to reply. Prefer email? Write to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-gold-ink underline-offset-4 hover:underline hover:text-gold-deep">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
      <p className="sr-only" role="status">
        {status === "submitting" ? "Sending your enquiry" : ""}
      </p>
    </form>
  );
}
