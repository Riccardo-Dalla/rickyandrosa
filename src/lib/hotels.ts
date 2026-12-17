// 29Nov2026 - Used Claude Code to add the hotels list with Google place IDs and photo picks (Brun uses our own photo)
// 11Dec2026 - Used Composer via Cursor to point Hotel Cavour at a local night-entrance photo
// 11Dec2026 - Used Composer via Cursor to swap Hotel Cavour photo to lobby/reception and cache-bust
// 16Dec2026 - Used Composer via Cursor to add Touring booking mailto template
// 17Dec2026 - Used Composer via Cursor to fix mailto body newlines for iOS Gmail (%0D%0A)

/**
 * Build a mailto: URL with properly encoded subject/body.
 * Uses CRLF line breaks so iOS Gmail shows readable prefilled body text
 * (LF-only %0A often renders as a single run-on line there).
 */
export function buildMailto(to: string, subject: string, bodyLines: string[]): string {
  const body = bodyLines.join("\r\n");
  return (
    `mailto:${to}` +
    `?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`
  );
}

/** Mailto for Hotel Touring room requests (subject + fill-in body). */
export const HOTEL_TOURING_MAILTO = buildMailto(
  "hoteltouring@hoteltouring.it",
  "Rosa and Riccardo's wedding – room booking",
  [
    "Dear Manuela and Giulia,",
    "",
    "I would like to book a room for Rosa and Riccardo's wedding.",
    "",
    "Full name:",
    "Check-in:",
    "Check-out:",
    "Number of guests:",
    "Room type:",
    "",
    "Thank you,",
  ],
);

export const HOTEL_TOURING_PHONE_HREF = "tel:+39051584305";
export const HOTEL_TOURING_WHATSAPP_HREF = "https://wa.me/393500251251";

export interface Hotel {
  /** Stable key; also used to look up translated copy in t.hotels.list */
  id: string;
  name: string;
  /** Google place ID: used for the photo and the Google Maps link */
  placeId: string;
  /** Book button target. Swap Touring's for the hotel-block link when it's ready. */
  bookingUrl: string;
  /** Index of the Google listing photo to show (photos ordered as Google returns them) */
  photoIndex: number;
  /** Our own photo (in /public) instead of the Google listing photo */
  photoUrl?: string;
  /** CSS object-position for the photo in its 16:10 frame */
  photoPosition?: string;
  /** Shown as "Average price: …"; omit to hide the line */
  priceRange?: string;
  /** Hotel block / where the couple is staying */
  featured?: boolean;
  /** Position for the hotels map */
  lat: number;
  lng: number;
}

export const HOTELS: Hotel[] = [
  {
    id: "touring",
    name: "Hotel Touring",
    placeId: "ChIJVZn9S8DUf0cRAVRS-MCooac",
    bookingUrl: "https://www.hoteltouring.it/",
    photoIndex: 3,
    photoUrl: "/hotels/touring.jpg",
    featured: true,
    lat: 44.48896,
    lng: 11.34268,
  },
  {
    id: "brun",
    name: "Hotel Brun",
    placeId: "ChIJjdkVEJXUf0cRJRqebcEtyGM",
    bookingUrl: "https://www.hotelbrun.com/",
    photoIndex: 4,
    photoUrl: "/hotels/brun.jpg",
    photoPosition: "50% 0%",
    lat: 44.49287,
    lng: 11.34065,
  },
  {
    id: "cavour",
    name: "Hotel Cavour",
    placeId: "ChIJSf61JJbUf0cRqBTI_nmiLKc",
    bookingUrl: "http://www.cavour-hotel.com/",
    photoIndex: 6,
    photoUrl: "/hotels/cavour.jpg?v=2",
    lat: 44.49715,
    lng: 11.34369,
  },
];

export interface HotelPhoto {
  url: string;
  author?: string;
  authorUri?: string;
}

export function hotelMapsUrl(hotel: Hotel) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${hotel.name}, Bologna`,
  )}&query_place_id=${hotel.placeId}`;
}
