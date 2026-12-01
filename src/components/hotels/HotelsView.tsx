// 29Nov2026 - Used Claude Code to add the Hotels page layout in the R&R design system
// 29Nov2026 - Used Claude Code to condense Hotels into one screen with no title
// 30Nov2026 - Used Claude Code to make Hotels a section of the single-page home
// 01Dec2026 - Used Claude Code to add the small historic-center map top right
// 01Dec2026 - Used Claude Code to make the hotel cards a swipeable side-by-side row on phones
// 30Nov2026 - Used Claude Code to drop the map arrow and the photo credits
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { HotelsMap } from "@/components/hotels/HotelsMap";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HOTELS, type HotelPhoto } from "@/lib/hotels";

function ExternalArrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HotelsView({ photos }: { photos: Record<string, HotelPhoto | null> }) {
  const { t } = useI18n();
  const h = t.hotels;

  // The map is a square as tall as the whole text block beside it (label, title and subtext), so its top and
  // bottom line up with the text. The text column gets narrower as the map grows, so find the smallest square
  // the text fits beside. Falls back to the closest fit on very narrow screens.
  const gridRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const [mapSize, setMapSize] = useState(140);
  const intro = h.intro;
  useLayoutEffect(() => {
    const grid = gridRef.current;
    const left = leftRef.current;
    if (!grid || !left) return;
    const solve = () => {
      const width = grid.clientWidth;
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      const min = 96;
      const max = Math.max(min, Math.min(300, width - gap - 130));
      let best = min;
      let bestDiff = Infinity;
      for (let size = min; size <= max; size += 2) {
        grid.style.gridTemplateColumns = `minmax(0,1fr) ${size}px`;
        const diff = left.offsetHeight - size;
        if (diff <= 0) {
          best = size;
          bestDiff = 0;
          break;
        }
        if (diff < bestDiff) {
          best = size;
          bestDiff = diff;
        }
      }
      grid.style.gridTemplateColumns = `minmax(0,1fr) ${best}px`;
      setMapSize(best);
    };
    solve();
    const ro = new ResizeObserver(solve);
    ro.observe(grid);
    void document.fonts?.ready.then(solve);
      return () => ro.disconnect();
  }, [intro]);

  return (
    <HomeSection id="hotels" tone="cream" waveFrom="green">
        {/* Text on the left, a square map top right as tall as the text (label, title and subtext) */}
        <div
          ref={gridRef}
          className="mb-8 grid items-start gap-x-4 md:gap-x-10 lg:mb-10"
          style={{ gridTemplateColumns: `minmax(0,1fr) ${mapSize}px` }}
        >
          <div ref={leftRef}>
            <SectionHeader eyebrow={h.eyebrow} title={h.title} className="!mb-2 md:!mb-3" tone="cream" />
            <FadeIn>
              <p className="font-serif text-[13px] leading-[1.4] text-rr-green/85 sm:text-base md:max-w-md md:text-lg md:leading-relaxed">
                {h.intro}
              </p>
            </FadeIn>
          </div>
          <FadeIn className="justify-self-end">
            <HotelsMap
              label={h.mapLabel}
              centroLabel={h.centro}
              size={mapSize}
              className="rounded-xl ring-1 ring-rr-green/15 shadow-[0_18px_40px_-24px_rgba(31,58,46,0.45)]"
            />
          </FadeIn>
        </div>

        {/* Phones: cards side by side in a swipeable row, each snapping to the centre (the first starts centred).
            Vertical padding keeps the featured card's gold ring from being clipped. Tablet up: three columns. */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] py-1.5 [scrollbar-width:none] sm:-mx-8 sm:px-[20vw] md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:py-0 lg:gap-10 [&::-webkit-scrollbar]:hidden">
          {HOTELS.map((hotel, i) => {
            const copy = h.list[hotel.id];
            const photo = photos[hotel.id];
            return (
              <FadeIn key={hotel.id} delay={i * 0.1} className="h-auto w-[78vw] shrink-0 snap-center sm:w-[60vw] md:h-full md:w-auto">
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.45)] md:flex-col ${
                    hotel.featured ? "ring-2 ring-rr-gold" : "ring-1 ring-rr-green/10"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-rr-green/10">
                    {photo ? (
                      // eslint-disable-next-line @next/next/no-img-element -- Google-hosted listing photo, short-lived URL
                      <img
                        src={photo.url}
                        alt={hotel.name}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                        style={hotel.photoPosition ? { objectPosition: hotel.photoPosition } : undefined}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <span className={`${pinyonScript.className} text-4xl text-rr-green/30 md:text-5xl`}>{hotel.name}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-4 md:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-rr-green md:text-base">
                          {hotel.name}
                        </h2>
                        <p className="mt-1 font-sans text-[9px] font-light uppercase tracking-[0.22em] text-warm-gray">
                          {copy?.area}
                        </p>
                      </div>
                    </div>

                    {hotel.priceRange && (
                      <p className="mt-3 font-serif text-[15px] text-charcoal">
                        {h.averagePrice}: <span className="font-semibold">{hotel.priceRange}</span>
                      </p>
                    )}
                    {copy?.note && (
                      <p className="mt-1 font-serif text-sm leading-snug text-warm-gray md:leading-relaxed">{copy.note}</p>
                    )}

                    
                    <div className="mt-auto pt-3 md:pt-4">
                      <a
                        href={hotel.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] transition-colors md:px-6 md:py-3 md:text-[11px] ${
                          hotel.featured
                            ? "bg-rr-green text-rr-cream hover:bg-rr-gold hover:text-rr-green"
                            : "bg-rr-gold text-rr-green hover:bg-rr-green hover:text-rr-cream"
                        }`}
                      >
                        {h.book}
                        <ExternalArrow />
                      </a>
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
