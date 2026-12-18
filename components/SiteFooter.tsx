import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-border bg-white py-12">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <img 
                src="/Cygnus_Ventures_Logo-2.png" 
                alt="Cygnus Ventures" 
                width={24} 
                height={24} 
                className="object-contain" 
              />
              <span className="font-[var(--font-syne)] font-bold text-xs tracking-[0.12em] text-brand-text uppercase">
                CYGNUS VENTURES
              </span>
            </div>
            <p className="text-xs text-brand-muted mt-2 font-medium">
              Security readiness for B2B SaaS teams
            </p>
            <p className="text-[11px] text-brand-muted mt-0.5">
              Cygnus Ventures SMC Pvt Ltd · contact@cygnusventures.dev
            </p>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/blog" className="text-xs font-semibold tracking-wider text-brand-muted uppercase hover:text-brand-purple transition-colors">Blog</Link>
            <a
              href="https://www.linkedin.com/company/cygnus-ventures-smc-pvt-ltd"
              target="_blank"
              rel="noreferrer"
              aria-label="Cygnus Ventures on LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand-border bg-white text-brand-muted hover:text-brand-purple hover:border-brand-purple hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        <div className="border-t border-brand-border/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-brand-muted">
          <p>© 2026 Cygnus Ventures SMC Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-brand-purple cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-brand-purple cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
