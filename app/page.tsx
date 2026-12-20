import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/Hero";
import { LogoMark } from "@/components/Brand";
import {
  BOOKING_URL,
  CONTACT_EMAIL,
  FOUNDER_STATEMENT,
  FOUNDER_STATEMENT_PUBLISHED,
  IS_PREVIEW,
  PRICES_PUBLISHED,
  REVIEW_MAILTO,
  SHOW_FOUNDER_STATEMENT,
} from "@/lib/site";
import { advisory, displayPrice, review, sprint, type Service } from "@/lib/services";
import { faqs } from "@/lib/faqs";
import { formatDate, getAllPosts } from "@/lib/blog";

const credentials = [
  { term: "SECP incorporated", detail: "Cygnus Ventures SMC Pvt Ltd" },
  { term: "FBR registered", detail: "Registered taxpayer" },
  { term: "PSEB registered", detail: "Pakistan Software Export Board" },
  { term: "US and EU hours", detail: "Available during US and EU business hours" },
];

const reviewChecks = [
  {
    title: "An outside-in assessment",
    body: "Before anyone reads your answers, the buyer's security team checks your domain. Missing headers, weak email authentication and forgotten subdomains are visible within minutes.",
  },
  {
    title: "A security questionnaire",
    body: "Dozens to hundreds of questions about access, data handling, backups and incident response. Without prepared answers, the deal waits.",
  },
  {
    title: "Written evidence",
    body: "A public security page and a concise policy set show a buyer that security is managed. Most early-stage teams have neither yet.",
  },
];

const auditChecks = [
  { title: "HTTPS and HSTS", body: "Every page loads securely and browsers are instructed to keep it that way." },
  { title: "Security headers", body: "The headers scanners check first, such as Content-Security-Policy and X-Frame-Options." },
  { title: "SPF, DKIM and DMARC", body: "Email authentication that stops others sending mail as your domain." },
  { title: "Exposed subdomains", body: "Staging and test hosts that appear in public certificate logs." },
  { title: "Outdated libraries", body: "Client-side libraries on your site with known, published vulnerabilities." },
  { title: "security.txt and trust page", body: "Signals that tell researchers and buyers where to report and where to look." },
];

const sampleFindings = [
  { title: "DMARC policy not enforced", priority: "Fix now", effort: "1 to 2 hours, then 2 to 4 weeks of monitoring" },
  { title: "Staging subdomain publicly reachable", priority: "Fix now", effort: "Under 1 hour" },
  { title: "HSTS header missing", priority: "Fix in the Sprint", effort: "About 30 minutes" },
];

const priorityFactors = [
  { title: "Visibility to buyers", body: "Will an outside-in scan or a standard questionnaire surface it?" },
  { title: "Potential impact", body: "What could realistically go wrong for you or your customers?" },
  { title: "Effort to fix", body: "Quick fixes with high visibility move to the top of the list." },
];

const process = [
  {
    title: "Consultation",
    when: "30 minutes",
    body: "We discuss the deal, the deadline and what the buyer has asked for, and recommend the right engagement.",
  },
  {
    title: "Scope agreement",
    when: "Before work starts",
    body: "A written scope confirms deliverables, any access required, the start date and the fee. A mutual NDA is available on request, on mutually agreed terms.",
  },
  {
    title: "Delivery",
    when: "Two weeks for the Sprint",
    body: "We work through the agreed items with your team and share progress as we go.",
  },
  {
    title: "Handover",
    when: "End of engagement",
    body: "A scheduled walkthrough covers each agreed deliverable. Any temporary access is revoked and we confirm the revocation in writing. You keep the documents for future reviews.",
  },
];

const fitList = [
  "B2B SaaS with 5 to 50 people, typically seed to Series A",
  "Selling to larger companies, with an enterprise tier or a demo-led sales process",
  "No public security page or SOC 2 report yet",
  "A founder, CTO or head of engineering who wants this handled without hiring a full-time security lead",
];

