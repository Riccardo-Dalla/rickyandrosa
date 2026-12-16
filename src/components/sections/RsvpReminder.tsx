// 30Nov2026 - Used Claude Code to close the single-page home with an RSVP reminder
// 16Dec2026 - Used Composer via Cursor to tighten home RSVP→hotels gap
// 16Dec2026 - Used Composer via Cursor to keep home RSVP on events green (no wave over text)
// 16Dec2026 - Used Composer via Cursor to drop Pinyon RSVP heading; keep CTA only
// 16Dec2026 - Used Composer via Cursor to restore closing cream RSVP script after FAQ
// 16Dec2026 - Used Composer via Cursor to restyle green-tone RSVP as square gold card-inverted CTA
"use client";

import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection, type SectionTone } from "@/components/sections/SectionHeader";

/** Match event invitation card corner + hairline weight (EventsSection paper/frame). */
const cardRadius = "rounded-[3px]";
const cardBorder = "border";

/** wave: curved gold edge on top when this section starts a new tone. title: optional script lead-in (story page). showScript: home closing CTA uses t.home.rsvpReminder. compactBottom: less padding under the CTA (home, before hotels). */
export function RsvpReminder({
  wave = true,
  title,
  showScript = false,
  compactBottom = false,
  tone = "cream",
  id = "rsvp-reminder",
}: {
  wave?: boolean;
  title?: string;
  /** When true (and title unset), show cursive t.home.rsvpReminder above the button. */
  showScript?: boolean;
  compactBottom?: boolean;
  /** Home keeps green with Events; story page / closing CTA stay cream. */
  tone?: SectionTone;
  id?: string;
}) {
  const { t } = useI18n();
  const onGreen = tone === "green";
  const heading = title ?? (showScript ? t.home.rsvpReminder : undefined);
  const pad = [
    // Continue Events visually: less air above the CTA on home green
    onGreen && !wave ? "!pt-4 lg:!pt-6" : "",
    compactBottom ? "!pb-8 lg:!pb-10" : "",
  ]
    .filter(Boolean)
    .join(" ");

  // Green (after events): inverted card — gold fill, white outline, sharp corners like invitation stock.
  // Cream (FAQ / story): keep green pill CTA.
  const ctaClass = onGreen
    ? `${cardRadius} ${cardBorder} border-white bg-rr-gold text-rr-green hover:bg-rr-cream hover:border-rr-cream`
    : "rounded-full bg-rr-green text-rr-cream hover:bg-rr-gold hover:text-rr-green";

  return (
    <HomeSection
      id={id}
      tone={tone}
      waveFrom={wave ? "green" : undefined}
      contentClassName={pad}
    >
      <FadeIn className="flex flex-col items-center text-center">
        {heading ? (
          <h2
            className={`${pinyonScript.className} text-balance text-[3rem] leading-[1.1] sm:text-[4.25rem] ${
              onGreen ? "text-rr-gold" : "text-rr-green"
            }`}
          >
            {heading}
          </h2>
        ) : null}
        <Link
          href="/rsvp"
          className={`mt-6 inline-flex items-center gap-2 px-10 py-3.5 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] transition-colors ${ctaClass}`}
        >
          {t.nav.rsvp}
        </Link>
      </FadeIn>
    </HomeSection>
  );
}
