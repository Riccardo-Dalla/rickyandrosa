// 28Nov2026 - Used Claude Code to add Bologna guide places with Google place IDs for the map
// 29Nov2026 - Used Claude Code to add the "Bologna in One Day" walking itinerary

export type GuideCategory = "restaurants" | "gelato" | "sights";

export interface GuidePlace {
  /** Stable key; also used to look up translated copy in t.bolognaGuide.places */
  id: string;
  category: GuideCategory;
  /** Proper name, shown as-is in both languages */
  name: string;
  /** Google place ID (Places API) so "Open in Google Maps" lands on the exact listing */
  placeId: string;
  lat: number;
  lng: number;
}

export const GUIDE_CATEGORIES: GuideCategory[] = ["restaurants", "gelato", "sights"];

/** Pin + accent colors per category, from the R&R design system. */
export const CATEGORY_STYLE: Record<GuideCategory, { pin: string; icon: string }> = {
  restaurants: { pin: "#1F3A2E", icon: "#C5A47E" },
  gelato: { pin: "#E7C2BC", icon: "#1F3A2E" },
  sights: { pin: "#C5A47E", icon: "#1F3A2E" },
};

/**
 * Shared Google Maps list with every place, so guests can follow it from their own
 * Google Maps. Create it in Google Maps (Saved → New list), share it, and paste the
 * link here. The "Save the whole list" button stays hidden while this is null.
 */
export const GOOGLE_MAPS_LIST_URL: string | null = null;

export function googleMapsUrl(place: GuidePlace) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${place.name}, Bologna`,
  )}&query_place_id=${place.placeId}`;
}

// Coordinates and place IDs from Google Places text search (Nov 2026).
export const GUIDE_PLACES: GuidePlace[] = [
  // Restaurants
  { id: "orsa", category: "restaurants", name: "Osteria dell'Orsa", placeId: "ChIJV9LKrL3Uf0cR0QZWL9siaWg", lat: 44.4971384, lng: 11.3474965 },
  { id: "santa", category: "restaurants", name: "Trattoria della Santa", placeId: "ChIJC6EkwurUf0cRkV_amCpozuE", lat: 44.4902679, lng: 11.3396529 },
  { id: "diana", category: "restaurants", name: "Ristorante Diana", placeId: "ChIJGcm7NZbUf0cROMiHUj4FLdg", lat: 44.4977511, lng: 11.3432085 },
  { id: "pescherie", category: "restaurants", name: "Pescherie Vecchie", placeId: "ChIJ3YvtN77Uf0cRh99VkHQOEoU", lat: 44.493648, lng: 11.3445294 },
  { id: "piccola-baita", category: "restaurants", name: "La Piccola Baita", placeId: "ChIJwxP98PLUf0cR7WxOUkwk2Hg", lat: 44.4905548, lng: 11.3280432 },
  { id: "le-stanze", category: "restaurants", name: "Le Stanze", placeId: "ChIJp55DHb3Uf0cRfYR0GW_xgS4", lat: 44.4980542, lng: 11.3477994 },
  // Gelato
  { id: "vecchia-stalla", category: "gelato", name: "Cremeria La Vecchia Stalla", placeId: "ChIJuz-K3r7Uf0cRVZ_i2IdD8bU", lat: 44.4930181, lng: 11.3474453 },
  { id: "cavour", category: "gelato", name: "Cremeria Cavour", placeId: "ChIJC0EQSoErfkcR4osmsyonkSM", lat: 44.4911711, lng: 11.3442361 },
  { id: "gianni", category: "gelato", name: "Gelateria Gianni", placeId: "ChIJ40hKjr7Uf0cR_TuIgSmkdk4", lat: 44.4945285, lng: 11.3469813 },
  // Sightseeing
  { id: "piazza-maggiore", category: "sights", name: "Piazza Maggiore & San Petronio", placeId: "ChIJI6gJiJXUf0cRR3IrYSi4xgo", lat: 44.493945, lng: 11.3432071 },
  { id: "nettuno", category: "sights", name: "Fontana del Nettuno", placeId: "ChIJt0YDhpXUf0cRcYKsmqRa1Y4", lat: 44.4942969, lng: 11.3426801 },
  { id: "salaborsa", category: "sights", name: "Biblioteca Salaborsa", placeId: "ChIJwa14wr_Uf0cR_c2XQL78ZsI", lat: 44.4946348, lng: 11.3419323 },
  { id: "archiginnasio", category: "sights", name: "Archiginnasio", placeId: "ChIJwa14wr_Uf0cRvNTmLLWGF5k", lat: 44.491972, lng: 11.34342 },
  { id: "due-torri", category: "sights", name: "Due Torri", placeId: "ChIJcZ-ijr7Uf0cR6iMWIosaYyg", lat: 44.4942094, lng: 11.3467312 },
  { id: "santo-stefano", category: "sights", name: "Santo Stefano", placeId: "ChIJwS9yUrTVf0cRKChgUzmWXOA", lat: 44.4921725, lng: 11.3484957 },
  { id: "giardini-margherita", category: "sights", name: "Giardini Margherita", placeId: "ChIJLwKOhMXUf0cRiLrCD6oTfS0", lat: 44.4827156, lng: 11.3524117 },
  { id: "san-luca", category: "sights", name: "San Luca", placeId: "ChIJ09Ml9EzUf0cRmZhl8deVq-k", lat: 44.4791156, lng: 11.2980641 },
  { id: "portici", category: "sights", name: "Porticoes (UNESCO)", placeId: "ChIJmTA4GE7Uf0cRTD64zt3IRpg", lat: 44.4820406, lng: 11.3022969 },
];

