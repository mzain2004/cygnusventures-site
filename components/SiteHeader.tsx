"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onBlog = pathname?.startsWith("/blog") ?? false;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled 
          ? "bg-brand-bg/95 border-brand-border/60 shadow-[0_1px_3px_0_rgba(32,24,39,0.02)] backdrop-blur-md" 
          : "bg-brand-bg/85 border-transparent backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Cygnus Ventures home">
          <img 
            src="/Cygnus_Ventures_Logo-2.png" 
            alt="Cygnus Ventures Logo" 
            width={32} 
            height={32} 
            className="object-contain transition-transform duration-300 group-hover:scale-105" 
          />
          <span className="font-[var(--font-syne)] font-bold text-sm tracking-[0.15em] text-brand-text">
            CYGNUS VENTURES
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex text-xs font-semibold tracking-wider text-brand-muted uppercase">
          <Link href="/#services" className="transition-colors duration-200 hover:text-brand-purple">Services</Link>
          <Link href="/#mini-audit" className="transition-colors duration-200 hover:text-brand-purple">Mini-audit</Link>
          <Link href="/#how-it-works" className="transition-colors duration-200 hover:text-brand-purple">How it works</Link>
          <Link href="/#about" className="transition-colors duration-200 hover:text-brand-purple">About</Link>
          <Link href="/blog" className={`transition-colors duration-200 hover:text-brand-purple ${onBlog ? "text-brand-purple" : ""}`}>Blog</Link>
          <Link href="/#contact" className="transition-colors duration-200 hover:text-brand-purple">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/blog" className="md:hidden text-xs font-semibold tracking-wider text-brand-muted uppercase hover:text-brand-purple">Blog</Link>
          <Link
            href="/#contact"
            className="rounded-full bg-brand-dark-cta text-white px-5 py-2 text-xs font-semibold hover:bg-brand-purple hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 tracking-wide shadow-sm"
          >
            Free mini-audit
          </Link>
        </div>
      </nav>
    </header>
  );
}
