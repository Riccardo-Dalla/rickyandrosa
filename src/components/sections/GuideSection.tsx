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
  FOOD_PHOTOS,
  GUIDE_CATEGORIES,
  GUIDE_PLACES,
  SIGHT_PHOTOS,
  googleMapsUrl,
  type GuideCategory,
} from "@/lib/bolognaGuide";

type Filter = GuideCategory | "foods";

type Popup =
  | { kind: "place"; id: string }
  | { kind: "food"; index: number }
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

const eyebrow = "font-sans text-[10px] font-medium uppercase tracking-[0.35em]";
const mapsButton = `${eyebrow} mt-6 inline-flex items-center gap-2 rounded-full bg-rr-green px-5 py-3 font-semibold text-rr-cream transition-colors hover:bg-rr-gold hover:text-rr-green`;

export function GuideSection() {
  const { t, locale } = useI18n();
  const g = t.bolognaGuide;
  const closeLabel = locale === "it" ? "Chiudi" : "Close";

  const [filter, setFilter] = useState<Filter>(GUIDE_CATEGORIES[0]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  const [popup, setPopup] = useState<Popup>(null);
  const closePopup = useCallback(() => setPopup(null), []);

  // One category at a time ("Foods to try" keeps every pin on the map).
  const listed = filter === "foods" ? GUIDE_PLACES : GUIDE_PLACES.filter((p) => p.category === filter);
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
  const popupFood = popup?.kind === "food" ? g.foods[popup.index] : undefined;
  const popupFoodPhoto = popup?.kind === "food" ? FOOD_PHOTOS[popup.index] : undefined;
  const placeName = (id: string, fallback: string) =>
    g.places[id]?.name ?? fallback;

  const filters: { key: Filter; label: string; color?: string }[] = [
    ...GUIDE_CATEGORIES.map((c) => ({
      key: c as Filter,
      label: g.categories[c],
      color: CATEGORY_STYLE[c].pin,
    })),
    { key: "foods", label: g.foodsTitle },
  ];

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
          <div className="flex justify-between gap-[0.8vw] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:justify-start sm:gap-1.5" role="tablist">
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
                  className={`flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-[1.9vw] py-1 font-sans text-[clamp(7px,2.15vw,10px)] font-medium uppercase tracking-[0.05em] transition-colors sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.18em] ${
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
          {filter === "foods" ? (
            <div className="mt-4 flex flex-wrap gap-2">
              {g.foods.map((food, i) => (
                <button
                  key={food.name}
                  type="button"
                  onClick={() => setPopup({ kind: "food", index: i })}
                  className="rounded-full border border-divider bg-white px-3.5 py-2 font-sans text-[13px] font-medium text-rr-green transition-colors hover:border-rr-gold"
                >
                  {food.name}
                </button>
              ))}
            </div>
          ) : (
            <ul className="mt-3 grid gap-x-4 md:grid-cols-2">
              {listed.map((place) => {
                const on = selectedId === place.id;
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      onClick={() => openPlace(place.id)}
                      onMouseEnter={() => setHoverId(place.id)}
                      onMouseLeave={() => setHoverId(null)}
                      className={`flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors sm:gap-2.5 sm:px-2 [@media(max-height:820px)]:lg:py-1 ${
                        on ? "bg-rr-gold/20" : "hover:bg-rr-gold/10"
                      }`}
                    >
                      <CategoryBadge
                        category={place.category}
                        className="h-6 w-6 shrink-0"
                      />
                      <span className="min-w-0">
                        <span className="block font-sans text-[13px] font-medium leading-snug text-rr-green lg:truncate">
                          {placeName(place.id, place.name)}
                        </span>
                        {place.category === "restaurants" && (
                          <span className="mt-0.5 line-clamp-2 block font-serif text-[12px] leading-snug text-warm-gray">
                            {g.places[place.id]?.description}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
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
            <span className="font-serif text-lg leading-tight text-rr-cream">{locale === "it" ? "Hai solo un giorno?" : "Only got one day?"}</span>
            <span className={`${eyebrow} mt-1 inline-flex items-center gap-1.5 text-[9px] tracking-[0.25em] text-rr-gold`}>
              {locale === "it" ? "Ecco il nostro itinerario consigliato" : "Here’s our recommended itinerary"}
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
            <p className="mt-4 font-serif text-[15px] leading-relaxed text-charcoal/85">
              {g.places[popupPlace.id]?.description}
            </p>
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
        open={!!popupFood}
        onClose={closePopup}
        labelledBy="guide-popup-title"
        closeLabel={closeLabel}
      >
        {popupFood && (
          <>
            <p className={`${eyebrow} text-rr-gold`}>{g.foodsTitle}</p>
            <h3
              id="guide-popup-title"
              className="mt-1 pr-8 font-sans text-lg font-semibold text-rr-green"
            >
              {popupFood.name}
            </h3>
            {popupFoodPhoto && (
              <figure className="mt-4">
                {/* eslint-disable-next-line @next/next/no-img-element -- small local photo */}
                <img
                  src={popupFoodPhoto.src}
                  alt={popupFood.name}
                  className="aspect-[3/2] w-full rounded-xl object-cover"
                />
                {popupFoodPhoto.credit && (
                  <figcaption className="mt-1.5 text-right font-sans text-[9px] text-warm-gray">
                    <a href={popupFoodPhoto.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                      {popupFoodPhoto.credit} · Wikimedia Commons
                    </a>
                  </figcaption>
                )}
              </figure>
            )}
            <p className="mt-3 font-serif text-[15px] leading-relaxed text-charcoal/85">
              {popupFood.description}
            </p>
          </>
        )}
      </GuideModal>

      <GuideModal
        open={popup?.kind === "about"}
        onClose={closePopup}
        labelledBy="guide-popup-title"
        closeLabel={closeLabel}
      >
        <p className={`${eyebrow} pr-8 text-rr-gold`}>{g.subtitle}</p>
        <h3
          id="guide-popup-title"
          className={`${pinyonScript.className} mt-4 text-5xl text-rr-green`}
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
