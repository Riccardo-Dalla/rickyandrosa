// 30Nov2026 - Used Claude Code to share the hotel photo fetch between the Hotels page and the single-page home
import { HOTELS, type Hotel, type HotelPhoto } from "@/lib/hotels";

/** Refresh photo URLs hourly: Google's photo links are short-lived and shouldn't be stored long-term. */
const REVALIDATE_S = 3600;

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

async function fetchHotelPhoto(hotel: Hotel): Promise<HotelPhoto | null> {
  if (hotel.photoUrl) return { url: hotel.photoUrl };
  if (!API_KEY) return null;
  try {
    const details = await fetch(`https://places.googleapis.com/v1/places/${hotel.placeId}`, {
      headers: { "X-Goog-Api-Key": API_KEY, "X-Goog-FieldMask": "photos" },
      next: { revalidate: REVALIDATE_S },
    });
    if (!details.ok) return null;
    const { photos } = (await details.json()) as {
      photos?: { name: string; authorAttributions?: { displayName?: string; uri?: string }[] }[];
    };
    const photo = photos?.[hotel.photoIndex] ?? photos?.[0];
    if (!photo) return null;

    const media = await fetch(
      `https://places.googleapis.com/v1/${photo.name}/media?maxWidthPx=1400&skipHttpRedirect=true`,
      { headers: { "X-Goog-Api-Key": API_KEY }, next: { revalidate: REVALIDATE_S } },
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

/** Google listing photo for every hotel, keyed by hotel id (null when unavailable). */
export async function getHotelPhotos(): Promise<Record<string, HotelPhoto | null>> {
  const photos = await Promise.all(HOTELS.map(fetchHotelPhoto));
  return Object.fromEntries(HOTELS.map((h, i) => [h.id, photos[i]]));
}
