// 29Nov2026 - Used Claude Code to link one-day stops straight to Google Maps with merged notes
// 29Nov2026 - Used Claude Code to move Bologna in One Day below the map as Morning/Lunch/Afternoon/Dinner with notes shown
// 29Nov2026 - Used Claude Code to make the Bologna guide a single screen: title top left, combined filterable list, one-day card, full-height map
// 28Nov2026 - Used Claude Code to rebuild the Bologna guide: design-system styling, map beside the title, three category columns, foods to try
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { GuideMap } from "@/components/bologna/GuideMap";
import { GuideModal } from "@/components/bologna/GuideModal";
import { CategoryBadge, CategoryIcon } from "@/components/bologna/GuideIcons";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import {
  CATEGORY_STYLE,
  GUIDE_CATEGORIES,
  GUIDE_PLACES,
  googleMapsUrl,
  ITINERARY_SECTIONS,
  itineraryGoogleMapsUrl,
  itineraryStops,
  placeById,
  type GuideCategory,
} from "@/lib/bolognaGuide";

type Filter = "all" | GuideCategory | "foods";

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

export default function BolognaGuide() {
  const { t, locale } = useI18n();
  const g = t.bolognaGuide;
  const d = g.oneDay;
  const closeLabel = locale === "it" ? "Chiudi" : "Close";

  const [filter, setFilter] = useState<Filter>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  const [popup, setPopup] = useState<Popup>(null);
  const closePopup = useCallback(() => setPopup(null), []);

  // Keep the list panel (and so the map beside it) at the fully open "All" height when filtering:
  // measure it while "All" is showing, apply that as a min-height for the other filters.
  const listRef = useRef<HTMLElement>(null);
  const [allListHeight, setAllListHeight] = useState<number | null>(null);
  useEffect(() => {
    const el = listRef.current;
    if (!el || filter !== "all") return;
    const ro = new ResizeObserver(() => setAllListHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [filter]);

  const listed =
    filter === "all" || filter === "foods"
      ? GUIDE_PLACES
      : GUIDE_PLACES.filter((p) => p.category === filter);
  const visibleIds = listed.map((p) => p.id);

  // Row tapped: highlight, pan the map to it, open the details.
  const openPlace = useCallback((id: string) => {
    setSelectedId(id);
    setFocus((f) => ({ id, n: (f?.n ?? 0) + 1 }));
    setPopup({ kind: "place", id });
  }, []);

  // Pin tapped: highlight its row and open the details.
  const selectFromMap = useCallback((id: string) => {
    setSelectedId(id);
    setHoverId(null);
    setPopup({ kind: "place", id });
  }, []);

  const stops = itineraryStops();
  const walkNumber = (id: string) => {
    const i = stops.findIndex((p) => p.id === id);
    return i >= 0 ? i + 1 : null;
  };
  const popupPlace =
    popup?.kind === "place"
      ? GUIDE_PLACES.find((p) => p.id === popup.id)
      : undefined;
  const popupFood = popup?.kind === "food" ? g.foods[popup.index] : undefined;
  const placeName = (id: string, fallback: string) =>
    g.places[id]?.name ?? fallback;

  const filters: { key: Filter; label: string; color?: string }[] = [
    { key: "all", label: g.filterAll },
    ...GUIDE_CATEGORIES.map((c) => ({
      key: c as Filter,
      label: g.categories[c],
      color: CATEGORY_STYLE[c].pin,
    })),
    { key: "foods", label: g.foodsTitle },
  ];

  return (
    <div className="bg-rr-green">
      <div className="mx-auto max-w-[1600px] px-5 pb-6 pt-20 sm:px-8 lg:px-10 lg:pb-8 lg:pt-[88px]">
        <header className="mb-5">
          <p className={`${eyebrow} text-rr-blush`}>{g.eyebrow}</p>
          <h1
            className={`${pinyonScript.className} text-[4rem] leading-[1.05] text-rr-gold sm:text-[5rem] [@media(max-height:820px)]:lg:text-[3.25rem]`}
          >
            {g.bologna}
          </h1>
          <p className="mt-3 font-serif text-[15px] text-rr-cream/75">
            {g.subtitle}{" "}
            <button
              type="button"
              onClick={() => setPopup({ kind: "about" })}
              className="whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.3em] text-rr-gold underline-offset-4 hover:underline"
            >
              {locale === "it" ? "La storia →" : "Read more →"}
            </button>
          </p>
        </header>

        {/* One card: list on the left, map on the right (map on top on phones). One map instance. */}
        <div className="grid overflow-hidden rounded-2xl bg-rr-cream lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="h-[36vh] min-h-[260px] lg:order-last lg:h-auto lg:min-h-0">
          <GuideMap
            visibleIds={visibleIds}
            activeId={hoverId ?? selectedId}
            focus={focus}
            onSelect={selectFromMap}
            label={g.mapLabel}
            unavailableText={g.mapUnavailable}
          />
        </div>

        <section
          ref={listRef}
          style={
            filter !== "all" && allListHeight
              ? { minHeight: allListHeight }
              : undefined
          }
          className="p-4 sm:p-5 lg:p-6"
        >
          <div className="flex flex-wrap gap-1.5" role="tablist">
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
                  className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    on
                      ? "border-rr-green bg-rr-green text-rr-cream"
                      : "border-divider bg-white text-warm-gray hover:border-rr-green/40 hover:text-rr-green"
                  }`}
                >
                  {f.color && (
                    <span
                      className="h-2 w-2 rounded-full"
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
            <ul className="mt-3 grid gap-x-4 sm:grid-cols-2">
              {listed.map((place) => {
                const on = selectedId === place.id;
                return (
                  <li key={place.id}>
                    <button
                      type="button"
                      onClick={() => openPlace(place.id)}
                      onMouseEnter={() => setHoverId(place.id)}
                      onMouseLeave={() => setHoverId(null)}
                      className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors [@media(max-height:820px)]:lg:py-1 ${
                        on ? "bg-rr-gold/20" : "hover:bg-rr-gold/10"
                      }`}
                    >
                      <CategoryBadge
                        category={place.category}
                        className="h-6 w-6"
                      />
                      <span className="min-w-0">
                        <span className="block truncate font-sans text-[13px] font-medium text-rr-green">
                          {placeName(place.id, place.name)}
                        </span>
                        <span className="block truncate font-sans text-[9px] font-light uppercase tracking-[0.18em] text-warm-gray">
                          {g.places[place.id]?.area}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        </div>
      </div>

      {/* ─── Bologna in One Day: sections with notes visible ─── */}
      <section className="px-5 pb-12 pt-6 sm:px-8 lg:px-10 lg:pb-14 lg:pt-10">
        <div className="mx-auto max-w-[1600px] rounded-2xl border border-rr-gold/40 p-5 sm:p-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2
                className={`${pinyonScript.className} text-5xl leading-none text-rr-gold`}
              >
                {d.title}
              </h2>
              <p className="mt-3 font-serif text-base text-rr-cream/80">
                {d.intro}
              </p>
            </div>
            <a
              href={itineraryGoogleMapsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`${eyebrow} inline-flex items-center gap-2 rounded-full bg-rr-gold px-5 py-3 font-semibold tracking-[0.25em] text-rr-green transition-colors hover:bg-rr-cream`}
            >
              {d.walk}
              <ExternalArrow />
            </a>
          </div>

          <div className="mt-7 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {ITINERARY_SECTIONS.map((sec) => (
              <div key={sec.key}>
                <p
                  className={`${eyebrow} border-b border-rr-cream/15 pb-2 text-rr-blush`}
                >
                  {d.sections[sec.key]}
                </p>
                <ol className="mt-3 space-y-3">
                  {sec.stopIds.map((id) => {
                    const place = placeById(id);
                    const n = walkNumber(id);
                    return (
                      <li key={id} className="flex gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rr-gold font-sans text-[11px] font-semibold text-rr-green">
                          {n ?? (
                            <CategoryIcon
                              category="restaurants"
                              color="#1F3A2E"
                              className="h-3.5 w-3.5"
                            />
                          )}
                        </span>
                        <div className="min-w-0">
                          <a
                            href={googleMapsUrl(place)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-rr-cream underline-offset-4 hover:text-rr-gold hover:underline"
                          >
                            {placeName(id, place.name)}
                            <ExternalArrow className="h-3 w-3 text-rr-gold" />
                          </a>
                          <p className="mt-0.5 font-serif text-sm leading-relaxed text-rr-cream/65">
                            {d.stops[id]?.note}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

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
        <div className="mt-3 space-y-3">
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
    </div>
  );
}
