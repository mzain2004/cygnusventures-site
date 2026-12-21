import type { Metadata } from "next";
import LegalDraft from "@/components/LegalDraft";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Website terms (draft)", robots: { index: false, follow: false } };

export default function TermsPage() {
  return (
    <LegalDraft title="Website terms" updated="Not yet published">
      <p>These terms cover your use of cygnusventures.dev, operated by Cygnus Ventures SMC Pvt Ltd. Paid engagements are governed by the written scope and agreement signed for each engagement, not by these terms.</p>
      <h2>Information on this website</h2>
      <p>Content on this site, including blog articles and the illustrative sample findings, is general information. It is not a security assessment of your systems and not legal or compliance advice.</p>
      <h2>Complimentary External Security Review</h2>
      <p>The complimentary review is a limited set of passive checks of publicly available information about a domain you ask us to review. It is not a penetration test, a compliance audit or a certification, and it does not guarantee that a buyer&apos;s review or any audit will succeed. We do not test systems without a signed scope.</p>
      <h2>Fees</h2>
      <p>Scope, fees and deliverables are confirmed in writing before work begins. Proposed: the Security Readiness Sprint is invoiced 50% before work starts and 50% on agreed delivery; Continuous Security Advisory is invoiced monthly in advance.</p>
      <h2>Intellectual property</h2>
      <p>The Cygnus Ventures name, logo and website content belong to Cygnus Ventures SMC Pvt Ltd. Deliverables produced for a client are covered by that engagement&apos;s agreement.</p>
      <h2>Liability</h2>
      <p>Liability for paid work is set out in the signed engagement agreement for that work. The wording of that agreement is subject to review by a qualified lawyer.</p>
      <h2>Governing law</h2>
      <p>Governing law and jurisdiction will be confirmed after qualified legal advice.</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalDraft>
  );
}
