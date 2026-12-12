// 30Nov2026 - Used Claude Code to restyle the events as invitation cards (cream stock, hairline gold frame, script names)
// 30Nov2026 - Used Claude Code to drop the venue maps and scale the cards up on desktop
// 30Nov2026 - Used Claude Code to add a one-line description under each event name
// 29Nov2026 - Used Claude Code to add flip-to-outfit-ideas on the dress code
// 29Nov2026 - Used Claude Code to rebuild Events from the website deck: welcome party + ceremony with drawings, venue maps, directions and calendar links
// 30Nov2026 - Used Claude Code to turn the Events page into a section of the single-page home
// 30Nov2026 - Used Claude Code to tighten the event cards' spacing
// 30Nov2026 - Used Claude Code to flip a card by tapping anywhere on it, and flip it back by tapping anywhere else
// 10Dec2026 - Used Composer via Cursor to replace dress-code copy with a mood-board collage
// 11Dec2026 - Used Composer via Cursor to split welcome text-only vs Summer formal look rows
// 11Dec2026 - Used Composer via Cursor to make event descriptions full-width non-italic; drop dress-code underline
// 11Dec2026 - Used Composer via Cursor to drop text-balance so event descriptions wrap to full card width
// 11Dec2026 - Used Composer via Cursor to stretch invitation frame and drop max-w-xs/text-balance so descriptions fill card width
"use client";

import { useEffect, useState } from "react";
import { FadeIn } from "@/components/AnimatedSection";
import { AddToCalendar } from "@/components/events/AddToCalendar";
import { DressCodeLooks } from "@/components/events/DressCodeLooks";
import { PinterestBoard } from "@/components/events/PinterestBoard";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { SUMMER_FORMAL_GENTS, SUMMER_FORMAL_LADIES } from "@/lib/dress-code";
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

function DressCodeCopy({
  forHer,
  forHim,
  her,
  him,
  tip,
  showLooks,
}: {
  forHer: string;
  forHim: string;
  her: string;
  him: string;
  tip: string;
  showLooks: boolean;
}) {
  return (
    <div className="mt-3 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-0.5">
      <div>
        <p className={`${eyebrow} text-rr-gold`}>{forHer}</p>
        <p className="mt-1 font-serif text-[14px] leading-snug text-rr-green/90 sm:text-[15px]">{her}</p>
        {showLooks && <DressCodeLooks looks={SUMMER_FORMAL_LADIES} className="mt-2" />}
      </div>
      <div>
        <p className={`${eyebrow} text-rr-gold`}>{forHim}</p>
        <p className="mt-1 font-serif text-[14px] leading-snug text-rr-green/90 sm:text-[15px]">{him}</p>
        {showLooks && <DressCodeLooks looks={SUMMER_FORMAL_GENTS} className="mt-2" />}
      </div>
      {tip && (
        <p className="border-t border-rr-gold/25 pt-2.5 font-serif text-[13px] italic leading-snug text-rr-green/70 sm:text-[14px]">
          {tip}
        </p>
      )}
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
            const showLooks = event.id === "ceremony";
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
                  {/* items-stretch so body copy can use full interior width; center only the mark + chrome */}
                  <div className={`${frame} @container flex h-full flex-col items-stretch px-5 py-6 text-center lg:px-8 lg:py-8`}>
                    {/* Line drawing from the deck, in green ink via a mask */}
                    <div
                      aria-hidden="true"
                      className="mx-auto h-16 w-full max-w-[180px] bg-rr-green/80 lg:h-24 lg:max-w-[240px]"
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
                      <p className="mt-3 w-full max-w-none text-wrap font-serif text-[15px] leading-snug text-rr-green/75 lg:text-base">
                        {copy.description}
                      </p>
                    )}

                    {copy?.dressCode && (
                      <button
                        type="button"
                        onClick={() => toggle(event.id)}
                        aria-label={`${copy.dressCode}: ${e.dressCodeIdeas}`}
                        className="group mt-2.5 inline-flex items-center gap-1.5 self-center font-serif text-[15px] italic text-rr-green/85 transition-colors hover:text-rr-green lg:text-base"
                      >
                        <span>{copy.dressCode}</span>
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

                {/* Back: dress-code details. Clicking anywhere flips back (links inside stop the click). */}
                <article
                  inert={!flipped}
                  aria-hidden={!flipped}
                  onClick={() => toggle(event.id)}
                  className={`${paper} absolute inset-0 flex cursor-pointer flex-col overflow-hidden p-4 text-left [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-5`}
                >
                  <div className="flex shrink-0 items-start justify-between gap-3">
                    <div>
                      <p className={`${eyebrow} text-warm-gray`}>{copy?.name}</p>
                      <h3 className={`${pinyonScript.className} mt-0.5 text-[2.25rem] leading-none text-rr-green sm:text-[2.75rem]`}>
                        {ideas?.title}
                      </h3>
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
                  {ideas && (
                    <DressCodeCopy
                      forHer={e.forHer}
                      forHim={e.forHim}
                      her={ideas.her}
                      him={ideas.him}
                      tip={ideas.tip}
                      showLooks={showLooks}
                    />
                  )}
                  {event.pinterestBoard && flipped && (
                    <div className="mt-3 max-h-[40%] min-h-0 shrink-0 overflow-y-auto" onClick={(ev) => ev.stopPropagation()}>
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
