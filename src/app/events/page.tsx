// 30Nov2026 - Used Claude Code to restyle the events as invitation cards (cream stock, hairline gold frame, script names)
// 30Nov2026 - Used Claude Code to drop the venue maps and scale the cards up on desktop
// 30Nov2026 - Used Claude Code to add a one-line description under each event name
// 29Nov2026 - Used Claude Code to add flip-to-outfit-ideas on the dress code
// 29Nov2026 - Used Claude Code to rebuild Events from the website deck: welcome party + ceremony with drawings, venue maps, directions and calendar links
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/AnimatedSection";
import { AddToCalendar } from "@/components/events/AddToCalendar";
import { PinterestBoard } from "@/components/events/PinterestBoard";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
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
    <div aria-hidden="true" className="my-4 flex items-center justify-center gap-3 text-rr-gold lg:my-5">
      <span className="h-px w-10 bg-current opacity-70" />
      <svg viewBox="0 0 10 10" className="h-2 w-2" fill="currentColor">
        <path d="M5 0 10 5 5 10 0 5Z" />
      </svg>
      <span className="h-px w-10 bg-current opacity-70" />
    </div>
  );
}

export default function Events() {
  const { t } = useI18n();
  const e = t.events;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const toggle = (id: string) => setFlippedIds((f) => ({ ...f, [id]: !f[id] }));

  return (
    <div className="min-h-[100dvh] bg-rr-green">
      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-20 sm:px-8 lg:px-10 lg:pt-[88px]">
        <header className="mb-8">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className={`${eyebrow} text-rr-blush`}
          >
            {e.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className={`${pinyonScript.className} text-[4rem] leading-[1.05] text-rr-gold sm:text-[5rem]`}
          >
            {e.title}
          </motion.h1>
        </header>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">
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
                className="h-full [perspective:2000px] md:max-xl:last:odd:col-span-2 md:max-xl:last:odd:w-[calc(50%-10px)] lg:max-xl:last:odd:w-[calc(50%-20px)] md:max-xl:last:odd:justify-self-center"
              >
                {/* Flip card: both faces share one grid cell so the card keeps the taller face's height */}
                <div
                  className={`grid h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] lg:min-h-[min(640px,calc(100dvh-270px))] ${
                    flipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                {/* Front: an invitation card. Cream stock, a double hairline gold frame, green ink. */}
                <article
                  inert={flipped}
                  aria-hidden={flipped}
                  className={`${paper} h-full p-2.5 transition-transform duration-500 ease-out [backface-visibility:hidden] [grid-area:1/1] hover:-translate-y-1 sm:p-3`}
                >
                  <div className={`${frame} @container flex h-full flex-col items-center px-6 py-10 text-center lg:px-10 lg:py-12`}>
                    {/* Line drawing from the deck, in green ink via a mask */}
                    <div
                      aria-hidden="true"
                      className="h-24 w-full max-w-[220px] bg-rr-green/80 lg:h-32 lg:max-w-[300px]"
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
                      className={`${pinyonScript.className} mt-7 whitespace-nowrap text-[min(3.25rem,10.5cqi)] leading-[1.15] text-rr-green lg:mt-9`}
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
                        className="mt-2 inline-flex items-center gap-1 font-serif text-[17px] text-rr-green underline decoration-rr-gold/60 underline-offset-[5px] transition-colors hover:decoration-rr-green lg:text-lg"
                      >
                        {copy?.venue}
                        <ExternalArrow className="h-3 w-3 text-rr-gold" />
                      </a>
                    ) : (
                      <p className="mt-2 font-serif text-[17px] text-rr-green lg:text-lg">{copy?.venue}</p>
                    )}

                    {copy?.description && (
                      <p className="mx-auto mt-5 max-w-xs text-balance font-serif text-[15px] italic leading-relaxed text-rr-green/75 lg:max-w-sm lg:text-[17px]">
                        {copy.description}
                      </p>
                    )}

                    {copy?.dressCode && (
                      <button
                        type="button"
                        onClick={() => toggle(event.id)}
                        aria-label={`${copy.dressCode}: ${e.dressCodeIdeas}`}
                        className="group mt-4 inline-flex items-center gap-1.5 font-serif text-[15px] italic text-rr-green/85 transition-colors hover:text-rr-green lg:text-base"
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
                    <div className="mt-auto pt-7 lg:pt-9">
                      <AddToCalendar
                        event={event}
                        title={copy?.calendarTitle ?? ""}
                        label={e.addToCalendar}
                        googleLabel={e.googleCalendar}
                        icsLabel={e.appleOutlook}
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
                  className={`${paper} flex h-full cursor-pointer flex-col overflow-hidden p-6 text-left [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)] sm:p-7`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={`${eyebrow} text-warm-gray`}>{copy?.name}</p>
                      <h3 className={`${pinyonScript.className} mt-1 text-5xl leading-[1.05] text-rr-green`}>{ideas?.title}</h3>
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
                  <dl className="mt-5 space-y-4">
                    <div>
                      <dt className={`${eyebrow} text-rr-gold`}>{e.forHer}</dt>
                      <dd className="mt-1 font-serif text-[15px] leading-relaxed text-charcoal/85">{ideas?.her}</dd>
                    </div>
                    <div>
                      <dt className={`${eyebrow} text-rr-gold`}>{e.forHim}</dt>
                      <dd className="mt-1 font-serif text-[15px] leading-relaxed text-charcoal/85">{ideas?.him}</dd>
                    </div>
                  </dl>
                  <p className="mt-5 rounded-xl bg-rr-green/5 px-4 py-3 font-serif text-sm italic leading-relaxed text-charcoal/75">
                    {ideas?.tip}
                  </p>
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
      </div>
    </div>
  );
}
