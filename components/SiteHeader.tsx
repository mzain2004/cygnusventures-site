"use client";

import Link from "next/link";
import { LogoMark } from "@/components/Brand";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#sample", label: "Sample findings" },
  { href: "/#how-it-works", label: "Process" },
  { href: "/#about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isCurrent = (href: string) =>
    (href === "/blog" && (pathname?.startsWith("/blog") ?? false)) || (href === "/contact" && pathname === "/contact");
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
      className={`on-dark sticky top-0 z-50 border-b bg-obsidian/95 text-ivory backdrop-blur-sm transition-colors duration-300 ${
        scrolled ? "border-line-dark" : "border-transparent"
      }`}
    >
      {/* Container queries (rem-based) switch to the menu button when enlarged text no longer fits the full nav. */}
      <div className="@container">
      <nav aria-label="Main" className="container-site flex min-h-header flex-wrap items-center justify-between gap-x-3 gap-y-2 py-2">
        <Link href="/" className="flex min-h-11 shrink-0 items-center gap-3 rounded-ui-sm" aria-label="Cygnus Ventures home">
          <LogoMark className="h-[1.6rem] w-auto text-ivory" />
          <span className="wordmark hidden @min-[30rem]:inline">CYGNUS VENTURES</span>
        </Link>

        <ul className="hidden items-center gap-1 text-[0.9375rem] @min-[64rem]:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-ui-sm px-3 text-mist transition-colors duration-150 hover:text-ivory aria-[current=page]:text-gold-pale"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {/* Hidden only when very large text leaves no room (the menu's Contact link goes to the same page). */}
          <Link href="/contact" className="btn btn-gold btn-compact btn-round hidden @min-[15rem]:inline-flex">
            Get Started
          </Link>

          <details ref={menuRef} className="group relative @min-[64rem]:hidden">
            <summary
              className="flex size-11 cursor-pointer list-none items-center justify-center rounded-menu border border-line-dark-strong text-ivory [&::-webkit-details-marker]:hidden"
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className="size-5 group-open:hidden">
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true" className="hidden size-5 group-open:block">
                <path d="M5 5l10 10M15 5L5 15" />
              </svg>
            </summary>
            <ul className="absolute right-0 top-[calc(100%+0.5rem)] w-[min(18rem,calc(100vw-2.5rem))] rounded-menu border border-line bg-paper p-2 text-ink shadow-menu [--focus:#7A5F32]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={isCurrent(link.href) ? "page" : undefined}
                    className="flex min-h-11 items-center rounded-control px-3 text-base transition-colors hover:bg-tag hover:text-gold-deep aria-[current=page]:text-gold-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </nav>
      </div>
    </header>
  );
}
