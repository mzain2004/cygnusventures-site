"use client";

import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

// Short labels fit a 320px screen; the full service name goes into the email.
const ENGAGEMENTS = [
  { value: "Complimentary External Security Review", label: "Complimentary review (free)" },
  { value: "Security Readiness Sprint", label: "Security Readiness Sprint" },
  { value: "Continuous Security Advisory", label: "Continuous Security Advisory" },
  { value: "Not sure yet", label: "Not sure yet" },
];

/**
 * Enquiry form with no backend: it opens the visitor's email app with a prepared message to
 * contact@cygnusventures.dev. Without JavaScript the browser's own mailto form submission is used.
 */
export default function EnquiryForm() {
  const [opened, setOpened] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const engagement = get("engagement");
    const subject = `Enquiry: ${engagement} (${get("company") || get("name")})`;
    const body = [
      `Name: ${get("name")}`,
      `Work email: ${get("email")}`,
      `Company: ${get("company")}`,
      `Primary domain: ${get("domain")}`,
      `Engagement: ${engagement}`,
      `Timeline: ${get("timeline")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain" onSubmit={onSubmit} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="field-label">Name</label>
          <input id="f-name" name="name" className="field" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="f-email" className="field-label">Work email</label>
          <input id="f-email" name="email" type="email" className="field" autoComplete="email" required />
        </div>
        <div>
          <label htmlFor="f-company" className="field-label">Company</label>
          <input id="f-company" name="company" className="field" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="f-domain" className="field-label">Primary domain</label>
          <input id="f-domain" name="domain" className="field" placeholder="example.com" inputMode="url" autoCapitalize="none" spellCheck={false} />
        </div>
      </div>
      <div className="grid gap-5">
        <div>
          <label htmlFor="f-engagement" className="field-label">Engagement</label>
          <select id="f-engagement" name="engagement" className="field" defaultValue={ENGAGEMENTS[0].value} required>
            {ENGAGEMENTS.map((e) => (
              <option key={e.value} value={e.value}>
                {e.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-timeline" className="field-label">Timeline</label>
          <select id="f-timeline" name="timeline" className="field" defaultValue="No fixed deadline">
            <option>Security review already in progress</option>
            <option>Within the next month</option>
            <option>Within the next quarter</option>
            <option>No fixed deadline</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="f-message" className="field-label">What should we know?</label>
        <textarea id="f-message" name="message" className="field" aria-describedby="f-message-hint" />
        <p id="f-message-hint" className="field-hint">For example, who the buyer is in general terms, or what the questionnaire asks. Please don&apos;t send passwords or confidential documents.</p>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="submit" className="btn btn-dark btn-lg">Send enquiry</button>
        <p className="text-sm text-slate">Opens your email app with the message ready to send to {CONTACT_EMAIL}.</p>
      </div>
      <p role="status" className="text-sm text-slate">
        {opened ? `If your email app did not open, write to ${CONTACT_EMAIL} directly.` : ""}
      </p>
    </form>
  );
}
