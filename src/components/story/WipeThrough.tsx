// 01Dec2026 - Used Claude Code to keep the wipe-through version of the Our Story page as its own component (switch in app/our-story/page.tsx)
"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { TIMELINE, type StoryMoment } from "@/lib/ourStoryTimeline";

const N = TIMELINE.length;

/** Faint film grain over the photos, same family as the home film strip. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 0 0 0 1'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** One photo. It wipes up over the previous one while settling from a slight zoom, then drifts as the next one covers it. */
function Layer({ i, p, moment, alt }: { i: number; p: MotionValue<number>; moment: StoryMoment; alt: string }) {
  const reveal = useTransform(p, [i - 0.6, i - 0.1], [0, 1], { clamp: true });
  const clipPath = useTransform(reveal, (t) => (i === 0 ? "inset(0% 0% 0% 0%)" : `inset(${(1 - t) * 100}% 0% 0% 0%)`));
  const scale = useTransform(p, [i - 0.6, i + 0.6, i + 1.6], i === 0 ? [1.04, 1, 1.07] : [1.2, 1, 1.07]);
  return (
    <motion.div className="absolute inset-0 overflow-hidden" style={{ clipPath, zIndex: i }}>
      <motion.img
        src={moment.photo}
        alt={alt}
        decoding="async"
        draggable={false}
        className="h-full w-full object-cover"
        style={{ objectPosition: moment.focus, scale }}
      />
    </motion.div>
  );
}

/** The date and the words for one moment: they rise in as its photo lands and lift away as the next arrives. */
function Copy({ i, p, moment, locale }: { i: number; p: MotionValue<number>; moment: StoryMoment; locale: "en" | "it" }) {
  const opacity = useTransform(p, [i - 0.4, i - 0.1, i + 0.3, i + 0.55], [i === 0 ? 1 : 0, 1, 1, 0]);
  const y = useTransform(p, [i - 0.4, i - 0.1, i + 0.3, i + 0.55], [i === 0 ? 0 : 36, 0, 0, -36]);
  return (
    <motion.div className="absolute inset-0 flex flex-col justify-start lg:justify-center" style={{ opacity, y }} aria-hidden="true">
      <p className={`${pinyonScript.className} text-[2.9rem] leading-[1.02] text-rr-green sm:text-6xl lg:text-[5.2rem]`}>{moment.date[locale]}</p>
      <p className="mt-3 max-w-[34rem] font-serif text-[1.05rem] leading-snug text-rr-green/90 sm:text-xl lg:mt-6 lg:text-[1.7rem] lg:leading-[1.3]">{moment.text[locale]}</p>
    </motion.div>
  );
}

export function WipeThrough() {
  const { locale } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const p = useTransform(scrollYProgress, (v) => v * (N - 1));
  const barWidth = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  const [current, setCurrent] = useState(0);
  useMotionValueEvent(p, "change", (v) => setCurrent(Math.min(N - 1, Math.max(0, Math.round(v)))));
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
      <div ref={track} style={{ height: `${N * 100}svh` }} className="relative">
        <div className="sticky top-0 h-svh overflow-hidden">
          <div className="grid h-full grid-rows-[58%_42%] lg:grid-cols-[42fr_58fr] lg:grid-rows-1">
            {/* Photos */}
            <div className="relative overflow-hidden bg-rr-green lg:order-last">
              {TIMELINE.map((moment, i) => (
                <Layer key={moment.photo} i={i} p={p} moment={moment} alt={moment.caption[locale]} />
              ))}
              {/* Film finish over every photo: warmth, vignette, grain */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[40] bg-[radial-gradient(ellipse_at_center,rgba(150,95,30,0.07)_0%,rgba(150,95,30,0.07)_55%,rgba(10,6,0,0.38)_100%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[41] opacity-[0.08]" style={{ backgroundImage: GRAIN }} />
            </div>

            {/* Words */}
            <div className="relative flex min-h-0 flex-col px-6 pb-6 pt-4 sm:px-10 lg:px-14 lg:pb-12 lg:pt-28">
              <div className="flex items-center gap-4">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-rr-gold tabular-nums">
                  {pad(current + 1)} <span className="text-rr-green/35">/ {pad(N)}</span>
                </p>
                <div className="relative h-px flex-1 bg-rr-green/15">
                  <motion.div className="absolute inset-y-0 left-0 bg-rr-gold" style={{ width: barWidth }} />
                </div>
              </div>
              <div className="relative mt-4 min-h-0 flex-1 lg:mt-8">
                {TIMELINE.map((moment, i) => (
                  <Copy key={moment.photo} i={i} p={p} moment={moment} locale={locale} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
  );
}
