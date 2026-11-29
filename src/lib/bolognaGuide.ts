// 28Nov2026 - Used Claude Code to add Bologna guide places with Google place IDs for the map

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
  // Gelato
  { id: "vecchia-stalla", category: "gelato", name: "Cremeria La Vecchia Stalla", placeId: "ChIJuz-K3r7Uf0cRVZ_i2IdD8bU", lat: 44.4930181, lng: 11.3474453 },
  { id: "cavour", category: "gelato", name: "Cremeria Cavour", placeId: "ChIJC0EQSoErfkcR4osmsyonkSM", lat: 44.4911711, lng: 11.3442361 },
  { id: "gianni", category: "gelato", name: "Gelateria Gianni", placeId: "ChIJ40hKjr7Uf0cR_TuIgSmkdk4", lat: 44.4945285, lng: 11.3469813 },
  // Sightseeing
  { id: "piazza-maggiore", category: "sights", name: "Piazza Maggiore & San Petronio", placeId: "ChIJI6gJiJXUf0cRR3IrYSi4xgo", lat: 44.493945, lng: 11.3432071 },
  { id: "nettuno", category: "sights", name: "Fontana del Nettuno", placeId: "ChIJt0YDhpXUf0cRcYKsmqRa1Y4", lat: 44.4942969, lng: 11.3426801 },
  { id: "archiginnasio", category: "sights", name: "Archiginnasio", placeId: "ChIJwa14wr_Uf0cRvNTmLLWGF5k", lat: 44.491972, lng: 11.34342 },
  { id: "due-torri", category: "sights", name: "Due Torri", placeId: "ChIJcZ-ijr7Uf0cR6iMWIosaYyg", lat: 44.4942094, lng: 11.3467312 },
  { id: "santo-stefano", category: "sights", name: "Santo Stefano", placeId: "ChIJwS9yUrTVf0cRKChgUzmWXOA", lat: 44.4921725, lng: 11.3484957 },
  { id: "san-luca", category: "sights", name: "San Luca", placeId: "ChIJ09Ml9EzUf0cRmZhl8deVq-k", lat: 44.4791156, lng: 11.2980641 },
  { id: "portici", category: "sights", name: "Porticoes (UNESCO)", placeId: "ChIJmTA4GE7Uf0cRTD64zt3IRpg", lat: 44.4820406, lng: 11.3022969 },
];
