// 01Dec2026 - Used Claude Code to add the vertical film-reel version of the Our Story page: a strip of frames runs down the page and each lights up as it reaches the middle
"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { TIMELINE, type StoryMoment } from "@/lib/ourStoryTimeline";

/** Sprocket holes along both edges of the strip (cut-outs in the page colour). */
const HOLES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='30'%3E%3Crect x='4' y='7.5' width='11' height='15' rx='2' fill='%23F7F4F1'/%3E%3C/svg%3E")`;

/** Faint film grain over the photos. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function Words({ moment, locale, side }: { moment: StoryMoment; locale: "en" | "it"; side: "left" | "right" | "inside" }) {
  const inside = side === "inside";
  return (
    <div className={inside ? "px-1 pb-1 pt-4 xl:hidden" : `hidden w-[18rem] xl:block ${side === "left" ? "text-right" : "text-left"}`}>
      <p className={`${pinyonScript.className} leading-[1.02] ${inside ? "text-[2.4rem] text-[#e9d3a8] sm:text-5xl" : "text-[3.4rem] text-rr-green"}`}>{moment.date[locale]}</p>
      <p className={`mt-2 font-serif leading-snug ${inside ? "text-[1.02rem] text-[#f3ece0]/90 sm:text-lg" : "text-xl text-rr-green/90"}`}>{moment.text[locale]}</p>
    </div>
  );
}

function Frame({ moment, i, locale }: { moment: StoryMoment; i: number; locale: "en" | "it" }) {
  const ref = useRef<HTMLLIElement>(null);
  // Lit while the frame is in the middle band of the screen.
  const lit = useInView(ref, { margin: "-42% 0px -42% 0px" });
  const side = i % 2 === 0 ? "right" : "left";
  return (
    <li ref={ref} className="relative py-3 sm:py-4">
      {/* Frame number printed on the edge, like real stock */}
      <span aria-hidden="true" className="absolute left-[34px] top-[3px] font-sans text-[8px] font-semibold tracking-[0.2em] text-[#d9983c]/80 sm:left-[38px]">
        ▸ {String(i + 1).padStart(2, "0")}
      </span>
      <div className={`transition-all duration-700 ease-out ${lit ? "opacity-100 [filter:none]" : "opacity-45 [filter:grayscale(0.5)_brightness(0.85)]"}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-[#2a2a28] ring-1 ring-black/70">
          {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
          <img
            src={moment.photo}
            alt={moment.caption[locale]}
            loading={i < 2 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className={`h-full w-full object-cover transition-transform duration-[1400ms] ease-out ${lit ? "scale-100" : "scale-[1.06]"}`}
            style={{ objectPosition: moment.focus }}
          />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(150,95,30,0.08)_0%,rgba(150,95,30,0.08)_55%,rgba(10,6,0,0.4)_100%)]" />
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: GRAIN }} />
        </div>
        <div className={`transition-opacity duration-700 ${lit ? "opacity-100" : "opacity-60"}`}>
          <Words moment={moment} locale={locale} side="inside" />
        </div>
      </div>
      {/* Wide screens: the words sit beside the strip, alternating sides */}
      <div
        className={`pointer-events-none absolute top-1/2 hidden -translate-y-1/2 transition-all duration-700 ease-out xl:block ${side === "right" ? "left-full pl-12" : "right-full pr-12"} ${lit ? "opacity-100 translate-x-0" : `opacity-25 ${side === "right" ? "-translate-x-3" : "translate-x-3"}`}`}
      >
        <Words moment={moment} locale={locale} side={side} />
      </div>
    </li>
  );
}

export function FilmReel() {
  const { locale } = useI18n();
  return (
    <div className="px-4 pb-8">
      <div className="relative mx-auto w-[min(88vw,420px)] bg-[linear-gradient(90deg,#2b2218_0%,#17130e_9%,#14110d_91%,#2b2218_100%)] px-[26px] py-5 shadow-[0_30px_60px_-30px_rgba(31,58,46,0.7)] sm:px-[30px] xl:w-[480px]">
        {/* Sprocket holes down both edges */}
        <span aria-hidden="true" className="absolute inset-y-0 left-0 w-5 bg-repeat-y" style={{ backgroundImage: HOLES }} />
        <span aria-hidden="true" className="absolute inset-y-0 right-0 w-5 bg-repeat-y" style={{ backgroundImage: HOLES }} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#F7F4F1] to-transparent" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#F7F4F1] to-transparent" />
        <ol className="relative">
          {TIMELINE.map((moment, i) => (
            <Frame key={moment.photo} moment={moment} i={i} locale={locale} />
          ))}
        </ol>
      </div>
    </div>
  );
}
