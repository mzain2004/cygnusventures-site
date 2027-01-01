import type { Metadata } from "next";
import Link from "next/link";
import ContactResult from "@/components/ContactResult";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Enquiry not sent", robots: { index: false, follow: false } };

const REASONS: Record<string, string> = {
  invalid: "Some details were missing or not in the expected format. Please go back and check your name, email and engagement.",
  "rate-limited": "Too many enquiries came from this connection in a short time. Please wait a few minutes before trying again.",
  "not-configured": "Our form could not send this just now.",
  "send-failed": "The email service did not accept the enquiry.",
  "too-large": "The message was too long.",
  forbidden: "The form was submitted from another website.",
};

export default async function NotSent({ searchParams }: { searchParams: Promise<{ reason?: string }> }) {
  const { reason = "" } = await searchParams;
  return (
    <ContactResult title="Your enquiry was not sent">
      <p>{REASONS[reason] ?? "Something went wrong."} Nothing was delivered.</p>
      <p>
        You can <Link href="/contact" className="font-semibold text-gold-ink underline-offset-4 hover:underline">try the form again</Link>, email us at <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-gold-ink underline-offset-4 hover:underline">{CONTACT_EMAIL}</a>, or book a consultation directly.
      </p>
    </ContactResult>
  );
}
