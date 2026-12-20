import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/site";

/** Result page for the enquiry form when it is posted without JavaScript. */
export default function ContactResult({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />
      <main id="main-content" className="flex-grow">
        <section className="container-site max-w-3xl! py-section">
          <h1 className="type-display">{title}</h1>
          <div className="type-lede mt-5 grid gap-4 text-slate">{children}</div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-gold">
              Book a consultation
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-outline">
              Email us
            </a>
            <Link href="/" className="btn btn-outline">
              Back to the homepage
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
