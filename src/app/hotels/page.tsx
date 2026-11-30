// 29Nov2026 - Used Claude Code to add the Hotels page (Google listing photos fetched server-side)
import type { Metadata } from "next";
import { HOTELS, type Hotel, type HotelPhoto } from "@/lib/hotels";
import { HotelsView } from "@/components/hotels/HotelsView";

export const metadata: Metadata = {
  title: "Hotels — R&R Wedding",
};

/** Refresh photo URLs hourly: Google's photo links are short-lived and shouldn't be stored long-term. */
export const revalidate = 3600;

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

async function fetchHotelPhoto(hotel: Hotel): Promise<HotelPhoto | null> {
  if (hotel.photoUrl) return { url: hotel.photoUrl };
  if (!API_KEY) return null;
  try {
    const details = await fetch(`https://places.googleapis.com/v1/places/${hotel.placeId}`, {
      headers: { "X-Goog-Api-Key": API_KEY, "X-Goog-FieldMask": "photos" },
      next: { revalidate },
    });
    if (!details.ok) return null;
    const { photos } = (await details.json()) as {
      photos?: { name: string; authorAttributions?: { displayName?: string; uri?: string }[] }[];
    };
    const photo = photos?.[hotel.photoIndex] ?? photos?.[0];
    if (!photo) return null;

    const media = await fetch(
      `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=1400&skipHttpRedirect=true`,
      { headers: { "X-Goog-Api-Key": API_KEY }, next: { revalidate } },
    );
    if (!media.ok) return null;
    const { photoUri } = (await media.json()) as { photoUri?: string };
    if (!photoUri) return null;

    const author = photo.authorAttributions?.[0];
    return { url: photoUri, author: author?.displayName, authorUri: author?.uri };
  } catch {
    return null;
  }
}

export default async function HotelsPage() {
  const photos = await Promise.all(HOTELS.map(fetchHotelPhoto));
  const byId = Object.fromEntries(HOTELS.map((h, i) => [h.id, photos[i]]));
  return <HotelsView photos={byId} />;
}