const notDone = [
  { lead: "We don't issue SOC 2 reports.", body: "Only licensed CPA firms can. We prepare you for the questions, and for an audit if you choose one." },
  { lead: "We don't test without permission.", body: "Anything beyond passive checks of public information requires a signed scope." },
  { lead: "We don't overstate risk.", body: "You get a prioritised list of what matters, the effort involved and what can wait." },
];

const focusAreas = [
  "External attack surface and web security",
  "Email authentication and domain hygiene",
  "Security pages, policies and questionnaires",
];

function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <div className="mb-8 max-w-2xl md:mb-12">
      <h2 id={id} className="type-h2">
        {title}
      </h2>
      {lede && <p className="type-lede mt-4 text-slate">{lede}</p>}
    </div>
  );
}

function ServiceFacts({ s, dark = false }: { s: Service; dark?: boolean }) {
  const muted = dark ? "text-mist" : "text-slate";
  const label = `text-sm font-semibold ${dark ? "text-gold-light" : "text-gold-ink"}`;
  return (
    <dl className="grid gap-5">
      <div>
        <dt className={label}>Designed for</dt>
        <dd className={`mt-1 ${muted}`}>{s.forWhom}</dd>
      </div>
      <div>
        <dt className={label}>The problem</dt>
        <dd className={`mt-1 ${muted}`}>{s.problem}</dd>
      </div>
      <div>
        <dt className={label}>What you receive</dt>
        <dd className="mt-2">
          <ul className="ticks" style={dark ? ({ "--tick": "var(--color-gold)" } as React.CSSProperties) : undefined}>
            {s.deliverables.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </dd>
      </div>
      <div>
        <dt className={label}>What to expect</dt>
        <dd className={`mt-1 ${muted}`}>{s.benefits.join(". ")}.</dd>
      </div>
    </dl>
  );
}

function SideService({ s }: { s: Service }) {
  return (
    <article id={s.id} aria-labelledby={`${s.id}-title`} className="card card-lg flex flex-col gap-6 p-6 md:p-9">
      <header className="grid gap-3">
        <p className="text-sm font-semibold text-gold-ink">{s.stage}</p>
        <h3 id={`${s.id}-title`} className="font-display text-[clamp(1.625rem,1.35rem+1vw,2.125rem)] font-semibold leading-tight">
          {s.name}
        </h3>
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-[2rem] font-semibold leading-none">{displayPrice(s)}</span>
          <span className="text-sm text-slate">{s.priceModel}</span>
        </p>
        <p className="text-sm text-slate">{s.duration}</p>
      </header>
      <ServiceFacts s={s} />
      <div className="mt-auto grid gap-4 border-t border-line pt-5">
        <p className="text-sm text-slate">
          <span className="font-semibold text-ink">What happens next: </span>
          {s.next}
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <a href={s.cta.href} {...(s.cta.external ? { target: "_blank", rel: "noreferrer" } : {})} className="btn btn-outline">
            {s.cta.label}
          </a>
          {s.secondary && (
            <a href={s.secondary.href} className="link-wash text-sm">
              {s.secondary.label}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const latestPost = getAllPosts()[0];

  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />

      <main id="main-content" className="flex-grow">
        <span id="hero" />
        <Hero />

        {/* Registration */}
        <section aria-labelledby="registration-title" className="border-b border-line bg-paper py-10">
          <div className="container-site grid gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:items-center">
            <h2 id="registration-title" className="max-w-xs font-display text-[1.375rem] font-semibold leading-tight">
              A registered security services company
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
                Larger customers bring security reviews
              </h2>
              <p className="type-lede mt-4 text-slate">
                Once a larger company is serious about buying, its security team becomes part of the decision. Most of what they find is straightforward to fix. Discovering it in the middle of the review is what costs weeks.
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

        {/* Services and pricing */}
        <section id="services" aria-labelledby="services-title" className="border-t border-line bg-sand/60 py-section">
          <div className="container-site">
            <div className="mb-8 grid gap-6 md:mb-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
              <div>
                <h2 id="services-title" className="type-h2">
                  Engagements and pricing
                </h2>
                <p className="type-lede mt-4 text-slate">
                  One core engagement, with an optional review before it and ongoing advisory after it. Scope, fees and deliverables are confirmed in writing before any work begins.
                </p>
              </div>
              <div className="card grid gap-3 p-6">
                <p className="font-semibold">Already know what you need?</p>
                <p className="text-sm text-slate">Go straight to a consultation about the Sprint or ongoing advisory. The complimentary review is optional.</p>
                <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-dark justify-self-start">
                  Book a consultation
                </a>
              </div>
            </div>

            {IS_PREVIEW && !PRICES_PUBLISHED && (
              <p className="mb-5 rounded-ui-sm border border-line-strong bg-tag px-4 py-3 text-sm text-gold-deep">
                Preview only: prices prepared for approval. The live site shows &ldquo;Fixed fee&rdquo; and &ldquo;Monthly fee&rdquo; until PUBLISH_PRICES is turned on.
              </p>
            )}

            {/* Core engagement */}
            <article id={sprint.id} aria-labelledby={`${sprint.id}-title`} className="panel on-dark grid gap-10 p-6 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div className="grid content-start gap-5">
                <p className="text-sm font-semibold text-gold-light">{sprint.stage}</p>
                <h3 id={`${sprint.id}-title`} className="font-display text-[clamp(2rem,1.5rem+2vw,3rem)] font-medium leading-[1.05]">
                  {sprint.name}
                </h3>
                <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-display text-[clamp(2.5rem,2rem+2vw,3.5rem)] font-semibold leading-none text-gold-pale">{displayPrice(sprint)}</span>
                </p>
                <dl className="grid gap-1 text-mist">
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-ivory">Pricing:</dt>
                    <dd>{sprint.priceModel}</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-semibold text-ivory">Duration:</dt>
                    <dd>{sprint.duration}</dd>
                  </div>
                </dl>
                <p className="border-t border-line-dark pt-5 text-mist">
                  <span className="font-semibold text-ivory">What happens next: </span>
                  {sprint.next}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                  <a href={sprint.cta.href} target="_blank" rel="noreferrer" className="btn btn-gold btn-lg">
                    {sprint.cta.label}
                  </a>
                  {sprint.secondary && (
                    <a href={sprint.secondary.href} className="link-wash text-sm">
                      {sprint.secondary.label}
                    </a>
                  )}
                </div>
              </div>
              <ServiceFacts s={sprint} dark />
            </article>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <SideService s={review} />
              <SideService s={advisory} />
            </div>
          </div>
        </section>

        {/* What the complimentary review checks */}
        <section id="external-review" aria-labelledby="external-review-title" className="relative border-t border-line py-section">
          <span id="mini-audit" className="absolute top-0" aria-hidden="true" />
          <div className="container-site grid items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="external-review-title" className="type-h2">
                What the complimentary review covers
              </h2>
              <p className="type-lede mt-4 text-slate">
                We examine only what is already publicly visible. We do not log in, run intrusive scans or test anything without a signed scope. You receive up to three prioritised, verified findings, not a 40-page report. If we find nothing worth reporting, we say so.
              </p>
              <p className="mt-4 text-sm text-slate">
                It is not a penetration test, a compliance audit or a certification.
              </p>
              <a href={REVIEW_MAILTO} className="btn btn-dark mt-6">
                Request a free review
              </a>
            </div>
            <ol className="card grid gap-0 p-6 sm:grid-cols-2 sm:gap-x-8 md:p-8">
              {auditChecks.map((check, i) => (
                <li key={check.title} className={`grid content-start gap-1 border-line py-4 ${i === 0 ? "pt-0" : "border-t"} ${i === 1 ? "sm:border-t-0 sm:pt-0" : ""}`}>
                  <code className="font-mono text-sm font-medium text-gold-ink">{check.title}</code>
                  <span className="text-sm leading-relaxed text-slate">{check.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Sample findings: one finding printed on the letterhead, with the prioritisation beside it */}
        <section id="sample" aria-labelledby="sample-title" className="border-t border-line bg-paper py-section">
          <div className="container-site">
            <SectionHead
              id="sample-title"
              title="What a finding looks like"
              lede="An illustrative example of how we report and prioritise findings, so you know what you will receive."
            />
            <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-8">
              <div className="report-stack">
                <article aria-labelledby="sample-finding-title" className="report-sheet">
                  <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-6 pt-6 md:px-9 md:pt-8">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <LogoMark className="h-[1.375rem] w-auto text-ink" />
                      <span className="wordmark whitespace-normal! text-[0.75rem]">CYGNUS VENTURES</span>
                    </span>
                    <span className="grid text-sm text-slate sm:justify-items-end">
                      <span className="font-semibold text-ink">Complimentary External Security Review</span>
                      <span className="font-mono">example-saas.com</span>
                    </span>
                  </header>
                  <div className="gold-rule mx-6 mt-5 md:mx-9" aria-hidden="true">
                    <span className="diamond" />
                  </div>
                  <div className="grid gap-6 px-6 pb-7 pt-6 md:px-9 md:pb-9">
                    <p className="flex flex-wrap gap-2">
                      <span className="tag">Illustrative example, not from a client engagement</span>
                      <span className="tag">Priority: fix now</span>
                    </p>
                    <div>
                      <p className="font-mono text-sm text-slate">Finding 1 of 3 in this example</p>
                      <h3 id="sample-finding-title" className="mt-2 font-display text-[clamp(1.75rem,1.4rem+1.2vw,2.375rem)] font-semibold leading-tight">
                        DMARC policy is not enforced
                      </h3>
                    </div>
                    <dl className="grid gap-5 sm:grid-cols-2 sm:gap-x-8">
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-semibold text-gold-ink">What we found</dt>
                        <dd className="mt-1 text-slate">
                          The domain publishes a DMARC record with <code className="rounded-[6px] bg-sand px-1.5 py-0.5 font-mono text-[0.875em] text-ink">p=none</code>, so mail that fails authentication is still delivered.
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-semibold text-gold-ink">Why it matters to a buyer</dt>
                        <dd className="mt-1 text-slate">
                          Questionnaires commonly ask about email authentication, and outside-in scanners flag an unenforced policy. It also makes it easier for someone to send convincing invoices or login emails in your name.
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-sm font-semibold text-gold-ink">Recommended remediation</dt>
                        <dd className="mt-1 text-slate">
                          Confirm every service that sends mail as your domain passes SPF and DKIM, review DMARC reports, then move to <code className="rounded-[6px] bg-sand px-1.5 py-0.5 font-mono text-[0.875em] text-ink">p=quarantine</code> and later <code className="rounded-[6px] bg-sand px-1.5 py-0.5 font-mono text-[0.875em] text-ink">p=reject</code>.
                        </dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-gold-ink">Estimated effort</dt>
                        <dd className="mt-1 text-slate">1 to 2 hours of setup, then 2 to 4 weeks of monitoring before enforcing.</dd>
                      </div>
                      <div>
                        <dt className="text-sm font-semibold text-gold-ink">Priority</dt>
                        <dd className="mt-1 text-slate">Fix now: visible to buyers, meaningful impact, low effort.</dd>
                      </div>
                    </dl>
                  </div>
                  <footer className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-t border-line px-6 py-4 text-sm text-slate md:px-9">
                    <span>Prepared by Cygnus Ventures</span>
                    <span>Up to three prioritised, verified findings per review</span>
                  </footer>
                </article>
              </div>

              <div className="grid content-start gap-5">
                <div className="card p-6 md:p-8">
                  <h3 className="type-h3">How we prioritise</h3>
                  <ol className="mt-4 grid gap-4">
                    {priorityFactors.map((f, i) => (
                      <li key={f.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3">
                        <span className="mt-0.5 grid size-7 place-items-center rounded-full bg-tag font-mono text-sm text-gold-deep" aria-hidden="true">
                          {i + 1}
                        </span>
                        <div>
                          <p className="font-semibold">{f.title}</p>
                          <p className="text-sm text-slate">{f.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="card p-6 md:p-8">
                  <h3 id="register-title" className="type-h3">The example register</h3>
                  <table aria-labelledby="register-title" className="mt-4 w-full text-left text-sm [overflow-wrap:anywhere]">
                    <thead>
                      <tr className="text-slate">
                        <th scope="col" className="pb-2 pr-3 font-medium">Finding</th>
                        <th scope="col" className="pb-2 font-medium">Priority</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sampleFindings.map((f) => (
                        <tr key={f.title} className="border-t border-line align-top">
                          <td className="py-3 pr-3">
                            <span className="font-semibold">{f.title}</span>
                            <span className="block text-slate">{f.effort}</span>
                          </td>
                          <td className="py-3 text-gold-deep">{f.priority}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="how-it-works" aria-labelledby="how-title" className="border-t border-line py-section">
          <div className="container-site">
            <SectionHead
              id="how-title"
              title="How an engagement runs"
              lede="From the first conversation to handover, you know what is included, what we need from you and when it ends."
            />
            <ol className="grid gap-8 md:grid-cols-2 md:gap-x-10 lg:grid-cols-4 lg:gap-6">
              {process.map((step, i) => (
                <li key={step.title} className="relative">
                  <div className="mb-4 flex items-center gap-3" aria-hidden="true">
                    <span className="diamond" />
                    {i < process.length - 1 && <span className="hidden h-px flex-1 bg-line-strong lg:block" />}
                  </div>
                  <h3 className="type-h3">
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-gold-ink">{step.when}</p>
                  <p className="mt-2 text-slate">{step.body}</p>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-dark">
                Book a consultation
              </a>
              <Link href="/contact" className="link-wash">
                See all contact options
              </Link>
            </div>
          </div>
        </section>

        {/* Fit and limits */}
        <section id="fit" aria-label="Who it's for and what we don't do" className="border-t border-line bg-paper py-section">
          <div className="container-site grid gap-5 lg:grid-cols-2">
            <div className="card p-6 md:p-10">
              <h2 className="type-h2 mb-6 text-[clamp(1.625rem,1.3rem+1.2vw,2.25rem)]!">A strong fit if you are</h2>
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

        {/* About, with the founder statement (preview only until Zain approves it) */}
        <section id="about" aria-labelledby="about-title" className="border-t border-line py-section">
          <div className="container-site grid items-center gap-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-16">
            <div>
              <h2 id="about-title" className="type-h2">
                You work directly with the engineer
              </h2>
              <p className="type-lede mt-4 text-slate">
                Cygnus Ventures SMC Pvt Ltd is a registered security services company led by Muhammad Zain, a security engineer with hands-on SOC and OSINT experience. We are based in Pakistan and work US and EU business hours.
              </p>
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-sm font-semibold">Focus areas</h3>
                <ul className="ticks mt-3 text-slate">
                  {focusAreas.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card card-lg card-dark on-dark p-6 md:p-9">
              {SHOW_FOUNDER_STATEMENT ? (
                <figure>
                  <div className="gold-rule gold-rule-start w-28" aria-hidden="true">
                    <span className="diamond" />
                  </div>
                  <blockquote className="pull-quote mt-5 text-ivory">
                    <p>&ldquo;{FOUNDER_STATEMENT.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="mt-7 flex items-center gap-4">
                    <Image
                      src="/founder-image.png"
                      alt="Muhammad Zain"
                      width={144}
                      height={144}
                      sizes="72px"
                      className="size-18 shrink-0 rounded-full border border-line-dark-strong object-cover object-[50%_20%]"
                    />
                    <span className="grid">
                      <span className="font-semibold">{FOUNDER_STATEMENT.name}</span>
                      <span className="text-sm text-mist">{FOUNDER_STATEMENT.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ) : (
                <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
                  <Image
                    src="/founder-image.png"
                    alt="Muhammad Zain, CEO & Director of Cygnus Ventures"
                    width={288}
                    height={360}
                    sizes="144px"
                    className="aspect-[4/5] w-24 shrink-0 rounded-[18px] border border-line-dark object-cover object-top sm:w-36 sm:rounded-[22px]"
                  />
                  <div className="min-w-0 flex-1 basis-40">
                    <div className="gold-rule gold-rule-start w-24" aria-hidden="true">
                      <span className="diamond" />
                    </div>
                    <h3 className="mt-4 font-display text-[clamp(1.625rem,1.3rem+1vw,1.875rem)] font-medium leading-tight">Muhammad Zain</h3>
                    <p className="mt-1 text-sm text-gold-pale">CEO & Director, Cygnus Ventures</p>
                    <p className="text-sm text-mist">Security engineer</p>
                  </div>
                </div>
              )}
              {SHOW_FOUNDER_STATEMENT && !FOUNDER_STATEMENT_PUBLISHED && (
                <p className="mt-6 rounded-ui-sm border border-line-dark-strong bg-obsidian-raised px-4 py-3 text-sm text-gold-pale">
                  Preview only: the founder statement is waiting for Zain&apos;s approval. The live site leaves it out until PUBLISH_FOUNDER_STATEMENT is turned on.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Insights */}
        {latestPost && (
          <section id="insights" aria-labelledby="insights-title" className="border-t border-line bg-paper py-section">
            <div className="container-site">
              <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
                <h2 id="insights-title" className="type-h2">
                  Insights
                </h2>
                <Link href="/blog" className="link-wash">
                  All insights
                </Link>
              </div>
              <Link href={`/blog/${latestPost.slug}`} className="card card-interactive group grid max-w-3xl gap-3 p-6 md:p-10">
                <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate">
                  <time dateTime={latestPost.date}>{formatDate(latestPost.date)}</time>
                  <span>{latestPost.readingMinutes} min read</span>
                  {latestPost.draft && <span className="tag">Draft, not on the live site</span>}
                </span>
                <span className="font-display text-[clamp(1.625rem,1.3rem+1.4vw,2.25rem)] font-semibold leading-tight">{latestPost.title}</span>
                <span className="max-w-2xl text-slate">{latestPost.description}</span>
                <span className="-mx-3 justify-self-start rounded-control px-3 py-2 font-semibold text-gold-ink transition-colors group-hover:bg-gold-wash group-hover:text-gold-deep">Read the article</span>
              </Link>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section id="faq" aria-labelledby="faq-title" className="border-t border-line py-section">
          <div className="container-site grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
            <div>
              <h2 id="faq-title" className="type-h2">
                Before you engage us
              </h2>
              <p className="type-lede mt-4 text-slate">Access, timing, deliverables, confidentiality and limits.</p>
            </div>
            <div className="card divide-y divide-line overflow-hidden">
              {faqs.map((faq) => (
                <details key={faq.q} className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-semibold transition-colors hover:text-gold-ink [&::-webkit-details-marker]:hidden">
                    <span className="min-w-0 [overflow-wrap:anywhere]">{faq.q}</span>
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
        <section id="contact" aria-labelledby="contact-title" className="pb-section">
          <div className="container-site">
            <div className="panel on-dark grid gap-8 p-6 md:p-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start">
              <div>
                <h2 id="contact-title" className="type-h2">
                  Preparing for a larger customer?
                </h2>
                <p className="type-lede mt-4 text-mist">
                  Start with a complimentary review, or go straight to a consultation about a paid engagement.
                </p>
                <div className="mt-6 flex max-w-md items-center gap-4 text-sm text-mist">
                  <Image src="/founder-image.png" alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />
                  <p className="min-w-0">You work with Muhammad Zain, the security engineer who delivers the work.</p>
                </div>
              </div>
              <ul className="grid gap-6">
                <li className="grid justify-items-start gap-2">
                  <h3 className="type-h3">Complimentary External Security Review</h3>
                  <p className="mb-2 text-mist">Up to three prioritised, verified findings from passive public checks, typically within a few working days.</p>
                  <a href={REVIEW_MAILTO} className="btn btn-gold">
                    Request a free review
                  </a>
                </li>
                <li className="grid justify-items-start gap-2 border-t border-line-dark pt-6">
                  <h3 className="type-h3">Sprint or ongoing advisory</h3>
                  <p className="mb-2 text-mist">A 30-minute consultation about your deal, timeline and scope.</p>
                  <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
                    Book a consultation
                  </a>
                </li>
              </ul>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-1 border-t border-line-dark pt-5 text-sm lg:col-span-2">
                <span className="text-mist">Prefer to write?</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="link-wash">
                  {CONTACT_EMAIL}
                </a>
                <Link href="/contact" className="link-wash">
                  Use the enquiry form
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
