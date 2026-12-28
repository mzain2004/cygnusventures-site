import { ADVISORY_MAILTO, BOOKING_URL, REVIEW_MAILTO, SHOW_PRICES, SPRINT_MAILTO } from "./site";

export type Service = {
  id: string;
  name: string;
  stage: string;
  /** Shown when SHOW_PRICES is on (preview links, or production with PUBLISH_PRICES=1). */
  price: string;
  /** Shown on the live site in place of the price. */
  pricePublic: string;
  priceModel: string;
  duration: string;
  forWhom: string;
  problem: string;
  deliverables: string[];
  benefits: string[];
  next: string;
  cta: { label: string; href: string; external: boolean };
  secondary?: { label: string; href: string; external: boolean };
};

// Deliverables match the confirmed offer scope in agency/PROJECT-CONTEXT.md (section 2).
export const review: Service = {
  id: "complimentary-review",
  name: "Complimentary External Security Review",
  stage: "Start here",
  price: "Free",
  pricePublic: "Free",
  priceModel: "No charge, no obligation",
  duration: "Written findings, typically within a few working days",
  forWhom: "SaaS teams who want an outside view before an enterprise buyer's security team looks.",
  problem: "You don't know what a buyer's security team will see when they check your domain.",
  deliverables: [
    "Up to three prioritised, verified findings from passive checks of public information",
    "Why each one matters to an enterprise buyer, in plain English",
    "An estimate of the effort to fix each finding",
  ],
  benefits: ["A clear, prioritised starting point", "No access to your systems and no call required"],
  next: "Send your domain. We confirm the scope by email, run the passive checks and send the findings in writing. If we find nothing worth reporting, we tell you.",
  cta: { label: "Request a free review", href: REVIEW_MAILTO, external: false },
};

export const sprint: Service = {
  id: "readiness-sprint",
  name: "Security Readiness Sprint",
  stage: "Core engagement",
  price: "$2,500 USD",
  pricePublic: "Fixed fee",
  priceModel: "Fixed fee; scope, fee and deliverables confirmed in writing before work begins",
  duration: "Two weeks from kickoff",
  forWhom: "Teams with an enterprise deal in progress, a security questionnaire to answer or a vendor review coming up.",
  problem: "The buyer is asking for evidence, and there is no security page, policy set or clean external posture to point to.",
  deliverables: [
    "Remediation of the external issues we find, carried out with your team",
    "A public security page for your website",
    "A concise, plain-English security policy pack",
    "One standard security questionnaire completed with you",
  ],
  benefits: [
    "Written answers and evidence ready before the review starts",
    "The common external issues buyers flag addressed",
    "Documents your team can reuse for the next questionnaire",
  ],
  next: "A 30-minute consultation, then a written scope and fixed fee. Work starts on the agreed date and ends with a scheduled handover walkthrough.",
  cta: { label: "Discuss your engagement", href: BOOKING_URL, external: true },
  secondary: { label: "Request an assessment by email", href: SPRINT_MAILTO, external: false },
};

export const advisory: Service = {
  id: "continuous-advisory",
  name: "Continuous Security Advisory",
  stage: "After the Sprint",
  price: "$600 USD / month",
  pricePublic: "Monthly fee",
  priceModel: "Monthly fee; scope and terms confirmed in writing before work begins",
  duration: "Ongoing, month to month",
  forWhom: "Teams that have the basics in place and keep receiving security questionnaires as they win larger customers.",
  problem: "Every new deal brings a new questionnaire, and your setup keeps changing.",
  deliverables: [
    "A monthly external check of your domain",
    "Help answering each new security questionnaire",
    "A short quarterly report you can share with buyers",
  ],
  benefits: ["Issues found in a routine check rather than in the middle of a review", "Consistent answers across questionnaires"],
  next: "A short consultation to agree scope, then the first monthly check.",
  cta: { label: "Discuss ongoing support", href: BOOKING_URL, external: true },
  secondary: { label: "Enquire by email", href: ADVISORY_MAILTO, external: false },
};

export const services = [review, sprint, advisory];

export function displayPrice(s: Service) {
  return SHOW_PRICES ? s.price : s.pricePublic;
}
