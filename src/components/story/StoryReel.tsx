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
 * Horizontal story strip under the globe: swipeable scroll-snap cards (static until user scrolls).
 * No film/sprocket chrome — cream page with photo cards.
 */
export function StoryReel() {
  const { t, locale } = useI18n();

  return (
    <section
      id="story-reel"
      className="overflow-x-clip bg-[#F7F4F1] pb-16 pt-2 sm:pb-20 sm:pt-4"
      aria-label={locale === "it" ? "La nostra storia" : "Our story"}
    >
      <header className="mx-auto mb-3 max-w-3xl px-6 text-center sm:mb-8">
        <h1 className={`${pinyonScript.className} text-[3.5rem] leading-[1.15] text-rr-green sm:text-[4.5rem]`}>
          {t.ourStory.ourStory}
        </h1>
      </header>

      <div className="relative left-1/2 w-[106vw] -translate-x-1/2 select-none [-webkit-touch-callout:none]">
        <ol className="flex snap-x snap-proximity items-stretch gap-4 overflow-x-auto px-[11vw] py-1 [scrollbar-width:none] sm:gap-5 sm:px-[18vw] lg:px-[22vw] [&::-webkit-scrollbar]:hidden">
          {STORY_REEL.map((moment, i) => (
            <li
              key={moment.photo}
              className="flex w-[78vw] shrink-0 snap-center sm:w-[56vw] lg:w-[min(42vw,520px)]"
            >
              <article className="flex h-full w-full flex-col overflow-hidden rounded-[3px] bg-white shadow-[0_18px_40px_-24px_rgba(31,58,46,0.35)]">
                <div className="relative aspect-[4/5] shrink-0 overflow-hidden bg-rr-green/10 sm:aspect-[5/4]">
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
                <div className="flex min-h-[9.5rem] flex-1 flex-col bg-[#FBF8F3] px-4 py-4 sm:min-h-[11rem] sm:px-5 sm:py-5">
                  <p className={`${pinyonScript.className} text-[2.2rem] leading-[1.02] text-rr-green sm:text-[2.8rem]`}>
                    {moment.date[locale]}
                  </p>
                  <p className="mt-2 font-serif text-[0.95rem] leading-snug text-rr-green/85 sm:text-lg">
                    {moment.text[locale]}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
