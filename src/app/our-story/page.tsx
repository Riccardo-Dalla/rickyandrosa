// 01Dec2026 - Used Claude Code to give the Our Story page two layouts to compare: the vertical film reel and the wipe-through
"use client";

import { RsvpReminder } from "@/components/sections/RsvpReminder";
import { FilmReel } from "@/components/story/FilmReel";
import { StoryGlobe } from "@/components/story/StoryGlobe";
import { StoryIntro } from "@/components/story/StoryIntro";
import { WipeThrough } from "@/components/story/WipeThrough";
import { useI18n } from "@/lib/i18n/context";
import { TIMELINE } from "@/lib/ourStoryTimeline";

/** Which layout the page uses: "globe" (a turning globe flies to each place), "reel" (frames down a film strip) or "wipe" (pinned screen, photos wipe over each other). */
const VARIANT: "globe" | "reel" | "wipe" = "globe";

export default function OurStory() {
  const { locale } = useI18n();

  return (
    <div className="bg-[#F7F4F1]">
      {VARIANT === "globe" ? (
        <StoryGlobe />
      ) : (
        <>
          <StoryIntro />
          {VARIANT === "reel" ? <FilmReel /> : <WipeThrough />}
        </>
      )}

      {/* For screen readers and anyone without scroll effects: the whole story in order */}
      <ol className="sr-only">
        {TIMELINE.map((moment) => (
          <li key={moment.photo}>
            {moment.date[locale]}: {moment.text[locale]}
          </li>
        ))}
      </ol>

      {/* Same closing reminder as the home page; with the globe, the curved gold edge rises over the globe itself */}
      {VARIANT !== "globe" && <div aria-hidden="true" className="h-16 bg-rr-green" />}
      <RsvpReminder wave={VARIANT !== "globe"} title={locale === "it" ? "Ci vediamo a Bologna!" : "See you in Bologna!"} />
    </div>
  );
}
