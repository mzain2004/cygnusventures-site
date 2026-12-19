import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { Orbit } from "@/components/Constellation";
import { BOOKING_URL, CONTACT_EMAIL, MINI_AUDIT_MAILTO } from "@/lib/site";
import { faqs } from "@/lib/faqs";
import { formatDate, getAllPosts } from "@/lib/blog";

const credentials = [
  { term: "SECP incorporated", detail: "Cygnus Ventures SMC Pvt Ltd" },
  { term: "FBR registered", detail: "Registered taxpayer" },
  { term: "PSEB registered", detail: "Pakistan Software Export Board" },
  { term: "US and EU hours", detail: "Questions answered the same day" },
];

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
    id: "service-mini-audit",
    name: "Free mini-audit",
    price: "Free",
    problem: "You don't know what their security team will see when they scan your domain.",
    points: ["3 findings in writing, in plain English", "How long each one takes to fix", "No call and no access to your systems", "Back within a few working days"],
    outcome: "Know what a buyer would flag before they do.",
    cta: { label: "Request a mini-audit", href: MINI_AUDIT_MAILTO, external: false },
    featured: false,
  },
  {
    id: "service-sprint",
    name: "Security Readiness Sprint",
    price: "Fixed price, 2 weeks",
    problem: "A security questionnaire is waiting, and there is no security page or policy to point to.",
    points: [
      "Fix the external issues we find",
      "Write your public security page",
      "A short, plain-English policy pack",
      "Pre-fill a standard security questionnaire with you",
    ],
    outcome: "Walk into the review with answers ready.",
    cta: { label: "Book a 30-minute call", href: BOOKING_URL, external: true },
    featured: true,
  },
  {
    id: "service-support",
    name: "Ongoing support",
    price: "Monthly",
    problem: "New deals bring new questionnaires, and your setup keeps changing.",
    points: ["Monthly external check", "Help with each new questionnaire", "A short quarterly report you can share with buyers"],
    outcome: "Stay ready between deals.",
    cta: { label: "Ask about support", href: BOOKING_URL, external: true },
    featured: false,
  },
];

const auditChecks = [
  { title: "HTTPS and HSTS", body: "Every page loads securely and browsers are told to keep it that way." },
  { title: "Security headers", body: "The headers a scanner checks first, like Content-Security-Policy and X-Frame-Options." },
  { title: "SPF, DKIM and DMARC", body: "Email authentication, so nobody can easily send email as your domain." },
  { title: "Forgotten subdomains", body: "Old staging and test hosts that show up in public certificate logs." },
  { title: "Outdated libraries", body: "JavaScript libraries on your site with known, published issues." },
  { title: "security.txt and a security page", body: "Trust signals, so researchers and buyers know where to go." },
];

const steps = [
  { title: "Send us your domain", body: "Email it to us. That's all we need for the mini-audit." },
  { title: "Get 3 findings in writing", body: "Plain English, what a buyer would flag, and how long each fix takes." },
  { title: "Decide what to do next", body: "Fix them yourself, or have us fix them in a 2-week sprint. Either is fine." },
];

const fitList = [
  "B2B SaaS with 5 to 50 people, seed to Series A",
  'Starting to sell to bigger companies, with an enterprise tier or a "Book a demo" button',
  "No security page or SOC 2 report yet",
  "A founder, CTO or head of engineering who wants this handled without hiring a full-time security lead",
];

const notDone = [
  { lead: "We don't issue SOC 2 reports.", body: "Only licensed auditors can. We get you ready for the questions, and for an audit if you choose one." },
  { lead: "We don't test without permission.", body: "Anything beyond public, passive checks needs a signed scope first." },
  { lead: "We don't sell fear.", body: "You get a short list of what matters, how long it takes, and what can wait." },
];

const focusAreas = [
  "External attack surface and web security",
  "Email authentication and domain hygiene",
  "Security pages, policies and questionnaires",
];

function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <div className="mb-8 max-w-2xl md:mb-10">
      <h2 id={id} className="type-h2">
        {title}
      </h2>
      {lede && <p className="type-lede mt-3 text-slate">{lede}</p>}
    </div>
  );
}

