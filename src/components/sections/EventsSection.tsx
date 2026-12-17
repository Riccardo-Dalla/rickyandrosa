// 16Dec2026 - Used Muse to unify event card text color; dress code non-italic
// 30Nov2026 - Used Claude Code to restyle the events as invitation cards (cream stock, hairline gold frame, script names)
// 30Nov2026 - Used Claude Code to drop the venue maps and scale the cards up on desktop
// 30Nov2026 - Used Claude Code to add a one-line description under each event name
// 29Nov2026 - Used Claude Code to rebuild Events from the website deck: welcome party + ceremony with drawings, venue maps, directions and calendar links
// 30Nov2026 - Used Claude Code to turn the Events page into a section of the single-page home
// 30Nov2026 - Used Claude Code to tighten the event cards' spacing
// 11Dec2026 - Used Composer via Cursor to make event descriptions full-width non-italic; drop dress-code underline
// 11Dec2026 - Used Composer via Cursor to drop text-balance so event descriptions wrap to full card width
// 11Dec2026 - Used Composer via Cursor to stretch invitation frame and drop max-w-xs/text-balance so descriptions fill card width
// 16Dec2026 - Used Composer via Cursor to drop dress-code card flip; static Formal label + 4:30
// 16Dec2026 - Used Composer via Cursor to tighten events bottom so RSVP continues same green
// 16Dec2026 - Used Composer via Cursor to equalize event card heights via flex stretch
// 16Dec2026 - Used Composer via Cursor to pull RSVP closer under event cards
// 17Dec2026 - Used Composer via Cursor to add Sardinia Notion "details here" link on event card
// 17Dec2026 - Used Composer via Cursor to put Sardinia details link in dress-code slot (no extra card height)
// 17Dec2026 - Used Composer via Cursor to open internal Sardinia details on-site (no new tab)
"use client";

import { useState } from "react";
import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { AddToCalendar } from "@/components/events/AddToCalendar";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { WEDDING_EVENTS, venueMapsUrl } from "@/lib/events";

function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Cream card stock with a soft paper shadow. */
const paper = "rounded-[3px] bg-[#FBF8F3] shadow-[0_1px_0_rgba(255,255,255,0.6)_inset,0_24px_48px_-22px_rgba(0,0,0,0.65)]";
/** Double hairline gold frame, inset from the card edge like letterpress stationery. */
const frame = "border border-rr-gold/70 shadow-[inset_0_0_0_3px_#FBF8F3,inset_0_0_0_4px_rgba(197,164,126,0.45)]";

/** Small gold divider: hairline, diamond, hairline. */
function Ornament() {
  return (
    <div aria-hidden="true" className="my-2.5 flex items-center justify-center gap-3 text-rr-gold lg:my-3">
      <span className="h-px w-10 bg-current opacity-70" />
      <svg viewBox="0 0 10 10" className="h-2 w-2" fill="currentColor">
        <path d="M5 0 10 5 5 10 0 5Z" />
      </svg>
      <span className="h-px w-10 bg-current opacity-70" />
    </div>
  );
}

