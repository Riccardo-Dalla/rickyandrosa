// 11Dec2026 - Used Composer via Cursor to wire one-day CTA copy through i18n ("Only have one day")
// 03Dec2026 - Used Claude Code to send restaurants and gelato straight to Google Maps (no pop-up); summary only under restaurants and Vecchia Stalla
// 29Nov2026 - Used Claude Code to link one-day stops straight to Google Maps with merged notes
// 29Nov2026 - Used Claude Code to move Bologna in One Day below the map as Morning/Lunch/Afternoon/Dinner with notes shown
// 29Nov2026 - Used Claude Code to make the Bologna guide a single screen: title top left, combined filterable list, one-day card, full-height map
// 28Nov2026 - Used Claude Code to rebuild the Bologna guide: design-system styling, map beside the title, three category columns, foods to try
// 30Nov2026 - Used Claude Code to make the guide a home section; Bologna in One Day moves to its own page
// 01Dec2026 - Used Claude Code to put the list left and the map right on phones too, as on desktop, with the filters on one line across the top of the card
// 03Dec2026 - Used Claude Code to show a short summary under each restaurant in the list
// 03Dec2026 - Used Claude Code to show a photo in each sightseeing pop-up
// 02Dec2026 - Used Claude Code to drop the area line under each entry in the guide list
// 01Dec2026 - Used Claude Code to shrink the Bologna in One Day card to a small pill with the link as subtext
// 01Dec2026 - Used Claude Code to put the list back under the map on phones
// 30Nov2026 - Used Claude Code to show one category at a time (no All), and food photos in the pop-up
// 16Dec2026 - Used Composer via Cursor to remove Foods to Try tab, list, and modals
// 16Dec2026 - Used Composer via Cursor to make Guide category pills equal-width and full-row
// 17Dec2026 - Used Composer via Cursor to make Bologna guide filter pills a bit taller
// 16Dec2026 - Used Composer via Cursor to render place description links in sightseeing pop-ups
// 16Dec2026 - Used Composer via Cursor to add external-arrow and plus icons on guide list items
// 16Dec2026 - Used Composer via Cursor to bold+rose Learned / Dotta in Bologna guide copy
// 16Dec2026 - Used Composer via Cursor to restore Learned / Dotta emphasis to surrounding cream/body color
// 16Dec2026 - Used Composer via Cursor to drop Learned / Dotta bold wrap (plain guide copy)
// 16Dec2026 - Used Composer via Cursor to remove gold nickname subtitle from Guide about modal
// 17Dec2026 - Used Composer via Cursor to group restaurants under Quick eats / Full meal section headers
// 17Dec2026 - Used Composer via Cursor to tighten gap before Full meal restaurant group
"use client";

import { useCallback, useState } from "react";
import { GuideMap } from "@/components/bologna/GuideMap";
import { GuideModal } from "@/components/bologna/GuideModal";
import { CategoryBadge } from "@/components/bologna/GuideIcons";
import { useI18n } from "@/lib/i18n/context";
import Link from "next/link";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import {
  CATEGORY_STYLE,
  GUIDE_CATEGORIES,
  GUIDE_PLACES,
  RESTAURANT_GROUPS,
  SIGHT_PHOTOS,
  googleMapsUrl,
  type GuideCategory,
  type GuidePlace,
} from "@/lib/bolognaGuide";

type Popup =
  | { kind: "place"; id: string }
  | { kind: "about" }
  | null;

function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
      aria-hidden="true"
    >
      <path
        d="M7 17 17 7M8 7h9v9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Sightseeing pop-up body: optional mid-sentence link (e.g. Archiginnasio book online). */
