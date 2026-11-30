// 30Nov2026 - Used Claude Code to add FAQ to the menu
// 22Oct2026 - Used Composer via Cursor to soften homepage minimal-nav logo hierarchy
// 22Oct2026 - Used Composer via Cursor to fix mobile burger X gap at center cross
// 22Oct2026 - Used Composer via Cursor to remove gallery nav item
// 28Nov2026 - Used Claude Code to always show the menu, drop Reverse Registry, point RSVP to /rsvp, keep the bar transparent until scrolled, and add Hotels
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useI18n } from "@/lib/i18n/context";

function useNavItems() {
  const { t } = useI18n();
  return [
    { label: t.nav.home, href: "/" },
    { label: t.nav.events, href: "/events" },
    { label: t.nav.hotels, href: "/hotels" },
    { label: t.nav.bolognaGuide, href: "/bologna-guide" },
    { label: t.nav.ourStory, href: "/our-story" },
    { label: t.nav.faq, href: "/faq" },
    { label: t.nav.rsvp, href: "/rsvp" },
  ];
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isSaveTheDate = pathname === "/save-the-date";
  const { t } = useI18n();
  const NAV_ITEMS = useNavItems();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (isSaveTheDate || pathname?.startsWith("/singles")) return null;

  // Transparent over every page's dark top section; solid once scrolled onto ivory content
  const showSolid = scrolled;

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showSolid
            ? "bg-ivory/95 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        }`}
      >
        <nav className="flex items-center justify-between px-4 py-4 sm:px-6" style={{ paddingTop: "max(1rem, env(safe-area-inset-top, 0px))" }}>
          {/* Left — R&R logo */}
          <Link href="/" className="block shrink-0" aria-label="R&R Home">
            <img src="https://media.rickyandrosa.com/rr-logo-gold.png" alt="R&R" className="h-10 w-auto" />
          </Link>

          {/* Center — Desktop nav */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                {"external" in item && item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-xs font-sans font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                      showSolid ? "text-charcoal" : "text-white/90"
                    }`}
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link
                    href={item.href}
                    className={`text-xs font-sans font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold ${
                      pathname === item.href
                        ? "text-gold"
                        : showSolid
                        ? "text-charcoal"
                        : "text-white/90"
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Right — Language toggle + mobile burger */}
          <div className="flex items-center gap-3">
            {/* Mobile burger (rightmost via order-last) — absolute bars so open state shares one center (no flex-gap hole) */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative z-50 order-last flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label={t.nav.toggleMenu}
            >
              <span
                className={`absolute block h-[1.5px] w-6 transition-all duration-300 ${
                  isOpen
                    ? "rotate-45 bg-charcoal"
                    : `-translate-y-[3.5px] ${showSolid ? "bg-charcoal" : "bg-white"}`
                }`}
              />
              <span
                className={`absolute block h-[1.5px] w-6 transition-all duration-300 ${
                  isOpen
                    ? "-rotate-45 bg-charcoal"
                    : `translate-y-[3.5px] ${showSolid ? "bg-charcoal" : "bg-white"}`
                }`}
              />
            </button>

            <LanguageToggle className={`relative z-50 ${showSolid || isOpen ? "text-charcoal" : "text-white/90"}`} />
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ivory/98 backdrop-blur-lg lg:hidden"
          >
            <div className="flex h-full flex-col items-center justify-center gap-8">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  {"external" in item && item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-3xl font-light tracking-wide text-charcoal transition-colors hover:text-gold"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={`font-sans text-3xl font-light tracking-wide transition-colors hover:text-gold ${
                        pathname === item.href ? "text-gold" : "text-charcoal"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
