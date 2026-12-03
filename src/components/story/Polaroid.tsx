// 03Dec2026 - Used Claude Code to hide the handwritten caption on the polaroids for now (SHOW_CAPTION)
// 01Dec2026 - Used Claude Code to add the realistic polaroid (square photo, thick border, paper grain, tape, handwritten caption) for the story map
"use client";

import { parisienne } from "@/lib/fonts";
import type { StoryMoment } from "@/lib/ourStoryTimeline";

/** Handwritten caption on the border of each print */
const SHOW_CAPTION = false;

/** Fine paper fibre, printed very faintly over the white of the print. */
const PAPER = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .35 0 0 0 0 .3 0 0 0 0 .2 0 0 0 .2 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)'/%3E%3C/svg%3E")`;

/** An instant print: square picture, thick bottom border for the handwriting, paper texture, a piece of tape. Width comes from className. */
export function Polaroid({ moment, locale, className = "" }: { moment: Pick<StoryMoment, "photo" | "focus" | "caption">; locale: "en" | "it"; className?: string }) {
  const caption = moment.caption[locale];
  return (
    <div
      className={`relative rounded-[3px] px-[5.5%] pb-[4%] pt-[5.5%] ${className}`}
      style={{
        backgroundImage: `${PAPER}, linear-gradient(150deg, #fffefb 0%, #f8f5ec 55%, #efe9db 100%)`,
        boxShadow:
          "inset 0 0 0 1px rgba(255,255,255,0.7), inset 0 -2px 3px rgba(120,100,60,0.12), 0 1px 1px rgba(0,0,0,0.14), 0 5px 10px -3px rgba(0,0,0,0.3), 0 22px 34px -14px rgba(0,0,0,0.6)",
      }}
    >
      {/* Torn strip of masking tape */}
      <span
        aria-hidden="true"
        className="absolute -top-[10px] left-1/2 z-10 h-[22px] w-[34%] -translate-x-1/2 -rotate-2"
        style={{
          background: "linear-gradient(180deg, rgba(236,218,172,0.88), rgba(224,201,148,0.8))",
          clipPath: "polygon(0 8%, 3% 0, 6% 10%, 9% 0, 12% 8%, 100% 0, 97% 25%, 100% 50%, 97% 75%, 100% 100%, 12% 92%, 9% 100%, 6% 90%, 3% 100%, 0 92%, 3% 50%)",
          filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.2))",
        }}
      />
      {/* The picture sits slightly recessed, with a faint gloss, like the real thing */}
      <div className="relative aspect-square overflow-hidden bg-[#2a2a28]">
        {/* eslint-disable-next-line @next/next/no-img-element -- local photo */}
        <img
          src={moment.photo.replace("/story/", "/story/sm/")}
          alt={caption}
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover [filter:saturate(0.94)_contrast(1.04)_sepia(0.07)]"
          style={{ objectPosition: moment.focus }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 38%), radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(0,0,0,0.2) 100%)",
            boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.18), inset 0 2px 7px rgba(0,0,0,0.3)",
          }}
        />
      </div>
      {/* Written on the border with a marker (switched off for now: set SHOW_CAPTION to true to bring the handwriting back) */}
      {SHOW_CAPTION ? (
        <p className={`${parisienne.className} -rotate-1 pt-[6%] text-center text-[13px] leading-tight text-[#2f3a46]/90 sm:text-[17px] lg:text-[24px]`}>
          {caption}
        </p>
      ) : (
        <div className="pt-[14%]" />
      )}
      <div className="pb-[8%]" />
    </div>
  );
}
