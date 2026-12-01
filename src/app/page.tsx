// 30Nov2026 - Used Claude Code to make the home a single scrolling page: hero, events, hotels, Bologna guide, our story, FAQ, RSVP reminder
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
      <HotelsView photos={hotelPhotos} />
      <GuideSection />
      <OurStoryTeaser />
      <FaqSection />
      <RsvpReminder />
      <ReturnToSection />
    </>
  );
}
