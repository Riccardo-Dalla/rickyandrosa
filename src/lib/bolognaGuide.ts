// 28Nov2026 - Used Claude Code to add Bologna guide places with Google place IDs for the map
// 29Nov2026 - Used Claude Code to add the "Bologna in One Day" walking itinerary
// 03Dec2026 - Used Claude Code to add a photo (Wikimedia Commons) for each sightseeing pop-up
// 11Dec2026 - Used Composer via Cursor to put sightseeing first in guide category order
// 16Dec2026 - Used Composer via Cursor to drop portici from one-day; dinner = Diana + Santa; Galvani trenino
// 17Dec2026 - Used Composer via Cursor to export Piazza Galvani Maps search URL for hotels pick link
// 17Dec2026 - Used Composer via Cursor to switch Galvani Maps link to place URL
// 17Dec2026 - Used Composer via Cursor to add Trattoria Fantoni to guide restaurants
// 17Dec2026 - Used Composer via Cursor to add Delizie Bolognesi gelato to the Bologna guide
// 17Dec2026 - Used Composer via Cursor to split restaurants into Quick eats / Full meal groups
// 17Dec2026 - Used Composer via Cursor to reorder Quick eats (Orsa, Portici, Pescherie, Baita, Stanze, Borgo)
// 17Dec2026 - Used Composer via Cursor to regroup restaurants: lunch / dinner / anytime
// 20Dec2026 - Used Muse to remove the aperitivo section (Le Stanze) from the one-day itinerary

export type GuideCategory = "restaurants" | "gelato" | "sights";

/** Sub-groups under the Restaurants tab (same visual treatment as one-day Morning/Afternoon). */
export type RestaurantGroupKey = "lunch" | "dinner" | "anytime";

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

export const GUIDE_CATEGORIES: GuideCategory[] = ["sights", "restaurants", "gelato"];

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

/** Restaurants tab: Best for lunch → dinner → anytime. */
export const RESTAURANT_GROUPS: { key: RestaurantGroupKey; placeIds: string[] }[] = [
  {
    key: "lunch",
    placeIds: ["orsa", "bottega-portici", "pescherie"],
  },
  {
    key: "dinner",
    placeIds: ["santa", "diana", "fantoni", "da-me-nella-torre"],
  },
  {
    key: "anytime",
    placeIds: ["piccola-baita", "borgo-delle-erbe", "le-stanze"],
  },
];

