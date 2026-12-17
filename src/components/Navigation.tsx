// 02Dec2026 - Used Claude Code to hide the language pill on the RSVP page
// 01Dec2026 - Used Claude Code to render the bar transparent until the page has loaded (the server HTML was green)
// 30Nov2026 - Used Claude Code to drop the menu for the single-page home: logo, language toggle, and a Back button on inner pages
// 22Oct2026 - Used Composer via Cursor to soften homepage minimal-nav logo hierarchy
// 16Dec2026 - Used Composer via Cursor to show language pill at top until sticky header; then hand off
// 16Dec2026 - Used Composer via Cursor to remove floating hero language pill; keep sticky-header toggle only
// 17Dec2026 - Used Composer via Cursor to make R&R logo return to home hero (scroll or navigate)
// 17Dec2026 - Used Composer via Cursor to place RSVP form fallback pill in the top banner
// 17Dec2026 - Used Composer via Cursor to shrink RSVP Open-form pill to single-line Back height
// 17Dec2026 - Used Composer via Cursor to tighten RSVP fallback pill tracking for "Not loading?" label
// 17Dec2026 - Used Composer via Cursor to drop RSVP fallback pill uppercase for natural i18n casing
// 17Dec2026 - Used Composer via Cursor to add /sardinia Back → events
// 17Dec2026 - Used Composer via Cursor to point Back target at /sardegna
// 17Dec2026 - Used Composer via Cursor to match /sardegna nav bar to Notion dark #191919
"use client";

import { useState, useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useI18n } from "@/lib/i18n/context";
import { rememberReturnSection } from "@/lib/returnHome";

/** Same form opened top-level — Cloudflare's browser check works outside the embed. */
const RSVPIFY_DIRECT_URL = "https://rickyandrosa.rsvpify.com/";

/** Inner pages: which home section Back lands on (null = top). */
const BACK_TARGET: Record<string, string | null> = {
  "/our-story": "our-story",
  "/bologna-guide/one-day": "bologna-guide",
  "/rsvp": null,
  "/sardegna": "events",
};

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  // The server can't know the page path when it prerenders, so the first render must not depend on it:
  // transparent until mounted, then solid green on inner pages or once scrolled.
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const isRsvp = pathname === "/rsvp";
  const { locale, t } = useI18n();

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

  /** Logo → home hero: other routes navigate to `/`; on home, smooth-scroll to top. */
  const goToHero = (e: MouseEvent<HTMLAnchorElement>) => {
    rememberReturnSection(null);
    if (!isHome) return;
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const showLang = !isRsvp;
  const isSardegna = pathname === "/sardegna";
  /** Sticky bar is active — language lives in the header. */
  const stickyHeader = scrolled || (mounted && !isHome);
  const stickyBarClass = isSardegna
    ? "bg-[#191919]/90 backdrop-blur-md"
    : "bg-rr-green/90 backdrop-blur-md";

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-colors duration-500 ${
        stickyHeader ? stickyBarClass : "bg-transparent"
      }`}
    >
      <nav
        className="flex items-center justify-between px-4 py-4 sm:px-6"
        style={{ paddingTop: "max(1rem, env(safe-area-inset-top, 0px))" }}
      >
        <div className="flex items-center gap-4">
          <Link href="/" onClick={goToHero} className="block shrink-0" aria-label="R&R Home">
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

        {isRsvp && (
          <a
            href={RSVPIFY_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-rr-cream/25 px-3 py-2 font-sans text-[10px] font-semibold tracking-wide text-rr-cream/85 transition-colors hover:border-rr-gold/50 hover:text-rr-gold"
          >
            {t.rsvpPage.fallback} ↗
          </a>
        )}
        {showLang && stickyHeader && <LanguageToggle className="relative z-50 text-white/90" />}
      </nav>
    </header>
  );
}
