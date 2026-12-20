import type { Metadata } from "next";
import LegalDraft from "@/components/LegalDraft";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy policy (draft)", robots: { index: false, follow: false } };

export default function PrivacyPage() {
  return (
    <LegalDraft title="Privacy policy" updated="{{date of approval}}">
      <p>
        This policy explains what information Cygnus Ventures SMC Pvt Ltd (&ldquo;Cygnus Ventures&rdquo;, &ldquo;we&rdquo;) collects through cygnusventures.dev and how we use it.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li><strong>Emails you send us.</strong> When you email {CONTACT_EMAIL} or use the enquiry form (which opens your own email app), we receive your name, email address and anything you include in the message.</li>
        <li><strong>Consultation bookings.</strong> Bookings are handled by Calendly. Calendly collects the details you enter and processes them under its own privacy policy.</li>
        <li><strong>Website analytics.</strong> We use Vercel Web Analytics to count page views. It does not use cookies and reports aggregated data.</li>
        <li><strong>Server logs.</strong> Our hosting provider, Vercel, keeps standard technical logs such as IP address and browser type to operate and secure the site.</li>
      </ul>
      <h2>How we use it</h2>
      <p>We use this information to reply to enquiries, prepare and deliver engagements you request, and keep the website working and secure. We do not sell personal information and we do not use it for advertising.</p>
      <h2>Complimentary reviews</h2>
      <p>When you request a complimentary review, we check only information about your domain that is already public. We share the findings with you only, and we never publish findings about, or name, a specific company.</p>
      <h2>Service providers</h2>
      <p>We rely on Vercel (hosting and analytics), Cloudflare (incoming email routing), Google (email), Brevo (outgoing email) and Calendly (scheduling). Each processes data under its own terms. {"{{confirm the list before publishing}}"}</p>
      <h2>Retention</h2>
      <p>We keep enquiry emails and engagement records for as long as needed to provide our services and meet legal and tax obligations. {"{{retention period to be confirmed}}"}</p>
      <h2>Your choices</h2>
      <p>You can ask us to access, correct or delete the personal information we hold about you by emailing <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <h2>Contact</h2>
      <p>Cygnus Ventures SMC Pvt Ltd, Pakistan. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
    </LegalDraft>
  );
}