// Coordinates and place IDs from Google Places text search (Nov 2026).
export const GUIDE_PLACES: GuidePlace[] = [
  // Restaurants — lunch, dinner, anytime (see RESTAURANT_GROUPS)
  { id: "orsa", category: "restaurants", name: "Osteria dell'Orsa", placeId: "ChIJV9LKrL3Uf0cR0QZWL9siaWg", lat: 44.4971384, lng: 11.3474965 },
  { id: "bottega-portici", category: "restaurants", name: "Bottega Portici", placeId: "ChIJzzy9iL7Uf0cR2wW-kMkMRuQ", lat: 44.4946536, lng: 11.34673 },
  { id: "pescherie", category: "restaurants", name: "Pescherie Vecchie", placeId: "ChIJ3YvtN77Uf0cRh99VkHQOEoU", lat: 44.493648, lng: 11.3445294 },
  { id: "santa", category: "restaurants", name: "Trattoria della Santa", placeId: "ChIJC6EkwurUf0cRkV_amCpozuE", lat: 44.4902679, lng: 11.3396529 },
  { id: "diana", category: "restaurants", name: "Ristorante Diana", placeId: "ChIJGcm7NZbUf0cROMiHUj4FLdg", lat: 44.4977511, lng: 11.3432085 },
  { id: "fantoni", category: "restaurants", name: "Trattoria Fantoni", placeId: "ChIJi1FVzpPUf0cRCzEbWEf7kf8", lat: 44.4956427, lng: 11.3355381 },
  { id: "da-me-nella-torre", category: "restaurants", name: "Trattoria da Me nella Torre", placeId: "ChIJuSPGQubVf0cRjJ4Dfb7dks0", lat: 44.491904, lng: 11.3421744 },
  { id: "piccola-baita", category: "restaurants", name: "La Piccola Baita", placeId: "ChIJwxP98PLUf0cR7WxOUkwk2Hg", lat: 44.4905548, lng: 11.3280432 },
  { id: "borgo-delle-erbe", category: "restaurants", name: "Borgo delle Erbe", placeId: "ChIJGdnGYdfVf0cRDb7zJSo6lBA", lat: 44.4958391, lng: 11.3380691 },
  { id: "le-stanze", category: "restaurants", name: "Le Stanze", placeId: "ChIJp55DHb3Uf0cRfYR0GW_xgS4", lat: 44.4980542, lng: 11.3477994 },
  // Gelato
  { id: "vecchia-stalla", category: "gelato", name: "Cremeria La Vecchia Stalla", placeId: "ChIJuz-K3r7Uf0cRVZ_i2IdD8bU", lat: 44.4930181, lng: 11.3474453 },
  { id: "delizie-bolognesi", category: "gelato", name: "Delizie Bolognesi", placeId: "ChIJXYWb6JDUf0cRt63M_o2MLKM", lat: 44.4991072, lng: 11.337779 },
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

/** "Bologna in One Day": numbered walking stops (dinner alternatives are listed separately). */
export const ITINERARY_STOP_IDS = [
  "piazza-maggiore",
  "nettuno",
  "archiginnasio",
  "pescherie",
  "due-torri",
  "santo-stefano",
  "vecchia-stalla",
  "san-luca",
] as const;

/** Piazza Galvani — San Luca Express trenino start and end. */
export const PIAZZA_GALVANI = { lat: 44.49185, lng: 11.34335, name: "Piazza Galvani" };

/** Google Maps place for Piazza Galvani (shuttle pickup / pick-your-own). */
export const PIAZZA_GALVANI_MAPS_URL =
  "https://www.google.com/maps/place/P.zza+Galvani,+40124+Bologna+BO,+Italy/@44.49185,11.34335,17z/data=!4m6!3m5!1s0x477fd4bfe8b36de1:0x5da839fb80038ee2!8m2!3d44.4916569!4d11.3429427!16s%2Fg%2F11cn3d_ddq";

export type ItinerarySectionKey = "morning" | "lunch" | "afternoon" | "dinner";

/** The day split into sections. Dinner lists two restaurant alternatives (not walking stops). */
export const ITINERARY_SECTIONS: { key: ItinerarySectionKey; stopIds: string[] }[] = [
  { key: "morning", stopIds: ["piazza-maggiore", "nettuno", "archiginnasio"] },
  { key: "lunch", stopIds: ["pescherie"] },
  { key: "afternoon", stopIds: ["due-torri", "santo-stefano", "vecchia-stalla", "san-luca"] },
  { key: "dinner", stopIds: ["diana", "santa"] },
];

export function placeById(id: string): GuidePlace {
  return GUIDE_PLACES.find((p) => p.id === id)!;
}

export function itineraryStops(): GuidePlace[] {
  return ITINERARY_STOP_IDS.map((id) => GUIDE_PLACES.find((p) => p.id === id)!);
}

/**
 * One Google Maps link with every stop, in walking mode (origin, destination and up to 9
 * waypoints on desktop).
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

/** Photos for the sightseeing pop-ups, by place id (Wikimedia Commons; credit shown under the photo). */
export const SIGHT_PHOTOS: Record<string, { src: string; credit?: string; href?: string }> = {
  "piazza-maggiore": { src: "/bologna/sights/piazza-maggiore.jpg", credit: "Vanni Lazzari · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:San_Petronio_-_Piazza_Maggiore_-_Bologna.jpg" },
  nettuno: { src: "/bologna/sights/nettuno.jpg", credit: "BelPatty86 · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Fontana_del_Nettuno_Bologna_(Bo).jpg" },
  salaborsa: { src: "/bologna/sights/salaborsa.jpg", credit: "Marcamps · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Bologna_-_Biblioteca_Salaborsa_-_2026-04-12_15-43-24_001.jpg" },
  archiginnasio: { src: "/bologna/sights/archiginnasio.jpg", credit: "Anita.malina · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Archiginnasio_di_Bologna.jpg" },
  "due-torri": { src: "/bologna/sights/due-torri.jpg", credit: "Vanni Lazzari · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Due_Torri_di_Bologna_Asinelli_e_Garisenda.jpg" },
  "santo-stefano": { src: "/bologna/sights/santo-stefano.jpg", credit: "Twice25 & Rinina25 · CC BY 2.5", href: "https://commons.wikimedia.org/wiki/File:Bologna-Chiesa_di_Santo_Stefano-DSCF7185.JPG" },
  "giardini-margherita": { src: "/bologna/sights/giardini-margherita.jpg", credit: "EvelinaRibarova · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Italia,_Bologna_(BO)_Giardini_Margherita_(7).jpg" },
  "san-luca": { src: "/bologna/sights/san-luca.jpg", credit: "Syrio · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Bologna,_santuario_della_Madonna_di_San_Luca_01.jpg" },
  portici: { src: "/bologna/portici.jpg" },
};
