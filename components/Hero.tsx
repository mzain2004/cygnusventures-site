import { HeroArt, type HeroArtVariant } from "@/components/Brand";
import { BOOKING_URL, REVIEW_MAILTO } from "@/lib/site";

/** The artwork chosen for the homepage after the Stage 4 comparison (see /preview/hero-art). */
export const HERO_ART: HeroArtVariant = "b";

export default function Hero({ art = HERO_ART, titleId = "hero-title" }: { art?: HeroArtVariant; titleId?: string }) {
  return (
    <section aria-labelledby={titleId} className="on-dark bg-obsidian text-ivory">
      <div className="container-site grid grid-cols-[minmax(0,1fr)] items-center gap-10 pb-12 pt-6 md:grid-cols-[minmax(0,1fr)_minmax(0,13rem)] md:gap-10 md:py-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16 lg:py-24">
        <div>
          <h1 id={titleId} className="type-display">
            We fix what your buyer&apos;s security review will find, before it stalls the deal.
          </h1>
          <p className="type-lede mt-5 text-mist">
            Security readiness for B2B SaaS teams of 5 to 50 selling to larger companies. We review what an enterprise buyer&apos;s security team will check, fix it with you, and prepare the answers they ask for.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href={REVIEW_MAILTO} className="btn btn-gold" data-primary-cta>
              Request a free review
            </a>
            <a href={BOOKING_URL} target="_blank" rel="noreferrer" className="btn btn-outline-dark">
              Book a consultation
            </a>
          </div>
          <p className="mt-4 max-w-md text-sm text-mist">Complimentary review: passive public checks, up to three verified findings, no access required.</p>
        </div>
        <HeroArt variant={art} className="hidden w-full md:block lg:max-w-[22rem] lg:justify-self-end" />
      </div>
    </section>
  );
}
