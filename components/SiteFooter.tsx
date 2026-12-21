import Link from "next/link";
import { LogoMark } from "@/components/Brand";
import { BOOKING_URL, CONTACT_EMAIL, IS_PREVIEW, LINKEDIN_URL } from "@/lib/site";

const linkClass =
  "inline-flex min-h-11 items-center text-sm text-ivory underline-offset-4 transition-colors duration-150 hover:text-gold-pale hover:underline";

export default function SiteFooter() {
  return (
    <footer className="on-dark bg-obsidian text-ivory">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-10 pb-8 pt-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,3fr)_minmax(0,2fr)_minmax(0,3fr)_minmax(0,2fr)]">
        <div className="col-span-2 grid content-start gap-4 lg:col-span-1">
          <Link href="/" className="inline-flex min-h-11 items-center gap-3 self-start rounded-ui-sm" aria-label="Cygnus Ventures home">
            <LogoMark className="h-[1.6rem] w-auto text-ivory" />
            <span className="wordmark">CYGNUS VENTURES</span>
          </Link>
          <p className="max-w-xs text-sm text-mist">Security readiness for B2B SaaS teams.</p>
        </div>

        <nav aria-label="Services" className="col-span-2 sm:col-span-1">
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
            <li><Link href="/blog" className={linkClass}>Blog</Link></li>
            <li><a href="/blog/rss.xml" className={linkClass}>RSS feed</a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={linkClass}>LinkedIn</a></li>
          </ul>
        </nav>

        <div className="col-span-2 sm:col-span-1">
          <h2 className="label-gold mb-2">Contact</h2>
          <ul>
            <li><a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>{CONTACT_EMAIL}</a></li>
            <li><Link href="/contact" className={linkClass}>Contact options</Link></li>
            <li><a href={BOOKING_URL} target="_blank" rel="noreferrer" className={linkClass}>Book a consultation</a></li>
          </ul>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <h2 className="label-gold mb-2">Registration</h2>
          <ul className="grid gap-2 pt-2 text-sm text-mist">
            <li>Cygnus Ventures SMC Pvt Ltd</li>
            <li>SECP incorporated</li>
            <li>FBR and PSEB registered</li>
          </ul>
        </div>
      </div>
      <div className="container-site">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line-dark py-5 text-[0.8125rem] text-mist">
          <span className="diamond" aria-hidden="true" />
          <p>© 2026 Cygnus Ventures SMC Pvt Ltd</p>
          {/* Legal pages are drafts: linked on preview links only until Zain approves them. */}
          {IS_PREVIEW && (
            <>
              <Link href="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-gold-pale hover:underline">Privacy policy (draft)</Link>
              <Link href="/terms" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-gold-pale hover:underline">Terms (draft)</Link>
            </>
          )}
        </div>
      </div>
    </footer>
  );
}
