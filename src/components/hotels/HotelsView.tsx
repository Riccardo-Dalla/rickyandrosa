// 29Nov2026 - Used Claude Code to add the Hotels page layout in the R&R design system
// 29Nov2026 - Used Claude Code to condense Hotels into one screen with no title
// 30Nov2026 - Used Claude Code to make Hotels a section of the single-page home
// 01Dec2026 - Used Claude Code to add the small historic-center map top right
// 01Dec2026 - Used Claude Code to make the hotel cards a swipeable side-by-side row on phones
// 30Nov2026 - Used Claude Code to drop the map arrow and the photo credits
// 11Dec2026 - Used Composer via Cursor to render Hotel Touring note mailto as a link
// 16Dec2026 - Used Composer via Cursor to swap Touring Website for expandable Details + mailto
// 16Dec2026 - Used Composer via Cursor to open Touring Details in on-page GuideModal
// 16Dec2026 - Used Composer via Cursor to tighten hotels padding + add editorial divider after RSVP
// 16Dec2026 - Used Composer via Cursor to swap RSVP→hotels editorial divider for WaveEdge squiggle
// 16Dec2026 - Used Composer via Cursor to restore plus icon on Touring Details button
// 16Dec2026 - Used Composer via Cursor to put WaveEdge at green→cream hotels boundary
// 16Dec2026 - Used Composer via Cursor to show Touring photo in Details GuideModal
// 17Dec2026 - Used Composer via Cursor to link Touring Details phone/WhatsApp + refresh copy wiring
// 17Dec2026 - Used Composer via Cursor to pass pick-your-own map pin labels + unavailable copy
// 17Dec2026 - Used Composer via Cursor to pass centroLabel for pick-your-own map legend
// 17Dec2026 - Used Composer via Cursor to link Pick your own title to Piazza Galvani Maps
// 17Dec2026 - Used Composer via Cursor to drop ExternalArrow from Pick your own title
// 17Dec2026 - Used Composer via Cursor to widen Hotels intro body to max-w-2xl
"use client";

import { useState, type ReactNode } from "react";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { FadeIn } from "@/components/AnimatedSection";
import { GuideModal } from "@/components/bologna/GuideModal";
import { HotelsMap } from "@/components/hotels/HotelsMap";
import { PIAZZA_GALVANI_MAPS_URL } from "@/lib/bolognaGuide";
import { useI18n } from "@/lib/i18n/context";
import type { HotelNoteLink } from "@/lib/i18n/en";
import { pinyonScript } from "@/lib/fonts";
import { HOTELS, type HotelPhoto } from "@/lib/hotels";

const detailLinkClass =
  "underline decoration-rr-gold/60 underline-offset-[3px] transition-colors hover:text-rr-green hover:decoration-rr-green";

