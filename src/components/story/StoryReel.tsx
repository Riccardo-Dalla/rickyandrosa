// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height another +5%
// 17Dec2026 - Used Composer via Cursor to shrink reel date titles so Fall 2021 & peers fit
// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height another +10%
// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height +30%
// 17Dec2026 - Used Composer via Cursor to lock all reel tiles to one fixed height (match shortest/last)
// 17Dec2026 - Used Composer via Cursor to shorten story reel tiles ~10%
// 17Dec2026 - Used Composer via Cursor to keep original card proportions; cap mobile height so scroll arrow fits
// 17Dec2026 - Used Composer via Cursor to try green StoryReel bg (swap with Adventures cream)
// 17Dec2026 - Used Composer via Cursor to lead Our Story page with reel (padding + scroll cue to globe)
// 11Dec2026 - Used Composer via Cursor to flush mobile StoryReel title against film (drop cream gap)
// 11Dec2026 - Used Composer via Cursor to place Our Story title above reel + slow in-view auto-roll
// 11Dec2026 - Used Composer via Cursor to equalize reel card heights and drop card outlines
// 11Dec2026 - Used Composer via Cursor to add a homepage-style horizontal scroll-snap story reel
// 11Dec2026 - Used Composer via Cursor to double StoryReel auto-roll speed
// 11Dec2026 - Used Composer via Cursor to drop Riccardo & Rosa eyebrow; restore title bottom space for y descender
// 16Dec2026 - Used Composer via Cursor to drop film background; speed up auto-scroll
// 16Dec2026 - Used Composer via Cursor to smooth StoryReel auto-scroll (damped rAF, soft snap)
// 16Dec2026 - Used Composer via Cursor to disable StoryReel auto-roll; keep native proximity snap for user scroll
"use client";

import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { STORY_REEL } from "@/lib/ourStoryTimeline";

/**
 * Horizontal story strip (page lead): swipeable scroll-snap cards (static until user scrolls).
 * No film/sprocket chrome — green page with photo cards (swapped vs Adventures cream).
 */
export function StoryReel() {
  const { t, locale } = useI18n();

  return (
    <section
      id="story-reel"
      className="flex max-sm:min-h-[100svh] max-sm:flex-col overflow-x-clip bg-rr-green pb-8 pt-20 sm:pb-12"
      aria-label={locale === "it" ? "La nostra storia" : "Our story"}
    >
      <header className="mx-auto mb-3 max-w-3xl shrink-0 px-6 text-center sm:mb-8">
        <h1 className={`${pinyonScript.className} text-[3.5rem] leading-[1.15] text-[#F7F4F1] sm:text-[4.5rem]`}>
          {t.ourStory.ourStory}
        </h1>
      </header>

      <div className="relative left-1/2 min-h-0 w-[106vw] max-sm:flex-1 -translate-x-1/2 select-none [-webkit-touch-callout:none]">
        <ol className="flex snap-x snap-proximity items-start gap-4 overflow-x-auto px-[11vw] py-1 [scrollbar-width:none] sm:gap-5 sm:px-[18vw] lg:px-[22vw] [&::-webkit-scrollbar]:hidden">
          {STORY_REEL.map((moment, i) => (
            <li
              key={moment.photo}
              className="flex w-[78vw] shrink-0 snap-center sm:w-[56vw] lg:w-[min(42vw,520px)]"
            >
              {/* Fixed photo + caption heights so every tile matches the short last card */}
              <article className="flex w-full flex-col overflow-hidden rounded-[3px] bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.35)]">
                {/* Was 25/25.74; +5% photo height → 25/27.03 */}
                <div className="relative aspect-[25/27.03] shrink-0 overflow-hidden bg-rr-green/10">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local story photos */}
                  <img
                    src={moment.photo}
                    alt={moment.caption[locale]}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: moment.focus }}
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-2.5 top-2 font-sans text-[8px] font-semibold tracking-[0.2em] text-white/90"
                  >
                    ▸ {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex h-[12.7rem] shrink-0 flex-col overflow-hidden bg-[#FBF8F3] px-4 py-3.5 sm:h-[15rem] sm:px-5 sm:py-4">
                  <p
                    className={`${pinyonScript.className} shrink-0 text-[clamp(1.4rem,4.8vw,2.05rem)] leading-[1.15] text-rr-green`}
                  >
                    {moment.date[locale]}
                  </p>
                  <p className="mt-1.5 min-h-0 flex-1 overflow-hidden font-serif text-[0.95rem] leading-snug text-rr-green/85 sm:text-lg">
                    {moment.text[locale]}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>

      {/* Scroll down to Our adventures — same cue as the homepage hero */}
      <div className="flex shrink-0 justify-center pb-2 pt-4 sm:pb-4 sm:pt-8">
        <button
          type="button"
          onClick={() =>
            document.getElementById("our-adventures")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          aria-label={t.home.scrollDown}
          className="p-2 text-[#F7F4F1]/70 transition-colors hover:text-rr-gold"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            className="h-8 w-8 motion-safe:animate-[hero-scroll-hint_2.4s_ease-in-out_infinite]"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
