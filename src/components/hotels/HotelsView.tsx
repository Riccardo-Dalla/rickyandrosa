// 29Nov2026 - Used Claude Code to add the Hotels page layout in the R&R design system
// 29Nov2026 - Used Claude Code to condense Hotels into one screen with no title
"use client";

import { motion } from "framer-motion";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HOTELS, hotelMapsUrl, type HotelPhoto } from "@/lib/hotels";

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
    <div className="min-h-[100dvh] bg-rr-green">
      {/* ─── Intro (top left, no title) ─── */}
      <section className="px-5 pt-20 sm:px-8 lg:px-10 lg:pt-[88px]">
        <div className="mx-auto max-w-[1400px]">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-rr-blush"
          >
            {h.eyebrow}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-2 max-w-2xl font-serif text-lg leading-relaxed text-rr-cream/85"
          >
            {h.intro}
          </motion.p>
        </div>
      </section>

      {/* ─── Hotel cards ─── */}
      <section className="px-5 pb-8 pt-6 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-5 md:grid-cols-3">
          {HOTELS.map((hotel, i) => {
            const copy = h.list[hotel.id];
            const photo = photos[hotel.id];
            return (
              <FadeIn key={hotel.id} delay={i * 0.1} className="h-full">
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-2xl bg-rr-cream ${
                    hotel.featured ? "ring-2 ring-rr-gold" : "ring-1 ring-rr-cream/10"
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
                        <span className={`${pinyonScript.className} text-5xl text-rr-green/30`}>{hotel.name}</span>
                      </div>
                    )}
                    {photo?.author && (
                      <a
                        href={photo.authorUri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute bottom-2 right-3 font-sans text-[10px] text-white/85 drop-shadow"
                      >
                        {h.photoBy} {photo.author} · Google
                      </a>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="font-sans text-base font-semibold uppercase tracking-[0.15em] text-rr-green">
                          {hotel.name}
                        </h2>
                        <p className="mt-1 font-sans text-[9px] font-light uppercase tracking-[0.22em] text-warm-gray">
                          {copy?.area}
                        </p>
                      </div>
                      <a
                        href={hotelMapsUrl(hotel)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${h.openInMaps}: ${hotel.name}`}
                        title={h.openInMaps}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-divider text-rr-gold transition-colors hover:border-rr-green hover:bg-rr-green hover:text-rr-cream"
                      >
                        <ExternalArrow className="h-4 w-4" />
                      </a>
                    </div>

                    {hotel.priceRange && (
                      <p className="mt-3 font-serif text-[15px] text-charcoal">
                        {h.averagePrice}: <span className="font-semibold">{hotel.priceRange}</span>
                      </p>
                    )}
                    {copy?.note && (
                      <p className="mt-1 font-serif text-sm leading-relaxed text-warm-gray">{copy.note}</p>
                    )}

                    <div className="mt-auto pt-4">
                      <a
                        href={hotel.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.25em] transition-colors ${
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
      </section>
    </div>
  );
}
