import type { Metadata } from "next";
import ContactResult from "@/components/ContactResult";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Enquiry received", robots: { index: false, follow: false } };

export default function Sent() {
  return (
    <ContactResult title="Thank you, your enquiry was received">
      <p>It has been accepted for delivery to {CONTACT_EMAIL}. We are available during US and EU business hours and will reply to the email address you gave.</p>
    </ContactResult>
  );
}
