// 17Dec2026 - Used Composer via Cursor to drop legacy FilmReel/WipeThrough variants; page is globe + StoryReel only
// 11Dec2026 - Used Composer via Cursor to lay out globe on top and horizontal story reel below
// 01Dec2026 - Used Claude Code to give the Our Story page two layouts to compare: the vertical film reel and the wipe-through
"use client";

import { RsvpReminder } from "@/components/sections/RsvpReminder";
import { StoryGlobe } from "@/components/story/StoryGlobe";
import { StoryReel } from "@/components/story/StoryReel";
import { useI18n } from "@/lib/i18n/context";
import { STORY_REEL } from "@/lib/ourStoryTimeline";

export default function OurStory() {
  const { locale } = useI18n();

  return (
    <div className="bg-[#F7F4F1]">
      <StoryGlobe />
      <StoryReel />

      {/* For screen readers: the six story beats in order */}
      <ol className="sr-only">
        {STORY_REEL.map((moment) => (
          <li key={moment.photo}>
            {moment.date[locale]}: {moment.text[locale]}
          </li>
        ))}
      </ol>

      <RsvpReminder wave={false} title={locale === "it" ? "Ci vediamo a Bologna!" : "See you in Bologna!"} />
    </div>
  );
}
