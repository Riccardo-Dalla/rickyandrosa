// 30Nov2026 - Used Claude Code to restyle the events as invitation cards (cream stock, hairline gold frame, script names)
// 30Nov2026 - Used Claude Code to drop the venue maps and scale the cards up on desktop
// 30Nov2026 - Used Claude Code to add a one-line description under each event name
// 29Nov2026 - Used Claude Code to add flip-to-outfit-ideas on the dress code
// 29Nov2026 - Used Claude Code to rebuild Events from the website deck: welcome party + ceremony with drawings, venue maps, directions and calendar links
// 30Nov2026 - Used Claude Code to turn the Events page into a section of the single-page home
// 30Nov2026 - Used Claude Code to tighten the event cards' spacing
// 30Nov2026 - Used Claude Code to flip a card by tapping anywhere on it, and flip it back by tapping anywhere else
"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/AnimatedSection";
import { AddToCalendar } from "@/components/events/AddToCalendar";
import { PinterestBoard } from "@/components/events/PinterestBoard";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { WEDDING_EVENTS, venueMapsUrl } from "@/lib/events";

const eyebrow = "font-sans text-[10px] font-medium uppercase tracking-[0.35em]";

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
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  /** The card whose calendar menu is open is lifted above the cards after it, so the menu is never covered. */
  const [menuCardId, setMenuCardId] = useState<string | null>(null);
  const toggle = (id: string) => setFlippedIds((f) => ({ ...f, [id]: !f[id] }));

  // A flipped card turns back when the guest taps anywhere outside it (taps on it flip it back too).
  const anyFlipped = Object.values(flippedIds).some(Boolean);
  useEffect(() => {
    if (!anyFlipped) return;
    const onDown = (ev: PointerEvent) => {
      const card = ev.target instanceof Element ? ev.target.closest<HTMLElement>("[data-flipcard]") : null;
      setFlippedIds((f) => {
        const next: Record<string, boolean> = {};
        for (const [id, on] of Object.entries(f)) if (on && card?.dataset.flipcard === id) next[id] = true;
        return next;
      });
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [anyFlipped]);

  return (
    <HomeSection id="events">
        <SectionHeader eyebrow={e.eyebrow} title={e.title} />

        <div className="grid gap-4 md:grid-cols-2 lg:gap-8 xl:grid-cols-3">
          {WEDDING_EVENTS.map((event, i) => {
            const copy = e.list[event.id];
            const ideas = e.inspo[event.id];
            const flipped = !!flippedIds[event.id];
            const mapsUrl = venueMapsUrl(event);
            return (
              <FadeIn
                key={event.id}
                delay={i * 0.1}
                // Tablet (2 columns): a lone last card sits centred under the others
                className={`h-full [perspective:2000px] ${menuCardId === event.id ? "relative z-30" : ""} md:max-xl:last:odd:col-span-2 md:max-xl:last:odd:w-[calc(50%-10px)] lg:max-xl:last:odd:w-[calc(50%-20px)] md:max-xl:last:odd:justify-self-center`}
              >
                {/* Flip card: sized by the front; the outfit side covers it and scrolls if it's longer */}
                <div
                  data-flipcard={event.id}
                  className={`relative grid h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
                    flipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                {/* Front: an invitation card. Cream stock, a double hairline gold frame, green ink. */}
                <article
                  inert={flipped}
                  aria-hidden={flipped}
                  // Tap anywhere on the card (except its links and buttons) to see the outfit ideas
                  onClick={(ev) => {
                    if (!ideas || (ev.target instanceof Element && ev.target.closest("a, button"))) return;
                    toggle(event.id);
                  }}
                  className={`${paper} h-full p-2.5 ${ideas ? "cursor-pointer" : ""} transition-transform duration-500 ease-out [backface-visibility:hidden] [grid-area:1/1] hover:-translate-y-1 sm:p-3`}
                >
                  <div className={`${frame} @container flex h-full flex-col items-center px-5 py-6 text-center lg:px-8 lg:py-8`}>
                    {/* Line drawing from the deck, in green ink via a mask */}
                    <div
                      aria-hidden="true"
                      className="h-16 w-full max-w-[180px] bg-rr-green/80 lg:h-24 lg:max-w-[240px]"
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
                      className={`${pinyonScript.className} mt-4 whitespace-nowrap text-[min(3rem,10.5cqi)] leading-[1.1] text-rr-green lg:mt-5`}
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
                        className="mt-1 inline-flex items-center gap-1 font-serif text-[17px] text-rr-green underline decoration-rr-gold/60 underline-offset-[5px] transition-colors hover:decoration-rr-green"
                      >
                        {copy?.venue}
                        <ExternalArrow className="h-3 w-3 text-rr-gold" />
                      </a>
                    ) : (
                      <p className="mt-1 font-serif text-[17px] text-rr-green">{copy?.venue}</p>
                    )}

                    {copy?.description && (
                      <p className="mx-auto mt-3 max-w-xs text-balance font-serif text-[15px] italic leading-snug text-rr-green/75 lg:max-w-sm lg:text-base">
                        {copy.description}
                      </p>
                    )}

                    {copy?.dressCode && (
                      <button
                        type="button"
                        onClick={() => toggle(event.id)}
                        aria-label={`${copy.dressCode}: ${e.dressCodeIdeas}`}
                        className="group mt-2.5 inline-flex items-center gap-1.5 font-serif text-[15px] italic text-rr-green/85 transition-colors hover:text-rr-green lg:text-base"
                      >
                        <span className="underline decoration-rr-gold/60 underline-offset-[5px] group-hover:decoration-rr-green">
                          {copy.dressCode}
                        </span>
                        <span aria-hidden="true" className="not-italic text-[15px] leading-none text-rr-gold">
                          ↻
                        </span>
                      </button>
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

                {/* Back: outfit ideas. Clicking anywhere on it flips back (links inside stop the click). */}
                <article
                  inert={!flipped}
                  aria-hidden={!flipped}
                  onClick={() => toggle(event.id)}
                  className={`${paper} absolute inset-0 flex cursor-pointer flex-col overflow-y-auto overscroll-contain p-5 text-left [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={`${eyebrow} text-warm-gray`}>{copy?.name}</p>
                      <h3 className={`${pinyonScript.className} mt-1 text-[2.5rem] leading-none text-rr-green sm:text-5xl`}>{ideas?.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        toggle(event.id);
                      }}
                      className="shrink-0 font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-rr-green underline decoration-rr-gold underline-offset-[7px] transition-colors hover:text-rr-gold"
                    >
                      ↺ {e.back}
                    </button>
                  </div>
                  <dl className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                    <div>
                      <dt className={`${eyebrow} text-rr-gold`}>{e.forHer}</dt>
                      <dd className="mt-0.5 font-serif text-[15px] leading-snug text-charcoal/85">{ideas?.her}</dd>
                    </div>
                    <div>
                      <dt className={`${eyebrow} text-rr-gold`}>{e.forHim}</dt>
                      <dd className="mt-0.5 font-serif text-[15px] leading-snug text-charcoal/85">{ideas?.him}</dd>
                    </div>
                  </dl>
                  {ideas?.tip && (
                    <p className="mt-3 rounded-xl bg-rr-green/5 px-3.5 py-2.5 font-serif text-[13px] italic leading-snug text-charcoal/75 sm:mt-4 sm:text-sm">
                      {ideas.tip}
                    </p>
                  )}
                  {event.inspoPhotos && event.inspoPhotos.length > 0 && (
                    <div className={`mt-5 grid gap-2 ${event.inspoPhotos.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
                      {event.inspoPhotos.map((photo) => (
                        <figure key={photo.src} className="relative aspect-[3/5] overflow-hidden rounded-lg bg-white">
                          {/* eslint-disable-next-line @next/next/no-img-element -- small inspiration photos */}
                          <img src={photo.src} alt="" loading="lazy" className="h-full w-full object-contain p-1 pb-4" />
                          {photo.credit && (
                            <figcaption className="absolute inset-x-0 bottom-0 truncate bg-gradient-to-t from-black/60 to-transparent px-1.5 pb-1 pt-4 font-sans text-[8px] text-white/90">
                              {photo.href ? (
                                <a href={photo.href} target="_blank" rel="noopener noreferrer" onClick={(ev) => ev.stopPropagation()}>
                                  {photo.credit}
                                </a>
                              ) : (
                                photo.credit
                              )}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  )}
                  {event.pinterestBoard && flipped && (
                    <div className="mt-5 min-h-0 flex-1 overflow-y-auto" onClick={(ev) => ev.stopPropagation()}>
                      <PinterestBoard url={event.pinterestBoard} width={420} />
                    </div>
                  )}
                </article>
                </div>
              </FadeIn>
            );
          })}
        </div>
    </HomeSection>
  );
}
