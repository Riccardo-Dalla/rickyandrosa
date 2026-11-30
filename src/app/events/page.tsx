// 30Nov2026 - Used Claude Code to add a one-line description under each event name
// 29Nov2026 - Used Claude Code to add flip-to-outfit-ideas on the dress code
// 29Nov2026 - Used Claude Code to rebuild Events from the website deck: welcome party + ceremony with drawings, venue maps, directions and calendar links
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeIn } from "@/components/AnimatedSection";
import { VenueMap } from "@/components/events/VenueMap";
import { AddToCalendar } from "@/components/events/AddToCalendar";
import { PinterestBoard } from "@/components/events/PinterestBoard";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { WEDDING_EVENTS, venueMapsUrl } from "@/lib/events";

const eyebrow = "font-sans text-[10px] font-medium uppercase tracking-[0.35em]";
const pillButton = `${eyebrow} inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-semibold tracking-[0.22em] transition-colors`;

function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="2.25" />
    </svg>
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

        <div className="mx-auto grid max-w-[1100px] gap-5 md:grid-cols-2">
          {WEDDING_EVENTS.map((event, i) => {
            const copy = e.list[event.id];
            const ideas = e.inspo[event.id];
            const flipped = !!flippedIds[event.id];
            const mapsUrl = venueMapsUrl(event);
            return (
              <FadeIn key={event.id} delay={i * 0.1} className="h-full [perspective:1800px]">
                {/* Flip card: both faces share one grid cell so the card keeps the taller face's height */}
                <div
                  className={`grid h-full transition-transform duration-700 ease-out [transform-style:preserve-3d] ${
                    flipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                <article
                  inert={flipped}
                  aria-hidden={flipped}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-rr-gold/30 bg-rr-green [backface-visibility:hidden] [grid-area:1/1]"
                >
                  {/* Drawing */}
                  <div className="flex h-40 items-end justify-center px-8 pt-8">
                    {/* eslint-disable-next-line @next/next/no-img-element -- small line drawing from the deck */}
                    <img src={event.illustration} alt="" className="max-h-full w-auto max-w-full object-contain opacity-90" />
                  </div>

                  {/* Details */}
                  <div className="px-6 pb-4 pt-6 text-center">
                    <h2 className="font-sans text-lg font-semibold uppercase tracking-[0.18em] text-rr-gold">{copy?.name}</h2>
                    {copy?.description && (
                      <p className="mx-auto mt-2 max-w-sm text-balance font-serif text-[15px] italic leading-relaxed text-rr-cream/75">
                        {copy.description}
                      </p>
                    )}
                    <p className="mt-3 font-sans text-sm font-semibold text-rr-cream">{copy?.when}</p>
                    {mapsUrl ? (
                      <a
                        href={mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 font-serif text-[15px] text-rr-cream/85 underline decoration-rr-gold/50 underline-offset-4 transition-colors hover:text-rr-gold hover:decoration-rr-gold"
                      >
                        <PinIcon />
                        {copy?.venue}
                        <ExternalArrow className="h-3 w-3 text-rr-gold" />
                      </a>
                    ) : (
                      <p className="mt-1 inline-flex items-center gap-1.5 font-serif text-[15px] text-rr-cream/85">
                        <PinIcon />
                        {copy?.venue}
                      </p>
                    )}
                    {copy?.dressCode && (
                      <div className="mt-2">
                        <button
                          type="button"
                          onClick={() => toggle(event.id)}
                          aria-label={`${copy.dressCode}: ${e.dressCodeIdeas}`}
                          className="group inline-flex items-center gap-1.5 font-serif text-sm italic text-rr-cream/75 transition-colors hover:text-rr-gold"
                        >
                          <span className="underline decoration-rr-gold/50 underline-offset-4 group-hover:decoration-rr-gold">
                            {copy.dressCode}
                          </span>
                          <span aria-hidden="true" className="not-italic text-[15px] leading-none text-rr-gold">
                            ↻
                          </span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Map + actions, or coming soon */}
                  <div className="px-4 pb-4">
                    {event.venue && mapsUrl && (
                      <>
                    <div className="h-48 overflow-hidden rounded-xl ring-1 ring-rr-cream/10">
                          <VenueMap
                            lat={event.venue.lat}
                            lng={event.venue.lng}
                            zoom={event.venue.zoom}
                            label={event.venue.name}
                            unavailableText={e.mapUnavailable}
                          />
                    </div>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                          <AddToCalendar
                            event={event}
                            title={copy?.calendarTitle ?? ""}
                            label={e.addToCalendar}
                            googleLabel={e.googleCalendar}
                            icsLabel={e.appleOutlook}
                            className={`${pillButton} border border-rr-gold/50 text-rr-gold hover:border-rr-gold hover:bg-rr-gold/10`}
                          />
                    </div>
                      </>
                    )}
                  </div>
                </article>

                {/* Back: outfit ideas. Clicking anywhere on it flips back (links inside stop the click). */}
                <article
                  inert={!flipped}
                  aria-hidden={!flipped}
                  onClick={() => toggle(event.id)}
                  className="flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-rr-gold/40 bg-rr-cream p-6 text-left [backface-visibility:hidden] [grid-area:1/1] [transform:rotateY(180deg)] sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className={`${eyebrow} text-warm-gray`}>{copy?.name}</p>
                      <h3 className={`${pinyonScript.className} mt-1 text-5xl leading-tight text-rr-green`}>{ideas?.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={(ev) => {
                        ev.stopPropagation();
                        toggle(event.id);
                      }}
                      className={`${pillButton} shrink-0 border border-rr-green/30 text-rr-green hover:bg-rr-green hover:text-rr-cream`}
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
