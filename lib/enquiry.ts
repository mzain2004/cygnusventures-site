// Shared rules for the website enquiry form, used by the browser form and the API route.

export const ENGAGEMENTS = [
  { value: "Complimentary External Security Review", label: "Complimentary review (free)" },
  { value: "Security Readiness Sprint", label: "Security Readiness Sprint" },
  { value: "Continuous Security Advisory", label: "Continuous Security Advisory" },
  { value: "Not sure yet", label: "Not sure yet" },
] as const;

export const TIMELINES = [
  "Security review already in progress",
  "Within the next month",
  "Within the next quarter",
  "No fixed deadline",
] as const;

export const LIMITS = { name: 100, email: 254, company: 120, domain: 253, message: 3000 } as const;

export type EnquiryInput = {
  name: string;
  email: string;
  company: string;
  domain: string;
  engagement: string;
  timeline: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryInput, string>>;

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
// A hostname only: letters, digits, hyphens and dots. No scheme, path, port or IP checks are run.
const DOMAIN_RE = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

/** Removes control characters (including CR/LF) and trims. */
export function clean(value: unknown, keepNewlines = false): string {
  const s = typeof value === "string" ? value : "";
  const stripped = keepNewlines ? s.replace(/[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g, "") : s.replace(/[\u0000-\u001F\u007F]/g, " ");
  return stripped.trim();
}

/** Accepts "example.com" or a pasted URL, returns the bare hostname. */
export function normaliseDomain(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, "")
    .replace(/[/?#].*$/, "")
    .replace(/\.$/, "");
}

export function validate(raw: Record<string, unknown>): { data: EnquiryInput; errors: FieldErrors } {
  const data: EnquiryInput = {
    name: clean(raw.name),
    email: clean(raw.email),
    company: clean(raw.company),
    domain: normaliseDomain(clean(raw.domain)),
    engagement: clean(raw.engagement),
    timeline: clean(raw.timeline),
    message: clean(raw.message, true),
  };
  const errors: FieldErrors = {};
  if (!data.name) errors.name = "Enter your name.";
  else if (data.name.length > LIMITS.name) errors.name = `Use ${LIMITS.name} characters or fewer.`;
  if (!data.email) errors.email = "Enter your work email.";
  else if (data.email.length > LIMITS.email || !EMAIL_RE.test(data.email)) errors.email = "Enter a valid email address, like name@company.com.";
  if (data.company.length > LIMITS.company) errors.company = `Use ${LIMITS.company} characters or fewer.`;
  if (data.domain && !DOMAIN_RE.test(data.domain)) errors.domain = "Enter a domain like example.com.";
  if (!ENGAGEMENTS.some((e) => e.value === data.engagement)) errors.engagement = "Choose an engagement.";
  if (data.timeline && !(TIMELINES as readonly string[]).includes(data.timeline)) errors.timeline = "Choose a timeline.";
  if (data.message.length > LIMITS.message) errors.message = `Use ${LIMITS.message} characters or fewer.`;
  return { data, errors };
}
