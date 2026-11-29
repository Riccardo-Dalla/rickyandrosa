// 28Nov2026 - Used Claude Code to rebuild the Bologna guide: design-system styling, map beside the title, three category columns, foods to try
"use client";

import { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FadeIn } from "@/components/AnimatedSection";
import { GuideMap } from "@/components/bologna/GuideMap";
import { CategoryBadge } from "@/components/bologna/GuideIcons";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { GUIDE_CATEGORIES, GUIDE_PLACES, googleMapsUrl, type GuidePlace } from "@/lib/bolognaGuide";

const ALL_IDS = GUIDE_PLACES.map((p) => p.id);

function ExternalArrow({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BolognaGuide() {
  const { t } = useI18n();
  const g = t.bolognaGuide;
  // selectedId: last place picked (pin or card), stays highlighted. hoverId: card under the mouse, previewed on the map.
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [foodsOpen, setFoodsOpen] = useState(false);
  const [focus, setFocus] = useState<{ id: string; n: number } | null>(null);
  const mapPanelRef = useRef<HTMLDivElement>(null);

  // Place picked in a column: highlight it, pan the map, and bring the map back into view if scrolled away.
  const focusPlace = useCallback((id: string) => {
    setSelectedId(id);
    setFocus((f) => ({ id, n: (f?.n ?? 0) + 1 }));
    const panel = mapPanelRef.current;
    if (panel) {
      const { top, bottom } = panel.getBoundingClientRect();
      if (bottom < 120 || top > window.innerHeight) panel.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  // Pin tapped on the map: highlight the place and bring its card into view.
  const selectFromMap = useCallback((id: string) => {
    setSelectedId(id);
    setHoverId(null);
    document.getElementById(`place-${id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  return (
    <div className="bg-rr-cream">
      {/* ─── Hero: title left, map right ─── */}
      <section className="relative overflow-hidden bg-rr-green px-6 pb-14 pt-32 sm:pt-36 lg:px-16 lg:pb-20">
        <div className="pointer-events-none absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-rr-gold/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-stretch lg:gap-16">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.4em] text-rr-blush"
            >
              {g.eyebrow}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.9 }}
              className={`${pinyonScript.className} mt-2 text-[5.5rem] leading-[1.05] text-rr-gold sm:text-[7.5rem] xl:text-[9rem]`}
            >
              {g.bologna}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-6 max-w-md font-serif text-lg leading-relaxed text-rr-cream/80 sm:text-xl"
            >
              {g.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-8 max-w-xl space-y-4 border-l border-rr-gold/40 pl-6"
            >
              {g.history.map((para) => (
                <p key={para.slice(0, 24)} className="font-serif text-[15px] leading-relaxed text-rr-cream/65 sm:text-base">
                  {para}
                </p>
              ))}
            </motion.div>
          </div>

          <motion.div
            ref={mapPanelRef}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="h-[55vh] min-h-[340px] overflow-hidden rounded-3xl ring-1 ring-rr-cream/15 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] lg:h-auto lg:min-h-[560px]"
          >
            <GuideMap
              visibleIds={ALL_IDS}
              activeId={hoverId ?? selectedId}
              focus={focus}
              onSelect={selectFromMap}
              label={g.mapLabel}
              unavailableText={g.mapUnavailable}
            />
          </motion.div>
        </div>
      </section>

      {/* ─── Three columns: restaurants (+ foods), gelato, sightseeing ─── */}
      <section className="px-6 pb-24 pt-16 lg:px-16 lg:pt-20">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-3 lg:gap-10 xl:gap-14">
          {GUIDE_CATEGORIES.map((category) => (
            <div key={category} aria-labelledby={`guide-${category}`}>
              <FadeIn>
                <div className="flex items-center gap-4">
                  <CategoryBadge category={category} className="h-11 w-11" />
                  <h2
                    id={`guide-${category}`}
                    className="font-sans text-xl font-semibold uppercase tracking-[0.18em] text-rr-green sm:text-2xl"
                  >
                    {g.categories[category]}
                  </h2>
                </div>
                <p className="mt-4 font-serif text-base leading-relaxed text-warm-gray">
                  {g.categoryIntros[category]}
                </p>
              </FadeIn>

              <ul className="mt-8 space-y-4">
                {GUIDE_PLACES.filter((p) => p.category === category).map((place) => (
                  <PlaceCard
                    key={place.id}
                    place={place}
                    active={selectedId === place.id}
                    name={g.places[place.id]?.name ?? place.name}
                    area={g.places[place.id]?.area ?? ""}
                    description={g.places[place.id]?.description ?? ""}
                    mapsLabel={g.openInMaps}
                    onHover={setHoverId}
                    onFocusPlace={focusPlace}
                  />
                ))}
              </ul>

              {category === "restaurants" && (
                <aside className="mt-8 rounded-3xl bg-rr-green text-rr-cream">
                  <button
                    type="button"
                    aria-expanded={foodsOpen}
                    aria-controls="foods-to-try"
                    onClick={() => setFoodsOpen((o) => !o)}
                    className="flex w-full items-center justify-between gap-4 p-7 text-left"
                  >
                    <span>
                      <span className="block font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-rr-gold">
                        {g.foodsTitle}
                      </span>
                      <span className="mt-3 block font-serif text-sm leading-relaxed text-rr-cream/70">
                        {g.foodsIntro}
                      </span>
                    </span>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-rr-gold transition-transform duration-300 ${foodsOpen ? "rotate-180" : ""}`}
                    >
                      <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <AnimatePresence initial={false}>
                    {foodsOpen && (
                      <motion.div
                        id="foods-to-try"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <ol className="space-y-5 px-7 pb-7">
                          {g.foods.map((food, i) => (
                            <li key={food.name} className="flex gap-4">
                              <span className="pt-0.5 font-sans text-[11px] font-medium tracking-[0.2em] text-rr-blush">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <div>
                                <p className="font-sans text-sm font-semibold tracking-wide text-rr-cream">{food.name}</p>
                                <p className="mt-1 font-serif text-sm leading-relaxed text-rr-cream/65">
                                  {food.description}
                                </p>
                              </div>
                            </li>
                          ))}
                        </ol>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </aside>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

function PlaceCard({
  place,
  active,
  name,
  area,
  description,
  mapsLabel,
  onHover,
  onFocusPlace,
}: {
  place: GuidePlace;
  active: boolean;
  name: string;
  area: string;
  description: string;
  mapsLabel: string;
  onHover: (id: string | null) => void;
  onFocusPlace: (id: string) => void;
}) {
  return (
    <li
      id={`place-${place.id}`}
      onMouseEnter={() => onHover(place.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onFocusPlace(place.id)}
      className={`group relative flex cursor-pointer scroll-mt-28 gap-5 rounded-2xl border bg-white p-5 transition-all duration-300 sm:p-6 ${
        active
          ? "border-rr-gold bg-[#fbf6ef] shadow-[0_12px_40px_-20px_rgba(31,58,46,0.5)] ring-2 ring-rr-gold/70"
          : "border-divider hover:border-rr-gold/60"
      }`}
    >
      <CategoryBadge category={place.category} className="mt-0.5 h-10 w-10" />
      <a
        href={googleMapsUrl(place)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(e) => e.stopPropagation()}
        aria-label={`${mapsLabel}: ${name}`}
        title={mapsLabel}
        className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-divider text-rr-gold transition-colors hover:border-rr-green hover:bg-rr-green hover:text-rr-cream"
      >
        <ExternalArrow className="h-4 w-4" />
      </a>
      <div className="min-w-0 flex-1 pr-10">
        <div>
          <h3>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFocusPlace(place.id);
              }}
              className="text-left font-sans text-[17px] font-semibold tracking-wide text-rr-green outline-none transition-colors group-hover:text-rr-green focus-visible:underline"
            >
              {name}
            </button>
          </h3>
          <p className="mt-1 font-sans text-[10px] font-light uppercase tracking-[0.25em] text-warm-gray">{area}</p>
        </div>
        <p className="mt-2 font-serif text-[15px] leading-relaxed text-charcoal/80">{description}</p>
      </div>
    </li>
  );
}
