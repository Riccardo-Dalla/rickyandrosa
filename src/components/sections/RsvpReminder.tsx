// 30Nov2026 - Used Claude Code to close the single-page home with an RSVP reminder
"use client";

import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection } from "@/components/sections/SectionHeader";

/** wave: draw the curved gold edge on top (the home page); the story page draws its own over the globe. title: replaces the lead-in line. */
export function RsvpReminder({ wave = true, title }: { wave?: boolean; title?: string }) {
  const { t } = useI18n();
  return (
    <HomeSection id="rsvp-reminder" tone="cream" waveFrom={wave ? "green" : undefined}>
      <FadeIn className="flex flex-col items-center text-center">
        {/* Script lead-in; the button below completes it */}
        <h2 className={`${pinyonScript.className} text-balance text-[3rem] leading-[1.1] text-rr-green sm:text-[4.25rem]`}>
          {title ?? t.home.rsvpReminder}
        </h2>
        <Link
          href="/rsvp"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-rr-green px-10 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-rr-cream transition-colors hover:bg-rr-gold hover:text-rr-green"
        >
          {t.nav.rsvp}
        </Link>
      </FadeIn>
    </HomeSection>
  );
}
