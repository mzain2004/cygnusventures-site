export const SITE_URL = "https://cygnusventures.dev";
export const SITE_NAME = "Cygnus Ventures";
export const BLOG_TITLE = "Cygnus Ventures Blog";
export const BLOG_DESCRIPTION =
  "Practical notes on enterprise security reviews, questionnaires and external security for B2B SaaS teams, from Cygnus Ventures.";
export const DEFAULT_AUTHOR = "Muhammad Zain";

export const SITE_TAGLINE = "We fix what your buyer's security review will find, before it stalls the deal.";
export const SITE_DESCRIPTION =
  "Security readiness for B2B SaaS teams of 5 to 50 selling to larger companies: a Complimentary External Security Review, a fixed two-week Security Readiness Sprint, and Continuous Security Advisory.";
export const CONTACT_EMAIL = "contact@cygnusventures.dev";
export const BOOKING_URL = "https://calendly.com/m-zain04/30min";
export const LINKEDIN_URL = "https://www.linkedin.com/company/cygnus-ventures-smc-pvt-ltd";

/**
 * Preview links (and local builds) show work that is waiting for approval: published prices,
 * draft blog posts and draft legal pages. The live site (VERCEL_ENV=production) hides them.
 */
export const IS_PREVIEW = process.env.VERCEL_ENV !== "production";

function mailto(subject: string, body: string) {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const REVIEW_MAILTO = mailto(
  "Request: Complimentary External Security Review",
  "Company name: \nPrimary domain: \nWhat prompted the request (for example an upcoming security review): \n\nWe understand the review uses passive checks of public information only.",
);
export const SPRINT_MAILTO = mailto(
  "Enquiry: Security Readiness Sprint",
  "Company name: \nPrimary domain: \nTeam size: \nWhat is driving this (for example a buyer questionnaire or a deadline): \nPreferred start date: ",
);
export const ADVISORY_MAILTO = mailto(
  "Enquiry: Continuous Security Advisory",
  "Company name: \nPrimary domain: \nHow often you receive security questionnaires: \nAnything else we should know: ",
);
