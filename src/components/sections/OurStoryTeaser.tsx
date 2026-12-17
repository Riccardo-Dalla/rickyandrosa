// 01Dec2026 - Used Claude Code to rebuild the Our Story section: title on top, then an auto-scrolling film strip of photos that links to the story page
// 17Dec2026 - Used Composer via Cursor to match Read our story CTA type to Only have one day
// 17Dec2026 - Used Composer via Cursor to drop Rosa & Riccardo eyebrow above Our Story heading
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import { FILM_PHOTOS } from "@/lib/ourStoryTimeline";

/** Sprocket holes along a film edge: rounded cut-outs in the section colour. */
const HOLES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='20'%3E%3Crect x='8' y='5' width='15' height='10.5' rx='1.6' fill='%23F7F4F1'/%3E%3C/svg%3E")`;

/** Fine film grain: greyscale noise, blended over the photos and shifted a few times a second. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function Holes() {
  // Pitch is 1/16 of a frame, so the pattern lines up exactly when the reel loops.
  return (
    <div
      aria-hidden="true"
      className="my-1 bg-repeat-x"
      style={{ backgroundImage: HOLES, backgroundSize: "var(--p) 100%", height: "calc(var(--p) * 2 / 3)" }}
    />
  );
}

export function OurStoryTeaser() {
  const { t } = useI18n();
  const s = t.ourStory;

  // The reel is the whole photo list repeated enough times to fill the screen, then doubled so it can slide
  // exactly half its length and loop without a jump. Its speed is a fixed number of pixels per second, so
  // adding photos never changes how fast it rolls.
  const [reelSetup, setReelSetup] = useState({ repeat: 1, seconds: 12 });
  const [held, setHeld] = useState(false);
  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth;
      const frame = w >= 1024 ? 480 : w >= 640 ? 375 : 195;
      const pitch = frame + 10;
      const speed = w >= 640 ? 320 : 275; // px per second
      const unit = FILM_PHOTOS.length * pitch;
      const repeat = Math.max(1, Math.ceil((w * 1.15) / unit));
      setReelSetup((prev) => {
        const seconds = Math.round(((repeat * unit) / speed) * 10) / 10;
        return prev.repeat === repeat && prev.seconds === seconds ? prev : { repeat, seconds };
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const half = Array.from({ length: reelSetup.repeat }, () => FILM_PHOTOS).flat();
  const reel = [...half, ...half];

  // Hold a finger on the strip to stop it (a held press doesn't open the page when released).
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wasHeld = useRef(false);
  const startHold = () => {
    wasHeld.current = false;
    holdTimer.current = setTimeout(() => {
      wasHeld.current = true;
      setHeld(true);
    }, 180);
  };
  const endHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setHeld(false);
  };

  return (
    <HomeSection id="our-story" tone="cream" waveFrom="green" className="overflow-x-clip">
      <style>{`@keyframes film-scroll{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}@keyframes film-grain{0%{transform:translate3d(0,0,0)}20%{transform:translate3d(-40px,25px,0)}40%{transform:translate3d(30px,-50px,0)}60%{transform:translate3d(-60px,-20px,0)}80%{transform:translate3d(45px,40px,0)}100%{transform:translate3d(0,0,0)}}@keyframes film-sway{from{transform:rotate(-2deg) translateY(-8px)}to{transform:rotate(-0.3deg) translateY(8px)}}`}</style>
      <SectionHeader title={s.ourStory} tone="cream" className="text-center" />

      <FadeIn>
        {/* The whole film is the link; hovering pauses it */}
        <Link
          href="/our-story"
          aria-label={s.cta}
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerCancel={endHold}
          onPointerLeave={endHold}
          onClick={(e) => {
            if (wasHeld.current) {
              e.preventDefault();
              wasHeld.current = false;
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
          className="group relative select-none [-webkit-touch-callout:none] [touch-action:pan-y] left-1/2 block w-[106vw] -translate-x-1/2 outline-offset-4 focus-visible:outline-2 focus-visible:outline-rr-gold"
        >
          <div className="will-change-transform motion-safe:animate-[film-sway_9s_ease-in-out_infinite_alternate] -rotate-1 bg-[linear-gradient(180deg,#2b2218_0%,#17130e_14%,#14110d_86%,#2b2218_100%)] py-1 shadow-[0_24px_48px_-22px_rgba(31,58,46,0.6),inset_0_1px_0_rgba(255,255,255,0.14),inset_0_-1px_0_rgba(255,255,255,0.07)]">
            <div className="relative overflow-hidden">
              {/* Holes and frames travel together, like a real reel */}
              <div>
              <div className="flex w-max flex-col pr-2.5 [--p:12.8125px] sm:[--p:24.0625px] lg:[--p:30.625px] motion-safe:animate-[film-scroll_12s_linear_infinite] motion-safe:group-hover:[animation-play-state:paused]" style={{ animationDuration: `${reelSetup.seconds}s`, animationPlayState: held ? "paused" : undefined }}>
                <Holes />
                <div className="flex gap-2.5 py-1">
                  {reel.map((src, i) => (
                    <div key={i} className="relative shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/70">
                      {/* eslint-disable-next-line @next/next/no-img-element -- local sample photos */}
                      <img
                        src={src}
                        alt=""
                        loading="eager"
                        decoding="async"
                        draggable={false}
                        className="h-[130px] w-[195px] object-cover sm:h-[250px] sm:w-[375px] lg:h-[320px] lg:w-[480px]"
                      />
                      {/* Soft vignette and a touch of warmth per frame */}
                      <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(150,95,30,0.1)_0%,rgba(150,95,30,0.1)_55%,rgba(10,6,0,0.42)_100%)] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]" />
                    </div>
                  ))}
                </div>
                <Holes />
              </div>
              </div>

              {/* Film look, fixed over the moving reel: grain and the ends fading to dark */}
              <div aria-hidden="true" className="pointer-events-none absolute -inset-20 opacity-[0.07]" style={{ backgroundImage: GRAIN }} />
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[28%] bg-[linear-gradient(to_right,#14110d_0%,rgba(20,17,13,0.85)_18%,rgba(20,17,13,0.5)_45%,rgba(20,17,13,0.18)_75%,transparent_100%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-[28%] bg-[linear-gradient(to_left,#14110d_0%,rgba(20,17,13,0.85)_18%,rgba(20,17,13,0.5)_45%,rgba(20,17,13,0.18)_75%,transparent_100%)]" />
            </div>
          </div>

          <span className="mt-10 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-rr-green/40 px-7 py-3 font-serif text-lg leading-tight text-rr-green transition-colors duration-300 group-hover:border-rr-green group-hover:bg-rr-green group-hover:text-rr-cream">
              {s.cta}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </span>
        </Link>
      </FadeIn>
    </HomeSection>
  );
}