function ExternalArrow({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Renders hotel note prose, swapping `noteLink.label` for a real mailto/href anchor. */
function HotelNote({ note, noteLink }: { note: string; noteLink?: HotelNoteLink }) {
  if (!noteLink) return note;
  const i = note.indexOf(noteLink.label);
  if (i < 0) return note;
  return (
    <>
      {note.slice(0, i)}
      <a href={noteLink.href} className={detailLinkClass}>
        {noteLink.label}
      </a>
      {note.slice(i + noteLink.label.length)}
    </>
  );
}

/** Split a paragraph on the earliest matching link label (case-insensitive for email). */
function linkifyParagraph(para: string, links: HotelNoteLink[]): ReactNode[] {
  if (!links.length) return [para];

  let earliest = -1;
  let match: HotelNoteLink | undefined;
  let actual = "";

  for (const link of links) {
    const i = para.toLowerCase().indexOf(link.label.toLowerCase());
    if (i >= 0 && (earliest < 0 || i < earliest)) {
      earliest = i;
      match = link;
      actual = para.slice(i, i + link.label.length);
    }
  }

  if (!match || earliest < 0) return [para];

  const before = para.slice(0, earliest);
  const after = para.slice(earliest + match.label.length);
  const isExternal = match.href.startsWith("http");

  return [
    before,
    <a
      key={`${match.href}-${earliest}`}
      href={match.href}
      className={detailLinkClass}
      {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {actual}
    </a>,
    ...linkifyParagraph(after, links),
  ];
}

/** Booking details with email → mailto and optional phone / WhatsApp links. */
function TouringDetails({
  paragraphs,
  links,
}: {
  paragraphs: string[];
  links: HotelNoteLink[];
}) {
  return (
    <div className="mt-4 space-y-3">
      {paragraphs.map((para) => (
        <p key={para.slice(0, 32)} className="font-serif text-[15px] leading-relaxed text-charcoal/85">
          {linkifyParagraph(para, links)}
        </p>
      ))}
    </div>
  );
}

export function HotelsView({ photos }: { photos: Record<string, HotelPhoto | null> }) {
  const { t, locale } = useI18n();
  const h = t.hotels;
  const closeLabel = locale === "it" ? "Chiudi" : "Close";
  const [detailsHotelId, setDetailsHotelId] = useState<string | null>(null);

  const detailsHotel = detailsHotelId ? HOTELS.find((hotel) => hotel.id === detailsHotelId) : undefined;
  const detailsCopy = detailsHotelId ? h.list[detailsHotelId] : undefined;

  return (
    <HomeSection id="hotels" tone="cream" waveFrom="green" contentClassName="!pt-8 !pb-10 lg:!pt-10 lg:!pb-14">
        <div className="mb-8 lg:mb-10">
          <SectionHeader eyebrow={h.eyebrow} title={h.title} className="!mb-2 md:!mb-3" tone="cream" />
          <FadeIn>
            <p className="font-serif text-[13px] leading-[1.4] text-rr-green/85 sm:text-base md:max-w-2xl md:text-lg md:leading-relaxed">
              {h.intro}
            </p>
          </FadeIn>
        </div>

        {/* Phones: cards side by side in a swipeable row, each snapping to the centre (the first starts centred).
            Tablet up: four columns, the last being the 'Pick your own' map card. */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[11vw] pb-12 pt-1.5 -mb-8 [scrollbar-width:none] sm:-mx-8 sm:px-[20vw] md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 md:py-0 md:mb-0 lg:gap-6 [&::-webkit-scrollbar]:hidden">
          {HOTELS.map((hotel, i) => {
            const copy = h.list[hotel.id];
            const photo = photos[hotel.id];
            const hasDetails = !!copy?.details?.length;
            return (
              <FadeIn key={hotel.id} delay={i * 0.1} className="h-auto w-[78vw] shrink-0 snap-center sm:w-[60vw] md:h-full md:w-auto">
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.45)] md:flex-col ${
                    "ring-1 ring-rr-green/10"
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
                      </div>
                    </div>

                    {hotel.priceRange && (
                      <p className="mt-3 font-serif text-[15px] text-charcoal">
                        {h.averagePrice}: <span className="font-semibold">{hotel.priceRange}</span>
                      </p>
                    )}
                    {copy?.note && (
                      <p className="mt-1 font-serif text-sm leading-snug text-warm-gray md:leading-relaxed">
                        <HotelNote note={copy.note} noteLink={copy.noteLink} />
                      </p>
                    )}

                    <div className="mt-auto pt-3 md:pt-4">
                      {hasDetails ? (
                        <button
                          type="button"
                          onClick={() => setDetailsHotelId(hotel.id)}
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-rr-gold px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-rr-green transition-colors hover:bg-rr-green hover:text-rr-cream md:px-6 md:py-3 md:text-[11px]"
                        >
                          {h.details}
                          <span aria-hidden="true" className="text-[12px] leading-none">
                            +
                          </span>
                        </button>
                      ) : (
                        <a
                          href={hotel.bookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex w-full items-center justify-center gap-2 rounded-full bg-rr-gold px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-rr-green transition-colors hover:bg-rr-green hover:text-rr-cream md:px-6 md:py-3 md:text-[11px]"
                        >
                          {h.book}
                          <ExternalArrow />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </FadeIn>
            );
          })}

          {/* Pick your own: the recommended area, as a card of its own */}
          <FadeIn delay={HOTELS.length * 0.1} className="h-auto w-[78vw] shrink-0 snap-center sm:w-[60vw] md:h-full md:w-auto">
            <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.45)] ring-1 ring-rr-green/10">
              <div className="relative aspect-[16/10] overflow-hidden bg-rr-green/10">
                <HotelsMap
                  label={h.mapLabel}
                  centroLabel={h.centro}
                  unavailableText={h.mapUnavailable}
                  brideGroomLabel={h.pinBrideGroom}
                  shuttleLabel={h.pinShuttle}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col p-4 md:p-5">
                <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.15em] text-rr-green md:text-base">
                  <a
                    href={PIAZZA_GALVANI_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-rr-gold"
                  >
                    {h.pickTitle}
                  </a>
                </h2>
                <p className="mt-2 font-serif text-sm leading-snug text-warm-gray md:leading-relaxed">{h.pickNote}</p>
              </div>
            </article>
          </FadeIn>
        </div>

        <GuideModal
          open={!!detailsHotel && !!detailsCopy?.details?.length}
          onClose={() => setDetailsHotelId(null)}
          labelledBy="hotel-details-title"
          closeLabel={closeLabel}
        >
          {detailsHotel && detailsCopy?.details && detailsCopy.detailsEmailLabel && detailsCopy.detailsMailto && (
            <>
              <h3
                id="hotel-details-title"
                className="pr-8 font-sans text-lg font-semibold text-rr-green"
              >
                {detailsHotel.name}
              </h3>
              {(photos[detailsHotel.id]?.url || detailsHotel.photoUrl) && (
                // eslint-disable-next-line @next/next/no-img-element -- same hotel card photo (local or Google)
                <img
                  src={photos[detailsHotel.id]?.url || detailsHotel.photoUrl}
                  alt={detailsHotel.name}
                  className="mt-4 aspect-[3/2] w-full rounded-xl object-cover"
                  style={
                    detailsHotel.photoPosition
                      ? { objectPosition: detailsHotel.photoPosition }
                      : undefined
                  }
                />
              )}
              <TouringDetails
                paragraphs={detailsCopy.details}
                links={[
                  { label: detailsCopy.detailsEmailLabel, href: detailsCopy.detailsMailto },
                  ...(detailsCopy.detailsLinks ?? []),
                ]}
              />
            </>
          )}
        </GuideModal>
    </HomeSection>
  );
}
