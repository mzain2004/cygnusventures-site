"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#mini-audit", label: "Mini-audit" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/#contact", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onBlog = pathname?.startsWith("/blog") ?? false;
  // The mobile menu is a native <details> disclosure, so it opens without JavaScript.
  // Scripts only add closing on Escape, on outside click and after following a link.
  const menuRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const close = (focusSummary: boolean) => {
      if (!menu.open) return;
      menu.open = false;
      if (focusSummary) menu.querySelector("summary")?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const onPointer = (e: PointerEvent) => {
      if (!menu.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  useEffect(() => {
    if (menuRef.current) menuRef.current.open = false;
  }, [pathname]);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled ? "bg-brand-bg/95 border-brand-border/60 backdrop-blur-md" : "bg-brand-bg/90 border-transparent backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex min-h-header w-full max-w-6xl items-center justify-between gap-3 px-5 py-2 sm:px-6 lg:px-8"
      >
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-2.5" aria-label="Cygnus Ventures home">
          <img src="/brand/cygnus-mark-ink.png" alt="" width={30} height={25} className="h-[1.6rem] w-auto" />
          <span className="font-display hidden whitespace-nowrap text-sm font-bold tracking-[0.12em] text-brand-text min-[480px]:inline">
            CYGNUS VENTURES
          </span>
        </Link>

        <ul className="hidden items-center gap-1 text-sm font-medium text-brand-muted lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`inline-flex min-h-11 items-center rounded-ui-sm px-3 transition-colors duration-200 hover:text-brand-purple ${
                  link.href === "/blog" && onBlog ? "text-brand-purple" : ""
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center whitespace-nowrap rounded-control bg-brand-dark-cta px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-brand-purple"
          >
            Free mini-audit
          </Link>

          <details ref={menuRef} className="group relative lg:hidden">
            <summary
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-menu border border-brand-border bg-white text-brand-text [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className="group-open:hidden">
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className="hidden group-open:block">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </summary>
            <ul className="absolute right-0 top-[calc(100%+0.5rem)] w-[min(18rem,calc(100vw-2.5rem))] rounded-menu border border-brand-border bg-white p-2 shadow-[0_12px_32px_-12px_rgb(32_24_39/0.18)]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex min-h-11 items-center rounded-control px-3 text-base text-brand-text transition-colors hover:bg-brand-purple-surface hover:text-brand-purple"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
    </header>
  );
}
