// 30Nov2026 - Used Claude Code to give Bologna in One Day its own page: guide-style card with the day beside its map (Back is in the top bar)
// 16Dec2026 - Used Composer via Cursor to add stop note links, train icon on San Luca, dinner options
// 16Dec2026 - Used Composer via Cursor to give San Luca train glyph a green circular badge
// 16Dec2026 - Used Composer via Cursor to show dinner as side-by-side alternatives with or/oppure
// 16Dec2026 - Used Composer via Cursor to shorten dinner or/oppure hairlines (in-section, not full-bleed)
// 16Dec2026 - Used Composer via Cursor to keep San Luca gold #8 beside green train badge (not under/replacing it)
// 16Dec2026 - Used Composer via Cursor to hide Walk it in Google Maps CTA on one-day map
// 16Dec2026 - Used Composer via Cursor to put San Luca train badge beside title (gold #8 alone in marker rail)
// 16Dec2026 - Used Composer via Cursor to inset dinner OR hairline so it no longer meets the section divider
"use client";

import { CategoryIcon } from "@/components/bologna/GuideIcons";
import { ItineraryMap } from "@/components/bologna/ItineraryMap";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { googleMapsUrl, ITINERARY_SECTIONS, itineraryGoogleMapsUrl, itineraryStops, placeById } from "@/lib/bolognaGuide";

const eyebrow = "font-sans text-[10px] font-medium uppercase tracking-[0.35em]";

