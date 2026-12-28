import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { IS_PREVIEW } from "@/lib/site";

/** Draft legal page: shown on preview links only, never on the live site, until approved. */
export default function LegalDraft({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  if (!IS_PREVIEW) notFound();
  return (
    <div className="relative flex min-h-screen flex-col bg-ivory text-ink">
      <SiteHeader />
      <main id="main-content" className="flex-grow">
        <article className="container-site max-w-3xl! py-section">
          <p className="mb-8 rounded-ui-sm border border-line-strong bg-tag px-4 py-3 text-sm text-gold-deep">
            Draft for legal review. This page appears on preview links only, returns 404 on the live site and is not legal advice. Sections marked &ldquo;Proposed&rdquo; are commercial proposals for discussion, not approved terms.
          </p>
          <h1 className="type-display">{title}</h1>
          <p className="mt-4 text-sm text-slate">Last updated: {updated}</p>
          <div className="post-content mt-10">{children}</div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