function PlaceDescription({
  description,
  descriptionLink,
  descriptionAfter,
}: {
  description: string;
  descriptionLink?: { label: string; href: string };
  descriptionAfter?: string;
}) {
  if (!descriptionLink) return <>{description}</>;
  return (
    <>
      {description}
      <a
        href={descriptionLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className="underline decoration-rr-gold/60 underline-offset-[3px] transition-colors hover:text-rr-green hover:decoration-rr-green"
      >
        {descriptionLink.label}
      </a>
      {descriptionAfter}
    </>
  );
}

function PlaceRow({
  place,
  selected,
  name,
  description,
  onOpen,
  onHover,
}: {
  place: GuidePlace;
  selected: boolean;
  name: string;
  description?: string;
  onOpen: (id: string) => void;
  onHover: (id: string | null) => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(place.id)}
        onMouseEnter={() => onHover(place.id)}
        onMouseLeave={() => onHover(null)}
        className={`flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors sm:gap-2.5 sm:px-2 [@media(max-height:820px)]:lg:py-1 ${
          selected ? "bg-rr-gold/20" : "hover:bg-rr-gold/10"
        }`}
      >
        <CategoryBadge category={place.category} className="h-6 w-6 shrink-0" />
        <span className="min-w-0">
          <span className="flex min-w-0 items-center gap-1">
            <span className="min-w-0 font-sans text-[13px] font-medium leading-snug text-rr-green lg:truncate">
              {name}
            </span>
            {place.category === "sights" ? (
              <span aria-hidden="true" className="shrink-0 text-[12px] leading-none text-rr-gold">
                +
              </span>
            ) : (
              <ExternalArrow className="h-3 w-3 shrink-0 text-rr-gold" />
            )}
          </span>
          {description && (
            <span className="mt-0.5 line-clamp-2 block font-serif text-[12px] leading-snug text-warm-gray">
              {description}
            </span>
          )}
        </span>
      </button>
    </li>
  );
}

const eyebrow = "font-sans text-[10px] font-medium uppercase tracking-[0.35em]";
const mapsButton = `${eyebrow} mt-6 inline-flex items-center gap-2 rounded-full bg-rr-green px-5 py-3 font-semibold text-rr-cream transition-colors hover:bg-rr-gold hover:text-rr-green`;

