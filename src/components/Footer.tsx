// 28Nov2026 - Used Claude Code to hide the footer on /rsvp (form fills the viewport)
// 17Dec2026 - Used Composer via Cursor to hide footer on /sardinia Notion embed
// 17Dec2026 - Used Composer via Cursor to hide footer on /sardegna
"use client";

import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";

export function Footer() {
  const pathname = usePathname();
  const { t } = useI18n();

  if (
    pathname === "/" ||
    pathname === "/save-the-date" ||
    pathname === "/rsvp" ||
    pathname === "/sardegna" ||
    pathname?.startsWith("/singles")
  )
    return null;

  return (
    <footer className="border-t border-divider bg-ivory py-16">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-12">
        <img
          src="https://media.rickyandrosa.com/rr-logo-gold.png"
          alt="R&R"
          className="mx-auto h-20 w-auto"
        />
        <div className="editorial-divider" />
        <p className="font-sans text-xs font-light uppercase tracking-[0.3em] text-warm-gray">
          {t.footer.summerBologna}
        </p>
        <p className="mt-8 font-sans text-[11px] font-light text-warm-gray/60">
          {t.footer.madeWithLove}
        </p>
      </div>
    </footer>
  );
}
