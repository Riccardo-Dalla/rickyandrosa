// 30Nov2026 - Used Claude Code to close the single-page home with an RSVP reminder
// 16Dec2026 - Used Composer via Cursor to tighten home RSVP→hotels gap
// 16Dec2026 - Used Composer via Cursor to keep home RSVP on events green (no wave over text)
// 16Dec2026 - Used Composer via Cursor to drop Pinyon RSVP heading; keep CTA only
// 16Dec2026 - Used Composer via Cursor to restore closing cream RSVP script after FAQ
// 16Dec2026 - Used Composer via Cursor to restyle green-tone RSVP as square gold card-inverted CTA
// 16Dec2026 - Used Composer via Cursor to match RSVP double white frame to event cards + tighten spacing
// 16Dec2026 - Used Composer via Cursor to add gold double hairline on green RSVP hover
// 16Dec2026 - Used Composer via Cursor to inset RSVP double hairline like EventsSection paper+frame
// 16Dec2026 - Used Composer via Cursor to tighten green RSVP outer padding before white hairline
// 16Dec2026 - Used Composer via Cursor to match green RSVP colors to EventsSection paper+frame (not inverted)
// 16Dec2026 - Used Composer via Cursor to set RSVP CTA labels in Bodoni Moda Didone caps
// 16Dec2026 - Used Composer via Cursor to stretch green RSVP CTA to events card-grid width
// 16Dec2026 - Used Composer via Cursor to unify cream/story RSVP CTAs to events card-style button
// 16Dec2026 - Used Composer via Cursor to restore RSVP CTA to centered auto-width (not full column)
// 16Dec2026 - Used Composer via Cursor to split RSVP CTA by tone: cream→green+white, green→paper+gold
// 16Dec2026 - Used Composer via Cursor to make cream-tone RSVP inset gutter rr-green (keep gold hairlines)
// 16Dec2026 - Used Composer via Cursor to switch cream-tone RSVP double hairline from gold to white
// 17Dec2026 - Used Composer via Cursor to allow contentClassName override (story page top pad)
// 17Dec2026 - Used Composer via Cursor to waveFrom opposite tone (cream→green story RSVP)
// 17Dec2026 - Used Composer via Cursor to set green-tone RSVP script title white (See you in Bologna)
"use client";

import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { bodoniModa, pinyonScript } from "@/lib/fonts";
import { HomeSection, type SectionTone } from "@/components/sections/SectionHeader";

/** Same stock as EventsSection paper; tighter padding before the hairline frame. */
const cardPad = "rounded-[3px] p-1.5 sm:p-2";

/**
 * Green-section CTA: cream paper + gold double hairline + green label (matches event cards on green bg).
 * Idle: gold / paper gap / gold on #FBF8F3. Hover: fuller gold + warmer paper.
 */
const greenToneOuter = `${cardPad} bg-[#FBF8F3] text-rr-green transition-colors hover:bg-[#F8F1E8]`;
const greenToneFrame =
  "border border-rr-gold/70 shadow-[inset_0_0_0_3px_#FBF8F3,inset_0_0_0_4px_rgba(197,164,126,0.45)] group-hover:border-rr-gold group-hover:shadow-[inset_0_0_0_3px_#F8F1E8,inset_0_0_0_4px_rgba(197,164,126,0.55)]";

/**
 * Cream/white-section CTA: green fill + cream label; white double hairline with green gutter (same as fill).
 * Idle: white / rr-green gap / white. Hover: fuller white + hover green #254836.
 */
const creamToneOuter = `${cardPad} bg-rr-green text-rr-cream transition-colors hover:bg-[#254836]`;
const creamToneFrame =
  "border border-white/80 shadow-[inset_0_0_0_3px_#1F3A2E,inset_0_0_0_4px_rgba(255,255,255,0.75)] group-hover:border-white group-hover:shadow-[inset_0_0_0_3px_#254836,inset_0_0_0_4px_rgba(255,255,255,0.9)]";

/** wave: curved gold edge on top when this section starts a new tone. title: optional script lead-in (story page). showScript: home closing CTA uses t.home.rsvpReminder. compactBottom: less padding under the CTA (home, before hotels). */
export function RsvpReminder({
  wave = true,
  title,
  showScript = false,
  compactBottom = false,
  tone = "cream",
  id = "rsvp-reminder",
  contentClassName = "",
}: {
  wave?: boolean;
  title?: string;
  /** When true (and title unset), show cursive t.home.rsvpReminder above the button. */
  showScript?: boolean;
  compactBottom?: boolean;
  /** Home keeps green with Events; story page / closing CTA stay cream. */
  tone?: SectionTone;
  id?: string;
  /** Extra HomeSection content padding (e.g. tighter pt under Adventures globe). */
  contentClassName?: string;
}) {
  const { t } = useI18n();
  const onGreen = tone === "green";
  const heading = title ?? (showScript ? t.home.rsvpReminder : undefined);
  const pad = [
    // Sit closer under the event card grid on home green
    onGreen && !wave ? "!pt-1 lg:!pt-2" : "",
    compactBottom ? "!pb-8 lg:!pb-10" : "",
    contentClassName,
  ]
    .filter(Boolean)
    .join(" ");

  /* Bodoni Moda Didone caps — matches hero WEDDING + reference RSVP sample */
  const labelClass = `${bodoniModa.className} inline-flex items-center justify-center gap-2 px-10 py-3.5 text-[12px] font-medium uppercase tracking-[0.4em]`;

  const outerClass = onGreen ? greenToneOuter : creamToneOuter;
  const frameClass = onGreen ? greenToneFrame : creamToneFrame;

  return (
    <HomeSection
      id={id}
      tone={tone}
      waveFrom={wave ? (onGreen ? "cream" : "green") : undefined}
      contentClassName={pad}
    >
      {/* Content-sized CTA, centered; chrome splits by section tone. */}
      <FadeIn className="flex flex-col items-center text-center">
        {heading ? (
          <h2
            className={`${pinyonScript.className} text-balance text-[3rem] leading-[1.1] sm:text-[4.25rem] ${
              onGreen ? "text-white" : "text-rr-green"
            }`}
          >
            {heading}
          </h2>
        ) : null}
        <Link
          href="/rsvp"
          className={`group inline-block ${heading ? "mt-6" : "mt-0"} ${outerClass}`}
        >
          <span className={`${frameClass} ${labelClass}`}>{t.nav.rsvp}</span>
        </Link>
      </FadeIn>
    </HomeSection>
  );
}
