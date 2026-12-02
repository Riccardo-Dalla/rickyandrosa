// 01Dec2026 - Used Claude Code to share the Our Story opening (title and subtext) between the map and the plain fallback
"use client";

import { FadeIn } from "@/components/AnimatedSection";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { STORY_COPY } from "@/lib/ourStoryTimeline";

export function StoryIntro() {
  const { t, locale } = useI18n();
  return (
    <header className="flex min-h-[62svh] flex-col items-center justify-center px-6 pt-20 text-center">
      <FadeIn>
        <p className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-rr-green/70">{t.ourStory.riccardoRosa}</p>
        <h1 className={`${pinyonScript.className} mt-2 text-[3.8rem] leading-[1.05] text-rr-green sm:text-[6rem]`}>{t.ourStory.ourStory}</h1>
        <p className="mx-auto mt-3 max-w-md font-serif text-lg text-rr-green/75 sm:text-xl">{STORY_COPY.intro[locale]}</p>
        <span aria-hidden="true" className="mx-auto mt-8 block h-10 w-px bg-gradient-to-b from-rr-green/50 to-transparent" />
      </FadeIn>
    </header>
  );
}
