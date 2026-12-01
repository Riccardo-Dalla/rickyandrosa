// 29Nov2026 - Used Claude Code to add the Hotels page layout in the R&R design system
// 29Nov2026 - Used Claude Code to condense Hotels into one screen with no title
// 30Nov2026 - Used Claude Code to make Hotels a section of the single-page home
// 30Nov2026 - Used Claude Code to make the hotel tiles compact rows on phones (square photo left, details right) and drop the map arrow
"use client";

import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { FadeIn } from "@/components/AnimatedSection";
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

  return (
    <HomeSection id="hotels" tone="cream" waveFrom="green">
        <SectionHeader eyebrow={h.eyebrow} title={h.title} className="!mb-4" tone="cream" />
        <FadeIn>
          <p className="mb-8 max-w-2xl font-serif text-lg leading-relaxed text-rr-green/85 lg:mb-10">{h.intro}</p>
        </FadeIn>

        <div className="grid gap-3 md:grid-cols-3 md:gap-5 lg:gap-10">
          {HOTELS.map((hotel, i) => {
            const copy = h.list[hotel.id];
            const photo = photos[hotel.id];
            // Photo credits hidden at the couple's request (Google's terms ask for them on listing photos).
            const showCredit = false;
            return (
              <FadeIn key={hotel.id} delay={i * 0.1} className="h-full">
                <article
                  className={`flex h-full flex-row overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.45)] md:flex-col ${
                    hotel.featured ? "ring-2 ring-rr-gold" : "ring-1 ring-rr-green/10"
                  }`}
                >
                  <div className="relative aspect-square w-28 shrink-0 self-start overflow-hidden bg-rr-green/10 sm:w-36 md:aspect-[16/10] md:w-auto md:self-auto">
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
                        <span className={`${pinyonScript.className} text-2xl text-rr-green/30 md:text-5xl`}>{hotel.name}</span>
                      </div>
                    )}
                    {showCredit && (
                      <a
                        href={photo.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-2 right-3 hidden font-sans text-[10px] text-white/85 drop-shadow md:block"
                      >
                        {h.photoBy} {photo.author} · Google
                      </a>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col p-3.5 md:p-5">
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
                      <p className="mt-1 line-clamp-3 font-serif text-[13px] leading-snug text-warm-gray md:line-clamp-none md:text-sm md:leading-relaxed">{copy.note}</p>
                    )}

                    {/* Phones: the photo credit sits under the text (too small to read on the square photo) */}
                    {showCredit && (
                      <a
                        href={photo.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 truncate font-sans text-[9px] text-warm-gray md:hidden"
                      >
                        {h.photoBy} {photo.author} · Google
                      </a>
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
