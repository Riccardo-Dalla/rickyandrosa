// 17Dec2026 - Used Composer via Cursor to grow Adventures block min-height ~10% for extra spacing
// 17Dec2026 - Used Composer via Cursor to add cream→green wave before See you in Bologna + flip RSVP button
// 17Dec2026 - Used Composer via Cursor to wrap Adventures+RSVP so globe centers between intro and Bologna
// 17Dec2026 - Used Composer via Cursor to tighten story RSVP top pad so globe centers vs See you in Bologna
// 17Dec2026 - Used Composer via Cursor to set story page shell green to match swapped StoryReel
// 17Dec2026 - Used Composer via Cursor to put Our Story (reel) before Our Adventures (globe)
// 17Dec2026 - Used Composer via Cursor to drop legacy FilmReel/WipeThrough variants; page is globe + StoryReel only
// 11Dec2026 - Used Composer via Cursor to lay out globe on top and horizontal story reel below
// 01Dec2026 - Used Claude Code to give the Our Story page two layouts to compare: the vertical film reel and the wipe-through
// 17Dec2026 - Used Composer via Cursor to flip Our Adventures (globe) above Our Story (reel)
// 17Dec2026 - Used Composer via Cursor to shrink Adventures min-height around globe
"use client";

import { RsvpReminder } from "@/components/sections/RsvpReminder";
import { StoryGlobe } from "@/components/story/StoryGlobe";
import { StoryReel } from "@/components/story/StoryReel";
import { useI18n } from "@/lib/i18n/context";
import { STORY_REEL } from "@/lib/ourStoryTimeline";

export default function OurStory() {
  const { locale } = useI18n();

  return (
    <div className="bg-rr-green">
      {/* Intro → globe — tighter than full viewport */}
      <div className="flex min-h-[calc(100svh-4rem)] flex-col bg-rr-green">
        <StoryGlobe />
      </div>

      <StoryReel />

      <RsvpReminder
        wave
        tone="green"
        title={locale === "it" ? "Ci vediamo a Bologna!" : "See you in Bologna!"}
        contentClassName="!pt-4 !pb-12 lg:!pt-6 lg:!pb-16"
      />

      {/* For screen readers: the six story beats in order */}
      <ol className="sr-only">
        {STORY_REEL.map((moment) => (
          <li key={moment.photo}>
            {moment.date[locale]}: {moment.text[locale]}
          </li>
        ))}
      </ol>
    </div>
  );
}
