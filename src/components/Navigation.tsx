// 02Dec2026 - Used Claude Code to hide the language pill on the RSVP page
// 01Dec2026 - Used Claude Code to render the bar transparent until the page has loaded (the server HTML was green)
// 30Nov2026 - Used Claude Code to drop the menu for the single-page home: logo, language toggle, and a Back button on inner pages
// 22Oct2026 - Used Composer via Cursor to soften homepage minimal-nav logo hierarchy
// 16Dec2026 - Used Composer via Cursor to show language pill at top until sticky header; then hand off
// 16Dec2026 - Used Composer via Cursor to remove floating hero language pill; keep sticky-header toggle only
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useI18n } from "@/lib/i18n/context";
import { rememberReturnSection } from "@/lib/returnHome";

/** Inner pages: which home section Back lands on (null = top). */
const BACK_TARGET: Record<string, string | null> = {
  "/our-story": "our-story",
  "/bologna-guide/one-day": "bologna-guide",
  "/rsvp": null,
};

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  // The server can't know the page path when it prerenders, so the first render must not depend on it:
  // transparent until mounted, then solid green on inner pages or once scrolled.
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const { locale } = useI18n();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    setMounted(true);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (pathname === "/save-the-date" || pathname?.startsWith("/singles")) return null;

  const hasBack = !isHome && pathname in BACK_TARGET;
  // Straight back to the section the guest came from, without a long scroll from the top.
  const goBack = () => {
    rememberReturnSection(BACK_TARGET[pathname] ?? null);
    router.push("/", { scroll: false });
  };

  const showLang = pathname !== "/rsvp";
  /** Sticky green bar is active — language lives in the header. */
  const stickyHeader = scrolled || (mounted && !isHome);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-500 ${
        stickyHeader ? "bg-rr-green/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav
        className="flex items-center justify-between px-4 py-4 sm:px-6"
        style={{ paddingTop: "max(1rem, env(safe-area-inset-top, 0px))" }}
      >
        <div className="flex items-center gap-4">
          <Link href="/" className="block shrink-0" aria-label="R&R Home">
            {/* eslint-disable-next-line @next/next/no-img-element -- R2-hosted logo */}
            <img src="https://media.rickyandrosa.com/rr-logo-gold.png" alt="R&R" className="h-auto w-[52px]" />
          </Link>
          {hasBack && (
            <button
              type="button"
              onClick={goBack}
              className="inline-flex items-center gap-1.5 rounded-full border border-rr-gold/50 px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-rr-gold transition-colors hover:bg-rr-gold hover:text-rr-green"
            >
              ← {locale === "it" ? "Indietro" : "Back"}
            </button>
          )}
        </div>

        {showLang && stickyHeader && <LanguageToggle className="relative z-50 text-white/90" />}
      </nav>
    </header>
  );
}
