import Link from "next/link";
import { LogoMark } from "@/components/Brand";
import { BOOKING_URL, CONTACT_EMAIL, IS_PREVIEW, LINKEDIN_URL } from "@/lib/site";

// No underlines: a light gold pill appears behind each link on hover (.link-wash in globals.css).
const linkClass = "link-wash link-wash-quiet text-sm";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-obsidian text-ivory">
      {/* Columns switch on rem-based container queries, so enlarged text stacks them instead of squeezing them. */}
      <div className="@container">
        <div className="container-site grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-10 pb-8 pt-14 @min-[36rem]:grid-cols-2 @min-[72rem]:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)]">
          <div className="grid content-start gap-4 @min-[36rem]:col-span-2 @min-[72rem]:col-span-1">
            <Link href="/" className="inline-flex min-h-11 flex-wrap items-center gap-x-3 gap-y-1 self-start rounded-ui-sm" aria-label="Cygnus Ventures home">
              <LogoMark className="h-[1.6rem] w-auto text-ivory" />
              <span className="wordmark whitespace-normal!">CYGNUS VENTURES</span>
            </Link>
            <div className="gold-rule gold-rule-start max-w-[12rem]" aria-hidden="true">
              <span className="diamond" />
            </div>
            <p className="max-w-xs text-sm text-mist">Security readiness for B2B SaaS teams.</p>
          </div>

          <nav aria-label="Services">
            <h2 className="label-gold mb-2">Services</h2>
            <ul>
              <li><Link href="/#complimentary-review" className={linkClass}>Complimentary External Security Review</Link></li>
              <li><Link href="/#readiness-sprint" className={linkClass}>Security Readiness Sprint</Link></li>
              <li><Link href="/#continuous-advisory" className={linkClass}>Continuous Security Advisory</Link></li>
            </ul>
          </nav>

          <nav aria-label="Company">
            <h2 className="label-gold mb-2">Company</h2>
            <ul>
              <li><Link href="/#about" className={linkClass}>About</Link></li>
              <li><Link href="/#sample" className={linkClass}>Sample findings</Link></li>
              <li><Link href="/blog" className={linkClass}>Insights</Link></li>
              <li><a href="/blog/rss.xml" className={linkClass}>RSS feed</a></li>
              <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={linkClass}>LinkedIn</a></li>
            </ul>
          </nav>

          <div>
            <h2 className="label-gold mb-2">Contact</h2>
            <ul>
              <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></li>
              <li><Link href="/contact" className={linkClass}>Contact options</Link></li>
              <li><a href={BOOKING_URL} target="_blank" rel="noreferrer" className={linkClass}>Book a consultation</a></li>
            </ul>
          </div>

          <div>
            <h2 className="label-gold mb-2">Registration</h2>
            {/* Registration numbers stay off the site until Zain approves publishing them. */}
            <ul className="grid gap-2 pt-2 text-sm text-mist">
              <li>Cygnus Ventures SMC Pvt Ltd</li>
              <li>SECP incorporated</li>
              <li>FBR and PSEB registered</li>
            </ul>
          </div>
        </div>
        <div className="container-site">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-line-dark py-4 text-[0.8125rem] text-mist">
            <span className="diamond" aria-hidden="true" />
            <p>© 2026 Cygnus Ventures SMC Pvt Ltd</p>
            {/* Legal pages are drafts: linked on preview links only until Zain approves them. */}
            {IS_PREVIEW && (
              <>
                <Link href="/privacy" className="link-wash link-wash-quiet text-[0.8125rem]">Privacy policy (draft)</Link>
                <Link href="/terms" className="link-wash link-wash-quiet text-[0.8125rem]">Terms (draft)</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
