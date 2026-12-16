// 30Nov2026 - Used Claude Code to make the home a single scrolling page: hero, events, hotels, Bologna guide, our story, FAQ, RSVP reminder
// 16Dec2026 - Used Composer via Cursor to place RSVP CTA right after event details
// 16Dec2026 - Used Composer via Cursor to tighten RSVP/hotels spacing + divider
// 16Dec2026 - Used Composer via Cursor to keep RSVP on events green; wave at hotels
// 16Dec2026 - Used Composer via Cursor to restore closing cream RSVP CTA after FAQ
import { HomeHero } from "@/components/home/HomeHero";
import { EventsSection } from "@/components/sections/EventsSection";
import { HotelsView } from "@/components/hotels/HotelsView";
import { GuideSection } from "@/components/sections/GuideSection";
import { OurStoryTeaser } from "@/components/sections/OurStoryTeaser";
import { FaqSection } from "@/components/sections/FaqSection";
import { RsvpReminder } from "@/components/sections/RsvpReminder";
import { getHotelPhotos } from "@/lib/hotelPhotos";
import { ReturnToSection } from "@/components/home/ReturnToSection";

/** Hotel photo links from Google are short-lived: rebuild the page hourly. */
export const revalidate = 3600;

export default async function Home() {
  const hotelPhotos = await getHotelPhotos();
  return (
    <>
      <HomeHero />
      <EventsSection />
      <RsvpReminder compactBottom tone="green" wave={false} id="rsvp-after-events" />
      <HotelsView photos={hotelPhotos} />
      <GuideSection />
      <OurStoryTeaser />
      <FaqSection />
      <RsvpReminder tone="cream" showScript />
      <ReturnToSection />
    </>
  );
}