export function EventsSection() {
  const { t } = useI18n();
  const e = t.events;
  /** The card whose calendar menu is open is lifted above the cards after it, so the menu is never covered. */
  const [menuCardId, setMenuCardId] = useState<string | null>(null);

  return (
    <HomeSection id="events" contentClassName="!pb-4 lg:!pb-6">
        <SectionHeader eyebrow={e.eyebrow} title={e.title} />

        <div className="grid items-stretch gap-4 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {WEDDING_EVENTS.map((event, i) => {
            const copy = e.list[event.id];
            const mapsUrl = venueMapsUrl(event);
            return (
              <FadeIn
                key={event.id}
                delay={i * 0.1}
                // Tablet (2 columns): a lone last card sits centred under the others
                className={`flex h-full flex-col ${menuCardId === event.id ? "relative z-30" : ""} md:max-xl:last:odd:col-span-2 md:max-xl:last:odd:w-[calc(50%-10px)] lg:max-xl:last:odd:w-[calc(50%-20px)] md:max-xl:last:odd:justify-self-center`}
              >
                <article
                  className={`${paper} flex h-full flex-col p-2.5 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-3`}
                >
                  {/* flex-1 + items-stretch: equal card height; body copy full width; center mark + chrome */}
                  <div className={`${frame} @container flex min-h-0 flex-1 flex-col items-stretch px-5 py-6 text-center lg:px-8 lg:py-8`}>
                    {/* Line drawing from the deck, in green ink via a mask */}
                    <div
                      aria-hidden="true"
                      className="mx-auto h-16 w-full max-w-[200px] bg-rr-green/80 lg:h-24 lg:max-w-[280px]"
                      style={{
                        WebkitMaskImage: `url(${event.illustration})`,
                        maskImage: `url(${event.illustration})`,
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center bottom",
                        maskPosition: "center bottom",
                      }}
                    />

                    {/* Sized to the card so even the longest name stays on one line */}
                    <h2
                      className={`${pinyonScript.className} mt-4 self-center whitespace-nowrap text-[min(3rem,10.5cqi)] leading-[1.1] text-rr-green lg:mt-5`}
                    >
                      {copy?.name}
                    </h2>
                    <Ornament />

                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-rr-green lg:text-xs">
                      {copy?.when}
                    </p>
                    {mapsUrl ? (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 self-center font-serif text-[17px] text-rr-green underline decoration-rr-gold/60 underline-offset-[5px] transition-colors hover:decoration-rr-green"
                      >
                        {copy?.venue}
                        <ExternalArrow className="h-3 w-3 text-rr-gold" />
                      </a>
                    ) : (
                      <p className="mt-1 font-serif text-[17px] text-rr-green">{copy?.venue}</p>
                    )}

                    {copy?.description && (
                      <p className="mt-3 w-full max-w-none text-wrap font-serif text-[15px] leading-snug text-rr-green lg:text-base">
                        {copy.description}
                      </p>
                    )}

                    {/* One footer-of-copy line: dress code, Sardinia details link, or invisible spacer — keeps equal card height without stacking both */}
                    {event.detailsUrl && copy?.detailsLink ? (
                      event.detailsUrl.startsWith("/") ? (
                        <Link
                          href={event.detailsUrl}
                          className="mt-2.5 inline-flex items-center gap-1 self-center font-serif text-[15px] text-rr-green underline decoration-rr-gold/60 underline-offset-[5px] transition-colors hover:decoration-rr-green lg:text-base"
                        >
                          {copy.detailsLink}
                        </Link>
                      ) : (
                        <a
                          href={event.detailsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2.5 inline-flex items-center gap-1 self-center font-serif text-[15px] text-rr-green underline decoration-rr-gold/60 underline-offset-[5px] transition-colors hover:decoration-rr-green lg:text-base"
                        >
                          {copy.detailsLink}
                          <ExternalArrow className="h-3 w-3 text-rr-gold" />
                        </a>
                      )
                    ) : (
                      <p
                        className={`mt-2.5 font-serif text-[15px] text-rr-green lg:text-base ${
                          copy?.dressCode ? "" : "invisible"
                        }`}
                        aria-hidden={!copy?.dressCode}
                      >
                        {copy?.dressCode || "\u00a0"}
                      </p>
                    )}

                    {/* Pinned to the bottom so all cards end on the same line */}
                    <div className="mt-auto pt-5 lg:pt-6">
                      <AddToCalendar
                        event={event}
                        title={copy?.calendarTitle ?? ""}
                        label={e.addToCalendar}
                        googleLabel={e.googleCalendar}
                        icsLabel={e.appleOutlook}
                        onOpenChange={(open) => setMenuCardId((cur) => (open ? event.id : cur === event.id ? null : cur))}
                        className="inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-rr-green underline decoration-rr-gold underline-offset-[7px] transition-colors hover:text-rr-gold aria-expanded:text-rr-gold"
                      />
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
    </HomeSection>
  );
}
