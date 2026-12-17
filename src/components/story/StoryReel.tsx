// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height another +5%
// 17Dec2026 - Used Composer via Cursor to shrink reel date titles so Fall 2021 & peers fit
// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height another +10%
// 17Dec2026 - Used Composer via Cursor to grow fixed reel tile height +30%
// 17Dec2026 - Used Composer via Cursor to lock all reel tiles to one fixed height (match shortest/last)
// 17Dec2026 - Used Composer via Cursor to shorten story reel tiles ~10%
// 17Dec2026 - Used Composer via Cursor to keep original card proportions; cap mobile height so scroll arrow fits
// 17Dec2026 - Used Composer via Cursor to try green StoryReel bg (swap with Adventures cream)
// 17Dec2026 - Used Composer via Cursor to lead Our Story page with reel (padding + scroll cue to globe)
// 17Dec2026 - Used Composer via Cursor to put cream story reel under green Adventures globe
// 17Dec2026 - Used Composer via Cursor to force StoryReel flex-col so wave doesn’t crush cards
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
 * Horizontal story strip under Adventures: swipeable scroll-snap cards.
 * Cream page with photo cards; green wave from Adventures above.
 */
export function StoryReel() {
  const { t, locale } = useI18n();

  return (
    <section
      id="story-reel"
      className="flex max-sm:min-h-[100svh] flex-col overflow-x-clip bg-[#F7F4F1] pb-8 sm:pb-12"
      aria-label={locale === "it" ? "La nostra storia" : "Our story"}
    >
      {/* Green wave from Our Adventures above */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="relative z-[5] -mt-px block h-16 w-full shrink-0 sm:h-24 lg:h-32"
      >
        <path d="M0,0 H1440 V8 C1180,150 820,-30 420,72 C250,112 110,104 0,92 Z" fill="#1F3A2E" />
        <path
          d="M1440,8 C1180,150 820,-30 420,72 C250,112 110,104 0,92"
          fill="none"
          stroke="#C5A47E"
          strokeWidth={1.5}
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <header className="mx-auto mb-3 max-w-3xl shrink-0 px-6 text-center sm:mb-8">
        <h1 className={`${pinyonScript.className} text-[3.5rem] leading-[1.15] text-rr-green sm:text-[4.5rem]`}>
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

    </section>
  );
}