function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function TrainGlyph({ className = "h-4 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" className={className} fill="none" aria-hidden="true">
      <rect x="2" y="6" width="22" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M24 9h4l2 4v4h-6V9Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="8" cy="18.5" r="2" fill="currentColor" />
      <circle cx="18" cy="18.5" r="2" fill="currentColor" />
      <path d="M6 11h4M13 11h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function StopNote({
  note,
  noteLink,
  noteAfter,
}: {
  note: string;
  noteLink?: { label: string; href: string };
  noteAfter?: string;
}) {
  if (!noteLink) {
    return <p className="mt-0.5 font-serif text-[15px] leading-relaxed text-charcoal/75">{note}</p>;
  }
  return (
    <p className="mt-0.5 font-serif text-[15px] leading-relaxed text-charcoal/75">
      {note}
      <a
        href={noteLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-rr-gold/60 underline-offset-[3px] transition-colors hover:text-rr-green hover:decoration-rr-green"
      >
        {noteLink.label}
      </a>
      {noteAfter}
    </p>
  );
}

function DinnerPlace({
  id,
  name,
  note,
}: {
  id: string;
  name: string;
  note?: { note: string; noteLink?: { label: string; href: string }; noteAfter?: string };
}) {
  const place = placeById(id);
  return (
    <div className="flex min-w-0 gap-3">
      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rr-gold">
        <CategoryIcon category="restaurants" color="#1F3A2E" className="h-3.5 w-3.5" />
      </span>
      <div className="min-w-0">
        <a
          href={googleMapsUrl(place)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-rr-green underline-offset-4 hover:underline"
        >
          {name}
          <ExternalArrow className="h-3 w-3 text-rr-gold" />
        </a>
        {note && <StopNote note={note.note} noteLink={note.noteLink} noteAfter={note.noteAfter} />}
      </div>
    </div>
  );
}

export default function OneDayInBologna() {
  const { t, locale } = useI18n();
  const g = t.bolognaGuide;
  const d = g.oneDay;
  const walking = itineraryStops().map((p) => p.id);
  const placeName = (id: string, fallback: string) => g.places[id]?.name ?? fallback;

  return (
    <div className="min-h-[100dvh] bg-rr-green">
      <div className="mx-auto max-w-[1600px] px-5 pb-16 pt-24 sm:px-8 lg:px-10 lg:pt-28">
        <header className="mb-6 lg:mb-8">
          <p className={`${eyebrow} mb-3 text-rr-blush lg:mb-4`}>
            {g.eyebrow} {g.bologna}
          </p>
          <h1 className={`${pinyonScript.className} text-[3.5rem] leading-[1.05] text-rr-gold sm:text-[4.5rem]`}>{d.title}</h1>
          <p className="mt-2 max-w-2xl font-serif text-lg text-rr-cream/80">{d.intro}</p>
        </header>

        {/* Same card as the guide: the day on the left, its map on the right (map on top on phones) */}
        <div className="overflow-hidden rounded-2xl bg-rr-cream">
          {/* Top of the card: open the whole day as one walking route — hidden for now; remove `hidden` to restore */}
          <div className="hidden flex flex-wrap items-center justify-between gap-3 border-b border-rr-gold/30 px-5 py-3.5 sm:px-7">
            <p className={`${eyebrow} text-rr-green/70 max-sm:hidden`}>{locale === "it" ? "Il percorso a piedi" : "The walking route"}</p>
            <a
              href={itineraryGoogleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${eyebrow} inline-flex items-center justify-center gap-2 rounded-full bg-rr-green px-4 py-2.5 font-semibold tracking-[0.25em] text-rr-cream transition-colors hover:bg-rr-gold hover:text-rr-green max-sm:w-full`}
            >
              {d.walk}
              <ExternalArrow />
            </a>
          </div>
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          {/* Desktop: the map stays beside the list while it scrolls */}
          <div className="h-[40vh] min-h-[280px] lg:sticky lg:top-[72px] lg:order-last lg:h-[calc(100dvh-72px)] lg:self-start">
            <ItineraryMap label={d.title} unavailableText={g.mapUnavailable} />
          </div>

          <div className="p-5 sm:p-7">
            <ol className="space-y-6">
              {ITINERARY_SECTIONS.map((sec) => (
                <li key={sec.key}>
                  <p className={`${eyebrow} border-b border-rr-gold/40 pb-2 text-rr-gold`}>{d.sections[sec.key]}</p>
                  {sec.key === "dinner" ? (
                    <div
                      className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-start sm:gap-4"
                      role="group"
                      aria-label={d.sections.dinner}
                    >
                      {sec.stopIds.map((id, i) => {
                        const place = placeById(id);
                        return (
                          <div key={id} className="contents">
                            {i > 0 && (
                              <div className="flex items-center justify-center gap-3 sm:flex-col sm:justify-center sm:gap-2 sm:self-stretch sm:pt-5 sm:pb-3">
                                <span className="h-px w-10 shrink-0 bg-rr-gold/35 sm:h-auto sm:min-h-0 sm:w-px sm:flex-1" aria-hidden="true" />
                                <span className={`${eyebrow} shrink-0 text-[9px] tracking-[0.25em] text-rr-green/55`}>
                                  {d.dinnerOr}
                                </span>
                                <span className="h-px w-10 shrink-0 bg-rr-gold/35 sm:h-auto sm:min-h-0 sm:w-px sm:flex-1" aria-hidden="true" />
                              </div>
                            )}
                            <DinnerPlace id={id} name={placeName(id, place.name)} note={d.stops[id]} />
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <ul className="mt-3 space-y-3">
                      {sec.stopIds.map((id) => {
                        const place = placeById(id);
                        const n = walking.indexOf(id);
                        const stop = d.stops[id];
                        const stepNumber = n >= 0 ? n + 1 : null;
                        const showTrain = id === "san-luca";
                        return (
                          <li key={id} className="flex gap-3">
                            <span
                              className="relative z-10 mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rr-gold font-sans text-[11px] font-semibold leading-none text-rr-green"
                              aria-hidden={stepNumber == null}
                            >
                              {stepNumber != null ? (
                                stepNumber
                              ) : (
                                <CategoryIcon category="restaurants" color="#1F3A2E" className="h-3.5 w-3.5" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <a
                                href={googleMapsUrl(place)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-rr-green underline-offset-4 hover:underline"
                              >
                                {placeName(id, place.name)}
                                {showTrain && (
                                  <span
                                    className="flex h-6 w-6 items-center justify-center rounded-full bg-rr-green"
                                    title="San Luca Express"
                                    aria-label="San Luca Express"
                                  >
                                    <TrainGlyph className="h-3 w-3.5 text-rr-gold" />
                                  </span>
                                )}
                                <ExternalArrow className="h-3 w-3 text-rr-gold" />
                              </a>
                              {stop && (
                                <StopNote note={stop.note} noteLink={stop.noteLink} noteAfter={stop.noteAfter} />
                              )}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
        </div>

      </div>
    </div>
  );
}
