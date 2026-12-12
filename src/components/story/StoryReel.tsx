// 11Dec2026 - Used Composer via Cursor to flush mobile StoryReel title against film (drop cream gap)
// 11Dec2026 - Used Composer via Cursor to place Our Story title above reel + slow in-view auto-roll
// 11Dec2026 - Used Composer via Cursor to equalize reel card heights and drop card outlines
// 11Dec2026 - Used Composer via Cursor to add a homepage-style horizontal scroll-snap story reel
// 11Dec2026 - Used Composer via Cursor to double StoryReel auto-roll speed
// 11Dec2026 - Used Composer via Cursor to drop Riccardo & Rosa eyebrow; restore title bottom space for y descender
"use client";

import { useEffect, useRef } from "react";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { STORY_REEL } from "@/lib/ourStoryTimeline";

/** Slow continuous roll while the strip is on screen (~px/s). */
const AUTO_PX_PER_SEC = 56;
/** After the user lets go, wait before auto-roll resumes. */
const RESUME_MS = 1400;

/** Sprocket holes along a film edge: rounded cut-outs in the section colour. */
const HOLES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='20'%3E%3Crect x='8' y='5' width='15' height='10.5' rx='1.6' fill='%23F7F4F1'/%3E%3C/svg%3E")`;

/** Fine film grain over the photos. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function Holes() {
  return (
    <div
      aria-hidden="true"
      className="my-1 shrink-0 bg-repeat-x"
      style={{ backgroundImage: HOLES, backgroundSize: "var(--p) 100%", height: "calc(var(--p) * 2 / 3)" }}
    />
  );
}

/**
 * Horizontal story reel under the globe: same film look as the home teaser,
 * swipeable scroll-snap cards for the six beats, slow auto-roll when in view.
 */
export function StoryReel() {
  const { t, locale } = useI18n();
  const sectionEl = useRef<HTMLElement>(null);
  const stripEl = useRef<HTMLOListElement>(null);
  const inView = useRef(false);
  const interacting = useRef(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const section = sectionEl.current;
    const strip = stripEl.current;
    if (!section || !strip) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry.isIntersecting && entry.intersectionRatio > 0.2;
      },
      { threshold: [0, 0.2, 0.5] },
    );
    io.observe(section);

    const pauseForUser = () => {
      interacting.current = true;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      // Snap while the user is in control
      strip.style.scrollSnapType = "x mandatory";
    };

    const scheduleResume = () => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        interacting.current = false;
        // Continuous roll: drop snap so it does not fight the scrollLeft increments
        strip.style.scrollSnapType = "none";
      }, RESUME_MS);
    };

    const onPointerDown = () => pauseForUser();
    const onPointerUp = () => scheduleResume();
    const onWheel = () => {
      pauseForUser();
      scheduleResume();
    };

    strip.addEventListener("pointerdown", onPointerDown);
    strip.addEventListener("pointerup", onPointerUp);
    strip.addEventListener("pointercancel", onPointerUp);
    strip.addEventListener("pointerleave", onPointerUp);
    strip.addEventListener("wheel", onWheel, { passive: true });
    strip.addEventListener("touchstart", onPointerDown, { passive: true });
    strip.addEventListener("touchend", onPointerUp);

    // Start without snap so the first auto-roll is smooth
    strip.style.scrollSnapType = "none";

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (inView.current && !interacting.current) {
        const max = strip.scrollWidth - strip.clientWidth;
        if (max > 1) {
          let next = strip.scrollLeft + AUTO_PX_PER_SEC * dt;
          if (next >= max - 0.5) next = 0;
          strip.scrollLeft = next;
        }
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      strip.removeEventListener("pointerdown", onPointerDown);
      strip.removeEventListener("pointerup", onPointerUp);
      strip.removeEventListener("pointercancel", onPointerUp);
      strip.removeEventListener("pointerleave", onPointerUp);
      strip.removeEventListener("wheel", onWheel);
      strip.removeEventListener("touchstart", onPointerDown);
      strip.removeEventListener("touchend", onPointerUp);
      strip.style.scrollSnapType = "";
    };
  }, []);

  return (
    <section
      ref={sectionEl}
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
        <div className="-rotate-1 bg-[linear-gradient(180deg,#2b2218_0%,#17130e_14%,#14110d_86%,#2b2218_100%)] py-1 shadow-[0_24px_48px_-22px_rgba(31,58,46,0.6),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(255,255,255,0.07)]">
          <div className="relative overflow-hidden">
            <div className="[--p:12.8125px] sm:[--p:24.0625px] lg:[--p:30.625px]">
              <Holes />
              <ol
                ref={stripEl}
                className="flex items-stretch gap-2.5 overflow-x-auto px-[11vw] py-1 [scrollbar-width:none] sm:px-[18vw] lg:px-[22vw] [&::-webkit-scrollbar]:hidden"
              >
                {STORY_REEL.map((moment, i) => (
                  <li
                    key={moment.photo}
                    className="flex w-[78vw] shrink-0 snap-center sm:w-[56vw] lg:w-[min(42vw,520px)]"
                  >
                    <article className="flex h-full w-full flex-col overflow-hidden rounded-[3px]">
                      <div className="relative aspect-[4/5] shrink-0 overflow-hidden bg-[#2a2a28] sm:aspect-[5/4]">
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
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(150,95,30,0.1)_0%,rgba(150,95,30,0.1)_55%,rgba(10,6,0,0.42)_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]"
                        />
                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: GRAIN }} />
                        <span
                          aria-hidden="true"
                          className="absolute left-2.5 top-2 font-sans text-[8px] font-semibold tracking-[0.2em] text-[#d9983c]/90"
                        >
                          ▸ {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="flex min-h-[9.5rem] flex-1 flex-col bg-[#17130e] px-4 py-4 sm:min-h-[11rem] sm:px-5 sm:py-5">
                        <p className={`${pinyonScript.className} text-[2.2rem] leading-[1.02] text-[#e9d3a8] sm:text-[2.8rem]`}>
                          {moment.date[locale]}
                        </p>
                        <p className="mt-2 font-serif text-[0.95rem] leading-snug text-[#f3ece0]/90 sm:text-lg">
                          {moment.text[locale]}
                        </p>
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
              <Holes />
            </div>

            <div aria-hidden="true" className="pointer-events-none absolute -inset-20 opacity-[0.07]" style={{ backgroundImage: GRAIN }} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-[18%] bg-[linear-gradient(to_right,#14110d_0%,rgba(20,17,13,0.75)_35%,transparent_100%)] sm:w-[22%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-[18%] bg-[linear-gradient(to_left,#14110d_0%,rgba(20,17,13,0.75)_35%,transparent_100%)] sm:w-[22%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
