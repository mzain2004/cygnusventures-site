import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import Hero, { HERO_ART } from "@/components/Hero";
import type { HeroArtVariant } from "@/components/Brand";
import { IS_PREVIEW } from "@/lib/site";

export const metadata: Metadata = { title: "Hero artwork alternatives (preview)", robots: { index: false, follow: false } };

const variants: { id: HeroArtVariant; name: string; note: string }[] = [
  { id: "a", name: "A. Constellation", note: "The Cygnus constellation from the letterhead, fine gold lines and star points, no rings." },
  { id: "b", name: "B. Company logo", note: "The genuine logo as the hero visual, in letterhead gold over the letterhead's diamond rule." },
  { id: "c", name: "C. Logo with constellation", note: "The logo for identification, the constellation as a quiet secondary motif." },
];

/** Review page for the three hero treatments. Preview links only. */
export default function HeroArtPreview() {
  if (!IS_PREVIEW) notFound();
  return (
    <div className="bg-ivory text-ink">
      <SiteHeader />
      <main id="main-content">
        {variants.map((v) => (
          <div key={v.id} id={`art-${v.id}`}>
            <div className="container-site flex flex-wrap items-baseline gap-x-4 gap-y-1 py-5">
              <h2 className="font-display text-2xl font-semibold">{v.name}</h2>
              <p className="text-sm text-slate">
                {v.note}
                {v.id === HERO_ART ? " Used on the homepage." : ""}
              </p>
            </div>
            <Hero art={v.id} titleId={`hero-title-${v.id}`} />
          </div>
        ))}
      </main>
    </div>
  );
}
