import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import EnquiryForm from "@/components/EnquiryForm";
import { BOOKING_URL, CONTACT_EMAIL, REVIEW_MAILTO } from "@/lib/site";

export const metadata: Metadata = {
  title: "Get started",
  description:
    "Request a Complimentary External Security Review, book a consultation about the Security Readiness Sprint or Continuous Security Advisory, or send an enquiry.",
  alternates: { canonical: "/contact" },
};

const paths = [
  {
    title: "Request a free review",
    body: "Send your domain. We run passive checks of public information and reply in writing with up to three prioritised, verified findings, typically within a few working days. No access and no call required.",
    cta: { label: "Request a free review", href: REVIEW_MAILTO, external: false },
    style: "btn-outline",
  },
  {
    title: "Book a consultation",
    body: "Thirty minutes about your deal, deadline and what the buyer has asked for. We recommend an engagement and follow up with a written scope and fixed fee.",
    cta: { label: "Book a consultation", href: BOOKING_URL, external: true },
    style: "btn-gold",
  },
];

const expectations = [
  { title: "Availability", body: "Available during US and EU business hours." },
  { title: "Scope", body: "Scope, fees and deliverables are confirmed in writing before any work begins." },
  { title: "Confidentiality", body: "Client information is handled confidentially, subject to contractual and legal obligations. A mutual NDA is available on request." },
];

export default function ContactPage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />
      <main id="main-content" className="flex-grow">
        <section aria-labelledby="contact-page-title" className="on-dark bg-obsidian text-ivory">
          <div className="container-site pb-14 pt-10 md:pb-20 md:pt-16">
            <h1 id="contact-page-title" className="type-display max-w-3xl">Get started</h1>
            <p className="type-lede mt-5 text-mist">
              Choose the route that fits where you are. If you already know you need the Sprint or ongoing advisory, go straight to a consultation.
            </p>
            <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
              {paths.map((p) => (
                <div key={p.title} className="card card-lg card-dark grid grid-cols-[minmax(0,1fr)] content-start justify-items-start gap-3 p-6 md:p-8">
                  <h2 className="font-display text-[1.875rem] font-semibold leading-tight">{p.title}</h2>
                  <p className="mb-3 text-mist">{p.body}</p>
                  <a
                    href={p.cta.href}
                    {...(p.cta.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`btn ${p.style === "btn-gold" ? "btn-gold" : "btn-outline-dark"}`}
                  >
                    {p.cta.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="enquiry-title" className="py-section">
          <div className="container-site grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="enquiry-title" className="type-h2">Send an enquiry</h2>
              <p className="type-lede mt-4 text-slate">Prefer to write? Tell us a little about your situation and we will suggest the right next step.</p>
              <dl className="mt-8 grid gap-5">
                {expectations.map((e) => (
                  <div key={e.title} className="border-l-2 border-gold pl-4">
                    <dt className="font-semibold">{e.title}</dt>
                    <dd className="text-slate">{e.body}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 text-sm text-slate">
                Or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-gold-ink underline decoration-1 underline-offset-4 hover:text-gold-deep">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
            <div className="card card-lg p-6 md:p-10">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
