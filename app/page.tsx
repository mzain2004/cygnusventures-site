"use client";

import { useEffect } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { inter, syne } from "@/lib/fonts";
import { BOOKING_URL, CONTACT_EMAIL, MINI_AUDIT_MAILTO } from "@/lib/site";
import { faqs } from "@/lib/faqs";

const reviewChecks = [
  {
    title: "They look at you from the outside",
    body: "Before anyone reads your answers, their security team scans your domain. Missing headers, weak email settings and forgotten subdomains show up in minutes.",
  },
  {
    title: "They send a questionnaire",
    body: "Dozens to hundreds of questions about access, data, backups and incidents. Without written answers ready, it sits in someone's inbox for weeks.",
  },
  {
    title: "They want it written down",
    body: "A public security page and a short set of policies tell a buyer you take this seriously. Most early-stage teams have neither yet.",
  },
];

const services = [
  {
    step: "01",
    name: "Free mini-audit",
    price: "Free",
    summary: "A passive, outside-in look at your domain. We send back 3 findings in writing, with how long each one takes to fix.",
    points: ["No call needed", "No access to your systems", "Back within a few working days"],
    cta: { label: "Request a mini-audit", href: MINI_AUDIT_MAILTO, external: false },
    featured: false,
  },
  {
    step: "02",
    name: "Security Readiness Sprint",
    price: "Fixed price, 2 weeks",
    summary: "We fix what a buyer's security team would flag, then give you what they ask to see.",
    points: [
      "Fix the external issues we find",
      "Write your public security page",
      "A short, plain-English policy pack",
      "Pre-fill a standard security questionnaire with you",
    ],
    cta: { label: "Book a 30-minute call", href: BOOKING_URL, external: true },
    featured: true,
  },
  {
    step: "03",
    name: "Ongoing support",
    price: "Monthly",
    summary: "Stay ready as new deals and new questionnaires come in.",
    points: ["Monthly external check", "Help with each new questionnaire", "A short quarterly report you can share with buyers"],
    cta: { label: "Ask about support", href: BOOKING_URL, external: true },
    featured: false,
  },
];

const auditChecks = [
  { title: "HTTPS and HSTS", body: "Every page loads securely and browsers are told to keep it that way." },
  { title: "Security headers", body: "The headers a scanner checks first, like Content-Security-Policy and X-Frame-Options." },
  { title: "Email authentication", body: "SPF, DKIM and DMARC, so nobody can easily send email as your domain." },
  { title: "Forgotten subdomains", body: "Old staging and test hosts that show up in public certificate logs." },
  { title: "Outdated libraries", body: "JavaScript libraries on your site with known, published issues." },
  { title: "Trust signals", body: "A security.txt file and a security page, so researchers and buyers know where to go." },
];

const steps = [
  { title: "Send us your domain", body: "Email it to us. That's all we need for the mini-audit." },
  { title: "Get 3 findings in writing", body: "Plain English, what a buyer would flag, and how long each fix takes." },
  { title: "Decide what to do next", body: "Fix them yourself, or have us fix them in a 2-week sprint. Either is fine." },
];

const fitList = [
  "B2B SaaS with 5 to 50 people, seed to Series A",
  "Starting to sell to bigger companies, with an enterprise tier or a \"Book a demo\" button",
  "No security page or SOC 2 report yet",
  "A founder, CTO or head of engineering who wants this handled without hiring a full-time security lead",
];