/** "Bologna in One Day": stops in walking order, by GuidePlace id. */
export const ITINERARY_STOP_IDS = [
  "piazza-maggiore",
  "nettuno",
  "archiginnasio",
  "pescherie",
  "due-torri",
  "santo-stefano",
  "vecchia-stalla",
  "portici",
  "san-luca",
] as const;

export type ItinerarySectionKey = "morning" | "lunch" | "afternoon" | "aperitivo" | "dinner";

/** The day split into sections for display. Aperitivo and dinner aren't in the walking link (taxi, bus or trenino down from San Luca). */
export const ITINERARY_SECTIONS: { key: ItinerarySectionKey; stopIds: string[] }[] = [
  { key: "morning", stopIds: ["piazza-maggiore", "nettuno", "archiginnasio"] },
  { key: "lunch", stopIds: ["pescherie"] },
  { key: "afternoon", stopIds: ["due-torri", "santo-stefano", "vecchia-stalla", "portici", "san-luca"] },
  { key: "aperitivo", stopIds: ["le-stanze"] },
  { key: "dinner", stopIds: ["diana"] },
];

export function placeById(id: string): GuidePlace {
  return GUIDE_PLACES.find((p) => p.id === id)!;
}

export function itineraryStops(): GuidePlace[] {
  return ITINERARY_STOP_IDS.map((id) => GUIDE_PLACES.find((p) => p.id === id)!);
}

/**
 * One Google Maps link with every stop, in walking mode. Google allows up to 9 stops
 * per link (origin, destination and 7 waypoints).
 */
export function itineraryGoogleMapsUrl(): string {
  const stops = itineraryStops();
  const origin = stops[0];
  const destination = stops[stops.length - 1];
  const waypoints = stops.slice(1, -1);
  const q = (p: GuidePlace) => `${p.name}, Bologna`;
  const params = new URLSearchParams({
    api: "1",
    origin: q(origin),
    origin_place_id: origin.placeId,
    destination: q(destination),
    destination_place_id: destination.placeId,
    waypoints: waypoints.map(q).join("|"),
    waypoint_place_ids: waypoints.map((p) => p.placeId).join("|"),
    travelmode: "walking",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

// 30Nov2026 - Used Claude Code to add real photos (Wikimedia Commons, credited) for the foods to try
/** Photo for each entry of t.bolognaGuide.foods, in the same order. Files in /public/bologna/foods; Commons photos carry their credit. */
export const FOOD_PHOTOS: { src: string; credit?: string; href?: string }[] = [
  { src: "/bologna/foods/tortellini-in-brodo.jpg", credit: "Nick.mon · CC0", href: "https://commons.wikimedia.org/wiki/File:Tortellini_in_brodo_Bologna.jpg" },
  { src: "/bologna/foods/tagliatelle-al-ragu.jpg" },
  { src: "/bologna/foods/lasagne-verdi.jpg" },
  { src: "/bologna/foods/mortadella.jpg" },
  { src: "/bologna/foods/parmigiano-reggiano.jpg" },
  { src: "/bologna/foods/crescentine-tigelle.jpg", credit: "Nerodiseppia · CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Tigelle_of_Modena.JPG" },
];
