// 30Nov2026 - Used Claude Code to add the Our Story teaser (one photo, title, link to the full story)
"use client";

import Link from "next/link";
import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { HomeSection } from "@/components/sections/SectionHeader";

/** Still from the Arabian Desert hero clip. Swap for any photo of the two of you. */
const STORY_PHOTO = "https://media.rickyandrosa.com/hero-videos/posters/DubaiDesert00000360.jpg?p=20261130";

export function OurStoryTeaser() {
  const { t } = useI18n();
  const s = t.ourStory;
  return (
    <HomeSection id="our-story" tone="cream" waveFrom="green">
      <div className="grid items-center gap-8 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <FadeIn>
          <div className="overflow-hidden rounded-[3px] shadow-[0_24px_48px_-22px_rgba(0,0,0,0.65)]">
            {/* eslint-disable-next-line @next/next/no-img-element -- R2-hosted still */}
            <img src={STORY_PHOTO} alt={s.riccardoRosa} loading="lazy" className="aspect-[4/3] w-full object-cover" />
          </div>
        </FadeIn>
        <FadeIn delay={0.15}>
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-rr-green/70">{s.riccardoRosa}</p>
          <h2 className={`${pinyonScript.className} text-[3.5rem] leading-[1.05] text-rr-green sm:text-[4.5rem]`}>{s.ourStory}</h2>
          <p className="mt-3 max-w-sm font-serif text-lg italic leading-relaxed text-rr-green/80">{s.subtitle}</p>
          <Link
            href="/our-story"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-rr-green/60 px-6 py-3 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-rr-green transition-colors hover:bg-rr-green hover:text-rr-cream"
          >
            {s.cta} <span aria-hidden="true">→</span>
          </Link>
        </FadeIn>
      </div>
    </HomeSection>
  );
}