export default function Home() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className={`${inter.className} ${syne.variable} relative bg-brand-bg text-brand-text antialiased min-h-screen flex flex-col`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:bg-white focus:text-brand-purple focus:p-4 focus:border focus:border-brand-border rounded-lg">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section id="hero" className="relative isolate overflow-hidden bg-brand-bg-warm">
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.25]"
            style={{
              backgroundImage:
                "linear-gradient(#7C3AED 1px, transparent 1px), linear-gradient(90deg, #7C3AED 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
          <div className="pointer-events-none absolute left-1/2 top-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(243,232,255,0.7),rgba(255,255,255,0)_70%)] blur-3xl" />
          <div className="pointer-events-none absolute right-12 top-6 h-[280px] w-[280px] rounded-full bg-brand-purple-surface/40 blur-3xl" />

          <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-24 sm:px-6 lg:px-8 lg:pt-32 text-center relative z-10">
            <p className="hero-1 text-xs font-extrabold uppercase tracking-[0.26em] text-brand-purple">
              Security readiness for B2B SaaS
            </p>

            <h1 className="hero-2 mt-6 max-w-4xl mx-auto font-[var(--font-syne)] text-4xl font-extrabold leading-[1.15] text-brand-text sm:text-5xl lg:text-6xl tracking-tight">
              We fix what your buyer&apos;s security review will find,{" "}
              <span className="text-brand-purple">before it stalls the deal.</span>
            </h1>

            <p className="hero-3 mx-auto mt-8 max-w-2xl text-base leading-relaxed text-brand-muted sm:text-lg">
              For SaaS teams of 5 to 50 who are starting to sell to bigger companies. We check what their security team will check, fix it with you, and help you answer the questionnaire.
            </p>

            <div className="hero-4 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href={MINI_AUDIT_MAILTO}
                className="inline-flex items-center justify-center rounded-full bg-brand-dark-cta text-white px-8 py-3.5 text-sm font-semibold tracking-wide hover:bg-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md w-full sm:w-auto"
              >
                Get a free mini-audit
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white text-brand-text px-8 py-3.5 text-sm font-semibold tracking-wide hover:border-brand-purple hover:text-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
              >
                See the services
              </a>
            </div>
            <p className="hero-4 mt-5 text-xs text-brand-muted">
              Send us your domain. You get 3 findings in writing. No call, no access needed.
            </p>
          </div>
        </section>

        {/* Credibility strip */}
        <section className="reveal border-y border-brand-border bg-white py-6 shadow-[0_1px_2px_0_rgba(32,24,39,0.01)]">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.3em] text-brand-muted/70">
              Registered company
            </span>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs font-semibold text-brand-text">
              {["SECP Incorporated", "FBR Registered Taxpayer", "PSEB Registered", "Working US and EU hours"].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-brand-purple shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="reveal text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">Why deals stall</p>
            <h2 className="reveal font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">
              Bigger customer, longer review
            </h2>
            <p className="reveal mt-4 text-brand-muted text-sm sm:text-base leading-relaxed">
              When a larger company gets serious about buying, their security team gets involved. None of what they find is hard to fix. Finding it in the middle of the review is what costs you weeks.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {reviewChecks.map((card, i) => (
              <article
                key={card.title}
                className="reveal group bg-white border border-brand-border p-8 rounded-2xl hover:border-brand-purple/40 hover:shadow-[0_10px_30px_0_rgba(124,58,237,0.03)] transition-all duration-300"
              >
                <span className="block text-3xl font-extrabold text-brand-purple/15 font-[var(--font-syne)] select-none mb-4">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-bold text-brand-text mb-3 tracking-tight">{card.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8 border-t border-brand-border/60">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="reveal text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">Services</p>
            <h2 className="reveal font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">
              Three ways to work with us
            </h2>
            <p className="reveal mt-4 text-brand-muted text-sm sm:text-base leading-relaxed">
              Start with the free check. Most teams know after reading it whether they need more.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.name}
                className={`reveal flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 ${
                  service.featured
                    ? "bg-brand-dark-cta text-white shadow-[0_20px_40px_0_rgba(32,24,39,0.12)]"
                    : "bg-white border border-brand-border hover:border-brand-purple/40"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-md tracking-wider uppercase ${service.featured ? "bg-white/10 text-white" : "bg-brand-purple-surface text-brand-purple"}`}>
                      {service.price}
                    </span>
                    <span className={`text-3xl font-extrabold font-[var(--font-syne)] select-none ${service.featured ? "text-white/20" : "text-brand-purple/15"}`}>
                      {service.step}
                    </span>
                  </div>
                  <h3 className="font-[var(--font-syne)] text-2xl font-extrabold mb-3">{service.name}</h3>
                  <p className={`text-sm leading-relaxed mb-6 ${service.featured ? "text-white/75" : "text-brand-muted"}`}>{service.summary}</p>
                  <ul className="space-y-3 mb-8">
                    {service.points.map((point) => (
                      <li key={point} className={`flex items-start gap-2.5 text-sm leading-relaxed ${service.featured ? "text-white/90" : "text-brand-text"}`}>
                        <svg className={`w-4 h-4 mt-1 shrink-0 ${service.featured ? "text-[#C4B5FD]" : "text-brand-purple"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <a
                  href={service.cta.href}
                  {...(service.cta.external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
                    service.featured
                      ? "bg-white text-brand-text hover:bg-brand-purple-surface"
                      : "border border-brand-border bg-white text-brand-text hover:border-brand-purple hover:text-brand-purple"
                  }`}
                >
                  {service.cta.label}
                </a>
              </article>
            ))}
          </div>
          <p className="reveal mt-8 text-center text-xs text-brand-muted">
            Prices are fixed and shared on a short call once we know your setup.
          </p>
        </section>

        {/* Mini-audit */}
        <section id="mini-audit" className="border-t border-brand-border/60 bg-brand-bg-warm/50">
          <div className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] items-start">
              <div className="reveal">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">The free mini-audit</p>
                <h2 className="font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">
                  What we check
                </h2>
                <p className="mt-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                  We only look at what anyone on the internet can already see. We don&apos;t log in, scan aggressively or test anything without a signed scope. You get the 3 findings that matter most, not a 40-page PDF.
                </p>
                <a
                  href={MINI_AUDIT_MAILTO}
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-brand-dark-cta text-white px-7 py-3 text-sm font-semibold hover:bg-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm"
                >
                  Send us your domain
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {auditChecks.map((check) => (
                  <article key={check.title} className="reveal bg-white border border-brand-border p-6 rounded-2xl">
                    <h3 className="text-base font-bold text-brand-text mb-2 tracking-tight">{check.title}</h3>
                    <p className="text-xs text-brand-muted leading-relaxed">{check.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8 border-t border-brand-border/60">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="reveal text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">How it works</p>
            <h2 className="reveal font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">
              Three steps, no pressure
            </h2>
          </div>
          <ol className="grid gap-6 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="reveal bg-white border border-brand-border p-8 rounded-2xl">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-purple-surface text-sm font-extrabold text-brand-purple mb-5">
                  {i + 1}
                </span>
                <h3 className="text-lg font-bold text-brand-text mb-2 tracking-tight">{step.title}</h3>
                <p className="text-sm text-brand-muted leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Who it's for + what we don't do */}
        <section id="fit" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8 border-t border-brand-border/60">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="reveal bg-white border border-brand-border p-8 sm:p-10 rounded-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">Who it&apos;s for</p>
              <h2 className="font-[var(--font-syne)] text-2xl font-extrabold text-brand-text mb-6">A good fit if you are</h2>
              <ul className="space-y-3">
                {fitList.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-brand-text leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal bg-brand-cream/30 border border-brand-border p-8 sm:p-10 rounded-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">Straight answers</p>
              <h2 className="font-[var(--font-syne)] text-2xl font-extrabold text-brand-text mb-6">What we don&apos;t do</h2>
              <ul className="space-y-3 text-sm text-brand-text leading-relaxed">
                <li><strong>We don&apos;t issue SOC 2 reports.</strong> Only licensed auditors can. We get you ready for the questions, and for an audit if you choose one.</li>
                <li><strong>We don&apos;t test without permission.</strong> Anything beyond public, passive checks needs a signed scope first.</li>
                <li><strong>We don&apos;t sell fear.</strong> You get a short list of what matters, how long it takes, and what can wait.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Founder */}
        <section id="about" className="mx-auto w-full max-w-6xl px-4 py-24 sm:px-6 lg:px-8 border-t border-brand-border/60 bg-brand-bg-warm/50">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] items-center">
            <div className="reveal">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">About</p>
              <h2 className="font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">
                You work with the engineer, not a sales team
              </h2>
              <p className="mt-6 text-brand-muted text-sm sm:text-base leading-relaxed">
                Cygnus Ventures SMC Pvt Ltd is a registered security services company led by Muhammad Zain, a security engineer with hands-on SOC and OSINT experience. We are based in Pakistan and work US and EU hours, so your questions get answered the same day.
              </p>
            </div>

            <div className="reveal">
              <div className="bg-white border border-brand-border p-8 rounded-3xl relative overflow-hidden shadow-[0_15px_30px_0_rgba(32,24,39,0.02)]">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(124,58,237,0.05),transparent_70%)] pointer-events-none" />
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src="/founder-image.png"
                    alt="Muhammad Zain, CEO & Director of Cygnus Ventures"
                    className="w-16 h-16 rounded-full object-cover object-center border border-[#E8E1D8] ring-2 ring-[#F3E8FF] shadow-sm shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-extrabold text-brand-text">Muhammad Zain</h3>
                    <p className="text-xs text-brand-purple font-semibold mt-0.5">CEO & Director, Cygnus Ventures</p>
                    <p className="text-xs text-brand-muted mt-0.5">Security engineer</p>
                  </div>
                </div>
                <div className="border-t border-brand-border pt-6">
                  <h4 className="text-xs font-bold text-brand-text uppercase tracking-wider mb-3">Focus areas</h4>
                  <ul className="space-y-2.5 text-xs text-brand-muted">
                    {[
                      "External attack surface and web security",
                      "Email authentication and domain hygiene",
                      "Security pages, policies and questionnaires",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-purple shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto w-full max-w-4xl px-4 py-24 sm:px-6 lg:px-8 border-t border-brand-border/60">
          <div className="text-center mb-12">
            <p className="reveal text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">FAQ</p>
            <h2 className="reveal font-[var(--font-syne)] text-3xl font-extrabold text-brand-text sm:text-4xl">Common questions</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="reveal group bg-white border border-brand-border rounded-2xl p-6 open:border-brand-purple/40">
                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 text-base font-bold text-brand-text">
                  {faq.q}
                  <span className="text-brand-purple text-xl leading-none transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 text-sm text-brand-muted leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="relative border-t border-brand-border bg-brand-cream/20">
          <div className="mx-auto w-full max-w-4xl px-4 py-24 text-center sm:px-6 lg:px-8">
            <div className="reveal">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-purple mb-3">Get started</p>
              <h2 className="font-[var(--font-syne)] text-4xl font-extrabold text-brand-text sm:text-5xl tracking-tight mb-6">
                Have a bigger customer on the way?
              </h2>
              <p className="mx-auto max-w-xl text-brand-muted text-sm sm:text-base leading-relaxed mb-10">
                Send us your domain and we&apos;ll send back 3 things their security team would likely flag, plus how long each takes to fix. It&apos;s free and you don&apos;t need to get on a call.
              </p>
            </div>

            <div className="reveal flex flex-col justify-center items-center sm:flex-row gap-4">
              <a
                href={MINI_AUDIT_MAILTO}
                className="inline-flex items-center justify-center rounded-full bg-brand-dark-cta text-white px-8 py-3.5 text-sm font-semibold tracking-wide hover:bg-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-md w-full sm:w-auto"
              >
                Get a free mini-audit
              </a>
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-brand-border bg-white text-brand-text px-8 py-3.5 text-sm font-semibold tracking-wide hover:border-brand-purple hover:text-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 w-full sm:w-auto"
              >
                Book a 30-minute call
              </a>
            </div>
            <p className="reveal mt-6 text-xs text-brand-muted">
              Or email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-brand-text hover:text-brand-purple">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
