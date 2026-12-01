// 30Nov2026 - Used Claude Code to give Bologna in One Day its own page: guide-style card with the day beside its map (Back is in the top bar)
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
          {/* Top of the card: open the whole day as one walking route */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rr-gold/30 px-5 py-3.5 sm:px-7">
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
                  <ul className="mt-3 space-y-3">
                    {sec.stopIds.map((id) => {
                      const place = placeById(id);
                      const n = walking.indexOf(id);
                      return (
                        <li key={id} className="flex gap-3">
                          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rr-gold font-sans text-[11px] font-semibold text-rr-green">
                            {n >= 0 ? n + 1 : <CategoryIcon category="restaurants" color="#1F3A2E" className="h-3.5 w-3.5" />}
                          </span>
                          <div className="min-w-0">
                            <a
                              href={googleMapsUrl(place)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-rr-green underline-offset-4 hover:underline"
                            >
                              {placeName(id, place.name)}
                              <ExternalArrow className="h-3 w-3 text-rr-gold" />
                            </a>
                            <p className="mt-0.5 font-serif text-[15px] leading-relaxed text-charcoal/75">{d.stops[id]?.note}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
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