export default function Home() {
  const latestPost = getAllPosts()[0];

  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />

      <main id="main-content" className="flex-grow">
        {/* Hero */}
        <section id="hero" aria-labelledby="hero-title" className="on-dark bg-obsidian text-ivory">
          <div className="container-site grid items-center gap-10 pb-12 pt-6 md:grid-cols-[minmax(0,1fr)_11rem] md:gap-10 md:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12 lg:py-20">
            <div>
              <h1 id="hero-title" className="type-display">
                We fix what your buyer&apos;s security review will find, before it stalls the deal.
              </h1>
              <p className="type-lede mt-4 text-mist">
                For SaaS teams of 5 to 50 who are starting to sell to bigger companies. We check what their security team will check, fix it with you, and help you answer the questionnaire.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={MINI_AUDIT_MAILTO} className="btn btn-gold" data-primary-cta>
                  Get a free mini-audit
                </a>
                <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                  Book a 30-minute call
                </a>
              </div>
              <p className="mt-4 max-w-md text-sm text-mist">Send us your domain. You get 3 findings in writing. No call, no access needed.</p>
            </div>
            <Orbit className="ml-3 w-44 md:mx-3 md:w-[calc(100%-1.5rem)] lg:mx-3 lg:w-[min(calc(100%-1.5rem),26rem)] lg:justify-self-end" />
          </div>
        </section>

        {/* Registration */}
        <section aria-labelledby="registration-title" className="border-b border-line bg-paper py-10">
          <div className="container-site grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:items-center">
            <h2 id="registration-title" className="max-w-xs font-display text-[1.375rem] font-semibold leading-tight">
              A registered company, not a freelancer profile
            </h2>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4">
              {credentials.map((c) => (
                <div key={c.term} className="border-l-2 border-gold pl-4">
                  <dt className="text-[0.9375rem] font-semibold">{c.term}</dt>
                  <dd className="text-sm text-slate">{c.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Problem */}
        <section id="problem" aria-labelledby="problem-title" className="py-section">
          <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="problem-title" className="type-h2">
                Bigger customer, longer review
              </h2>
              <p className="type-lede mt-4 text-slate">
                When a larger company gets serious about buying, their security team gets involved. None of what they find is hard to fix. Finding it in the middle of the review is what costs you weeks.
              </p>
            </div>
            <ol className="grid gap-0">
              {reviewChecks.map((item) => (
                <li key={item.title} className="flex gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 lg:first:pt-2">
                  <span className="diamond mt-2" aria-hidden="true" />
                  <div>
                    <h3 className="type-h3">{item.title}</h3>
                    <p className="mt-2 text-slate">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Services */}
        <section id="services" aria-labelledby="services-title" className="border-t border-line bg-sand/60 py-section">
          <div className="container-site">
            <SectionHead id="services-title" title="Three ways to work with us" lede="Start with the free check. Most teams know after reading it whether they need more." />
            <div className="grid gap-5 lg:grid-cols-3">
              {services.map((s) => (
                <article
                  key={s.id}
                  aria-labelledby={s.id}
                  className={`flex flex-col gap-4 p-6 md:p-8 ${s.featured ? "card card-dark on-dark [--tick:var(--color-gold)]" : "card card-interactive"}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                    <h3 id={s.id} className="type-h3">
                      {s.name}
                    </h3>
                    <span className={`tag ${s.featured ? "tag-dark" : ""}`}>{s.price}</span>
                  </div>
                  <p className={s.featured ? "text-mist" : "text-slate"}>{s.problem}</p>
                  <p className={`text-sm font-semibold ${s.featured ? "text-gold-light" : "text-gold-ink"}`}>You get</p>
                  <ul className="ticks -mt-2">
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                  <p className={`mt-auto border-t pt-4 font-medium ${s.featured ? "border-line-dark" : "border-line"}`}>{s.outcome}</p>
                  <a
                    href={s.cta.href}
                    {...(s.cta.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className={`btn w-full ${s.featured ? "btn-gold" : "btn-outline"}`}
                  >
                    {s.cta.label}
                  </a>
                </article>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate">Prices are fixed and shared on a short call once we know your setup.</p>
          </div>
        </section>

        {/* Mini-audit */}
        <section id="mini-audit" aria-labelledby="mini-audit-title" className="border-t border-line py-section">
          <div className="container-site grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="mini-audit-title" className="type-h2">
                What the free mini-audit checks
              </h2>
              <p className="type-lede mt-4 text-slate">
                We only look at what anyone on the internet can already see. We don&apos;t log in, scan aggressively or test anything without a signed scope. You get the 3 findings that matter most, not a 40-page PDF.
              </p>
              <a href={MINI_AUDIT_MAILTO} className="btn btn-dark mt-6">
                Send us your domain
              </a>
            </div>
            <ol className="card grid gap-0 p-6 sm:grid-cols-2 sm:gap-x-8 md:p-8">
              {auditChecks.map((check, i) => (
                <li key={check.title} className={`grid gap-1 border-line py-4 ${i === 0 ? "pt-0" : "border-t"} ${i === 1 ? "sm:border-t-0 sm:pt-0" : ""}`}>
                  <code className="font-mono text-sm font-medium text-gold-ink">{check.title}</code>
                  <span className="text-sm leading-relaxed text-slate">{check.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" aria-labelledby="how-title" className="border-t border-line bg-paper py-section">
          <div className="container-site">
            <SectionHead id="how-title" title="Three steps, no pressure" />
            <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
              {steps.map((step, i) => (
                <li key={step.title} className="relative">
                  <div className="mb-4 flex items-center gap-3" aria-hidden="true">
                    <span className="diamond" />
                    {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-line-strong md:block" />}
                  </div>
                  <h3 className="type-h3">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-slate">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Fit and limits */}
        <section id="fit" aria-label="Who it's for and what we don't do" className="border-t border-line py-section">
          <div className="container-site grid gap-5 lg:grid-cols-2">
            <div className="card p-6 md:p-10">
              <h2 className="type-h2 mb-6 text-[clamp(1.625rem,1.3rem+1.2vw,2.25rem)]!">A good fit if you are</h2>
              <ul className="ticks">
                {fitList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="card bg-sand p-6 md:p-10">
              <h2 className="type-h2 mb-6 text-[clamp(1.625rem,1.3rem+1.2vw,2.25rem)]!">What we don&apos;t do</h2>
              <ul className="grid gap-4">
                {notDone.map((item) => (
                  <li key={item.lead}>
                    <strong className="font-semibold">{item.lead}</strong> <span className="text-slate">{item.body}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" aria-labelledby="about-title" className="border-t border-line bg-paper py-section">
          <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div>
              <h2 id="about-title" className="type-h2">
                You work with the engineer, not a sales team
              </h2>
              <p className="type-lede mt-4 text-slate">
                Cygnus Ventures SMC Pvt Ltd is a registered security services company led by Muhammad Zain, a security engineer with hands-on SOC and OSINT experience. We are based in Pakistan and work US and EU hours, so your questions get answered the same day.
              </p>
            </div>
            <div className="card p-6 md:p-8">
              <div className="flex items-center gap-4">
                <img
                  src="/founder-image.png"
                  alt="Muhammad Zain, CEO & Director of Cygnus Ventures"
                  width={72}
                  height={72}
                  className="size-18 shrink-0 rounded-full border border-line object-cover object-center"
                />
                <div>
                  <h3 className="type-h3">Muhammad Zain</h3>
                  <p className="text-sm text-gold-ink">CEO & Director, Cygnus Ventures</p>
                  <p className="text-sm text-slate">Security engineer</p>
                </div>
              </div>
              <div className="mt-6 border-t border-line pt-5">
                <h4 className="text-sm font-semibold">Focus areas</h4>
                <ul className="ticks mt-3 text-sm text-slate">
                  {focusAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Insights */}
        {latestPost && (
          <section id="insights" aria-labelledby="insights-title" className="border-t border-line py-section">
            <div className="container-site">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
                <h2 id="insights-title" className="type-h2">
                  From the blog
                </h2>
                <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-gold-ink underline decoration-1 underline-offset-4 hover:text-gold-deep">
                  All posts
                </Link>
              </div>
              <Link href={`/blog/${latestPost.slug}`} className="card card-interactive grid max-w-3xl gap-3 p-6 md:p-10">
                <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate">
                  <time dateTime={latestPost.date}>{formatDate(latestPost.date)}</time>
                  <span>{latestPost.readingMinutes} min read</span>
                  {latestPost.draft && <span className="tag">Draft, not on the live site</span>}
                </span>
                <span className="font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-semibold leading-tight">{latestPost.title}</span>
                <span className="max-w-2xl text-slate">{latestPost.description}</span>
                <span className="font-semibold text-gold-ink underline decoration-1 underline-offset-4">Read the post</span>
              </Link>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-paper py-section">
          <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <h2 id="faq-title" className="type-h2">
              Common questions
            </h2>
            <div className="card divide-y divide-line overflow-hidden">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold transition-colors hover:text-gold-ink [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <span className="relative size-4 shrink-0" aria-hidden="true">
                      <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-gold-ink" />
                      <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-gold-ink transition-transform group-open:scale-y-0" />
                    </span>
                  </summary>
                  <p className="px-6 pb-6 text-slate">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" aria-labelledby="contact-title" className="py-section">
          <div className="container-site">
            <div className="panel on-dark grid gap-8 p-6 md:p-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start">
              <div>
                <h2 id="contact-title" className="type-h2">
                  Have a bigger customer on the way?
                </h2>
                <p className="type-lede mt-3 text-mist">
                  Send us your domain and we&apos;ll send back 3 things their security team would likely flag, plus how long each takes to fix. It&apos;s free and you don&apos;t need to get on a call.
                </p>
                <div className="mt-6 flex max-w-md items-center gap-4 text-sm text-mist">
                  <img src="/founder-image.png" alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />
                  <p>You work with Muhammad Zain, the security engineer who does the work.</p>
                </div>
              </div>
              <ul className="grid gap-6">
                <li className="grid justify-items-start gap-2">
                  <h3 className="type-h3">Send us your domain</h3>
                  <p className="mb-2 text-mist">Free mini-audit. 3 findings in writing, back within a few working days.</p>
                  <a href={MINI_AUDIT_MAILTO} className="btn btn-gold">
                    Get a free mini-audit
                  </a>
                </li>
                <li className="grid justify-items-start gap-2 border-t border-line-dark pt-6">
                  <h3 className="type-h3">Talk it through</h3>
                  <p className="mb-2 text-mist">A 30-minute call about your setup, the deal and the questionnaire.</p>
                  <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                    Book a 30-minute call
                  </a>
                </li>
              </ul>
              <p className="text-sm text-mist lg:col-span-2">
                Or email{" "}
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-ivory underline decoration-1 underline-offset-4 hover:text-gold-pale">
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
