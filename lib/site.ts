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
 * Unpublished work (prices awaiting approval, draft posts, draft legal pages, design review pages)
 * is hidden by default. It is shown only on Vercel preview deployments (VERCEL_ENV=preview), or
 * locally when SHOW_UNPUBLISHED=1 is set. Production, local builds and anything without these
 * variables fail closed.
 */
export const IS_PREVIEW = process.env.VERCEL_ENV === "preview" || process.env.SHOW_UNPUBLISHED === "1";

/**
 * Prices are prepared for approval. They show on preview links, and on production only once
 * PUBLISH_PRICES=1 is set in Vercel (Production) and the site is rebuilt.
 */
export const PRICES_PUBLISHED = process.env.PUBLISH_PRICES === "1";
export const SHOW_PRICES = IS_PREVIEW || PRICES_PUBLISHED;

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
