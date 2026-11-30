"use client";

import { useEffect, useState } from "react";
import type { Locale, SiteContent } from "@/content/site";

export default function Header({ locale, nav }: { locale: Locale; nav: SiteContent["nav"] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = [
    { href: "#services", label: nav.services },
    { href: "#work", label: nav.work },
    { href: "#stack", label: nav.stack },
    { href: "#about", label: nav.about },
  ];
  const otherHref = locale === "en" ? "/es/" : "/";
  const otherLang = locale === "en" ? "es" : "en";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[15px] font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-[13px] font-bold text-accent-ink">RL</span>
          Ray Loria
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {items.map((i) => (
            <a key={i.href} href={i.href} className="rounded-lg px-3 py-2 text-sm text-muted transition-colors hover:text-ink">
              {i.label}
            </a>
          ))}
          <a
            href={otherHref}
            hrefLang={otherLang}
            lang={otherLang}
            className="ml-2 rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:border-faint hover:text-ink"
          >
            {nav.switchTo}
          </a>
          <a href="#contact" className="ml-2 rounded-lg bg-ink px-3.5 py-2 text-sm font-medium text-bg transition-opacity hover:opacity-90">
            {nav.contact}
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href={otherHref}
            hrefLang={otherLang}
            lang={otherLang}
            className="rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs text-muted"
          >
            {nav.switchTo}
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-lg border border-line"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-0.5 w-4 bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-4 bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="border-t border-line px-4 pb-5 pt-2 md:hidden" aria-label="Mobile">
          {[...items, { href: "#contact", label: nav.contact }].map((i) => (
            <a key={i.href} href={i.href} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3.5 text-base text-ink">
              {i.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