export function GuideSection() {
  const { t, locale } = useI18n();
  const g = t.bolognaGuide;
  const closeLabel = locale === "it" ? "Chiudi" : "Close";

  const [filter, setFilter] = useState<GuideCategory>(GUIDE_CATEGORIES[0]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  const [popup, setPopup] = useState<Popup>(null);
  const closePopup = useCallback(() => setPopup(null), []);

  const listed = GUIDE_PLACES.filter((p) => p.category === filter);
  const visibleIds = listed.map((p) => p.id);

  // Restaurants and gelato go straight to Google Maps; sights open their pop-up.
  const openDetails = useCallback((id: string) => {
    const place = GUIDE_PLACES.find((p) => p.id === id);
    if (place && place.category !== "sights") {
      window.open(googleMapsUrl(place), "_blank", "noopener,noreferrer");
    } else {
      setPopup({ kind: "place", id });
    }
  }, []);

  // Row tapped: highlight, pan the map to it, open the details.
  const openPlace = useCallback((id: string) => {
    setSelectedId(id);
    setFocus((f) => ({ id, n: (f?.n ?? 0) + 1 }));
    openDetails(id);
  }, [openDetails]);

  // Pin tapped: highlight its row and open the details.
  const selectFromMap = useCallback((id: string) => {
    setSelectedId(id);
    setHoverId(null);
    openDetails(id);
  }, [openDetails]);

  const popupPlace =
    popup?.kind === "place"
      ? GUIDE_PLACES.find((p) => p.id === popup.id)
      : undefined;
  const placeName = (id: string, fallback: string) =>
    g.places[id]?.name ?? fallback;

  const filters = GUIDE_CATEGORIES.map((c) => ({
    key: c,
    label: g.categories[c],
    color: CATEGORY_STYLE[c].pin,
  }));

  return (
    <HomeSection id="bologna-guide" waveFrom="cream" flipWave>
        <SectionHeader eyebrow={g.eyebrow} title={g.bologna} className="!mb-3" />
        <p className="mb-6 font-serif text-[15px] text-rr-cream/75">
          {g.subtitle}{" "}
          <button
            type="button"
            onClick={() => setPopup({ kind: "about" })}
            className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-rr-gold underline-offset-4 hover:underline"
          >
            {locale === "it" ? "La storia →" : "Read more →"}
          </button>
        </p>

        {/* One card: on phones the filters, then the map, then the list beneath it; from desktop the list is on the left and the map on the right. One map instance. */}
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-rr-cream lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        {/* Filters: one row across the top of the card on phones; on desktop above the list only (the map runs the full height) */}
        <div className="col-span-full px-3 pt-3 sm:px-5 sm:pt-5 lg:col-span-1 lg:col-start-1 lg:row-start-1 lg:px-6 lg:pt-6">
          <div className="mx-auto flex w-full gap-[0.8vw] sm:gap-1.5" role="tablist">
            {filters.map((f) => {
              const on = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setFilter(f.key);
                    setSelectedId(null);
                  }}
                  className={`flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full border px-2 py-2 font-sans text-[clamp(7px,2.15vw,10px)] font-medium uppercase tracking-[0.05em] transition-colors sm:gap-1.5 sm:px-3 sm:py-2.5 sm:text-[10px] sm:tracking-[0.18em] ${
                    on
                      ? "border-rr-green bg-rr-green text-rr-cream"
                      : "border-divider bg-white text-warm-gray hover:border-rr-green/40 hover:text-rr-green"
                  }`}
                >
                  {f.color && (
                    <span
                      className="h-2 w-2 shrink-0 rounded-full max-sm:hidden"
                      style={{
                        backgroundColor: f.color,
                        boxShadow: "0 0 0 1px rgba(31,58,46,0.2)",
                      }}
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-3 min-h-[320px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:min-h-0">
          <GuideMap
            visibleIds={visibleIds}
            activeId={hoverId ?? selectedId}
            focus={focus}
            onSelect={selectFromMap}
            label={g.mapLabel}
            unavailableText={g.mapUnavailable}
          />
        </div>

        {/* Fixed desktop height so the map beside it doesn't jump between categories */}
        <section className="min-w-0 px-3 pb-3 pt-1 sm:px-5 sm:pb-5 lg:col-start-1 lg:row-start-2 lg:min-h-[400px] lg:px-6 lg:pb-6">
          {filter === "restaurants" ? (
            <div className="mt-3 space-y-3">
              {RESTAURANT_GROUPS.map((group) => {
                const places = group.placeIds
                  .map((id) => GUIDE_PLACES.find((p) => p.id === id))
                  .filter((p): p is GuidePlace => !!p);
                return (
                  <div key={group.key}>
                    <p className={`${eyebrow} border-b border-rr-gold/40 pb-2 text-rr-gold`}>
                      {g.restaurantGroups[group.key]}
                    </p>
                    <ul className="mt-2 grid gap-x-4 md:grid-cols-2">
                      {places.map((place) => (
                        <PlaceRow
                          key={place.id}
                          place={place}
                          selected={selectedId === place.id}
                          name={placeName(place.id, place.name)}
                          description={g.places[place.id]?.description}
                          onOpen={openPlace}
                          onHover={setHoverId}
                        />
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          ) : (
            <ul className="mt-3 grid gap-x-4 md:grid-cols-2">
              {listed.map((place) => (
                <PlaceRow
                  key={place.id}
                  place={place}
                  selected={selectedId === place.id}
                  name={placeName(place.id, place.name)}
                  description={
                    place.category === "restaurants"
                      ? g.places[place.id]?.description
                      : undefined
                  }
                  onOpen={openPlace}
                  onHover={setHoverId}
                />
              ))}
            </ul>
          )}
        </section>
        </div>

        {/* Bologna in One Day: its own page (with a way back here). A small pill: the question, with the link as its subtext. */}
        <div className="mt-6 flex justify-center">
          <Link
            href="/bologna-guide/one-day"
            className="group inline-flex flex-col items-center rounded-full border border-rr-gold/50 px-8 py-3 text-center transition-colors hover:border-rr-gold hover:bg-rr-gold/10"
          >
            <span className="font-serif text-lg leading-tight text-rr-cream">{g.oneDay.cta}</span>
            <span className={`${eyebrow} mt-1 inline-flex items-center gap-1.5 text-[9px] tracking-[0.25em] text-rr-gold`}>
              {g.oneDay.ctaHint}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>

      {/* ─── Pop-ups ─── */}
      <GuideModal
        open={!!popupPlace}
        onClose={closePopup}
        labelledBy="guide-popup-title"
        closeLabel={closeLabel}
      >
        {popupPlace && (
          <>
            <div className="flex items-center gap-3 pr-8">
              <CategoryBadge
                category={popupPlace.category}
                className="h-9 w-9"
              />
              <div>
                <p className={`${eyebrow} text-warm-gray`}>
                  {g.places[popupPlace.id]?.area}
                </p>
                <h3
                  id="guide-popup-title"
                  className="font-sans text-lg font-semibold text-rr-green"
                >
                  {placeName(popupPlace.id, popupPlace.name)}
                </h3>
              </div>
            </div>
            {SIGHT_PHOTOS[popupPlace.id] && (
              <figure className="mt-4">
                {/* eslint-disable-next-line @next/next/no-img-element -- small local photo */}
                <img
                  src={SIGHT_PHOTOS[popupPlace.id].src}
                  alt={placeName(popupPlace.id, popupPlace.name)}
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                {SIGHT_PHOTOS[popupPlace.id].credit && (
                  <figcaption className="mt-1.5 text-right font-sans text-[9px] text-warm-gray">
                    <a href={SIGHT_PHOTOS[popupPlace.id].href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {SIGHT_PHOTOS[popupPlace.id].credit} · Wikimedia Commons
                    </a>
                  </figcaption>
                )}
              </figure>
            )}
            {g.places[popupPlace.id] && (
              <p className="mt-4 font-serif text-[15px] leading-relaxed text-charcoal/85">
                <PlaceDescription
                  description={g.places[popupPlace.id].description}
                  descriptionLink={g.places[popupPlace.id].descriptionLink}
                  descriptionAfter={g.places[popupPlace.id].descriptionAfter}
                />
              </p>
            )}
            <a
              href={googleMapsUrl(popupPlace)}
              target="_blank"
              rel="noopener noreferrer"
              className={mapsButton}
            >
              {g.openInMaps}
              <ExternalArrow />
            </a>
          </>
        )}
      </GuideModal>

      <GuideModal
        open={popup?.kind === "about"}
        onClose={closePopup}
        labelledBy="guide-popup-title"
        closeLabel={closeLabel}
      >
        <h3
          id="guide-popup-title"
          className={`${pinyonScript.className} pr-8 text-5xl text-rr-green`}
        >
          {g.bologna}
        </h3>
        {/* eslint-disable-next-line @next/next/no-img-element -- small local photo */}
        <img
          src="/bologna/portici.jpg"
          alt={locale === "it" ? "I portici di Bologna" : "The porticoes of Bologna"}
          className="mt-4 aspect-[3/2] w-full rounded-xl object-cover"
        />
        <div className="mt-4 space-y-3">
          {g.history.map((para) => (
            <p
              key={para.slice(0, 24)}
              className="font-serif text-[15px] leading-relaxed text-charcoal/85"
            >
              {para}
            </p>
          ))}
        </div>
      </GuideModal>
    </HomeSection>
  );
}
