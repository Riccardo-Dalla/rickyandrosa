// 11Dec2026 - Used Composer via Cursor to map globe pin selects to TIMELINE moments/photos
// 11Dec2026 - Used Composer via Cursor to export the six Our Story reel beats
// 06Dec2026 - Used Claude Code to pin both Bologna and Helsinki on the Europe step and put the engagement in Boston
// 03Dec2026 - Used Claude Code to fold the first-date moment into the first slide's text and show its polaroid beside the LA one
// 01Dec2026 - Used Claude Code to add the Our Story timeline: one list that feeds both the story page and the home film strip
// English text is copied word for word from the notes (WhatsApp screenshots) and the relationship timeline deck; Italian is a translation of it.
export type Localised = { en: string; it: string };

export type StoryMoment = {
  /** File in public/story. Drop a new photo in there and add an entry here; the film strip picks it up on its own. */
  photo: string;
  /** Natural size of the file (sets the polaroid's proportions). */
  width: number;
  height: number;
  /** CSS object-position, to keep faces in frame when the polaroid crops the photo. */
  focus?: string;
  /** Where it happened (a key of PLACES): the map flies here. */
  place: PlaceId;
  date: Localised;
  caption: Localised;
  text: Localised;
  /** Pull the camera back to show a whole region (centre and width in degrees of arc) and put the polaroids in the middle of the screen instead of on the pin. */
  fit?: { lng: number; lat: number; spanDeg: number };
  /** Other places to pin (and name) on the map while this moment is showing, besides its main place. */
  morePlaces?: PlaceId[];
  /** Countries to light up on the map (names as in the world atlas). */
  highlight?: string[];
  /** More polaroids on the same place, shown beside this one (photo, size, focus and caption as above). */
  also?: Pick<StoryMoment, "photo" | "width" | "height" | "focus" | "caption">[];
};

/** Places on the story globe. label is the name shown on the map;  zoom is how close the camera comes (about 5 = a region, 10 = a city, 14 = a park). */
export const PLACES = {
  "san-francisco": { label: "San Francisco", lat: 37.7749, lng: -122.4194, zoom: 10.8 },
  "los-angeles": { label: "Los Angeles", lat: 34.0522, lng: -118.2437, zoom: 10.4 },
  "san-diego": { label: "San Diego", lat: 32.7157, lng: -117.1611, zoom: 10.8 },
  austin: { label: "Austin", lat: 30.2672, lng: -97.7431, zoom: 10.8 },
  boston: { label: "Boston", lat: 42.3601, lng: -71.0589, zoom: 11.6 },
  helsinki: { label: "Helsinki", lat: 60.1699, lng: 24.9384, zoom: 10.8 },
  bologna: { label: "Bologna", lat: 44.4949, lng: 11.3426, zoom: 10.8 },
  zion: { label: "Zion National Park", lat: 37.2982, lng: -113.0263, zoom: 9.6 },
  "new-hampshire": { label: "New Hampshire", lat: 43.9, lng: -71.5, zoom: 8.4 },
  "costa-rica": { label: "Costa Rica", lat: 10.0, lng: -84.2, zoom: 7.6 },
  "new-york": { label: "New York", lat: 40.7128, lng: -74.006, zoom: 10.8 },
} as const;
export type PlaceId = keyof typeof PLACES;

export const TIMELINE: StoryMoment[] = [
  {
    photo: "/story/01-san-francisco.jpg", width: 1100, height: 834, place: "san-francisco", focus: "70% 40%",
    date: { en: "Fall 2021", it: "Autunno 2021" },
    caption: { en: "Fall 2021", it: "Autunno 2021" },
    text: {
      en: "We met in San Francisco during Ricky’s internship. We randomly match on Tinder. Ricky’s profile famously says “not looking for anything serious”. Rosa cancels the first date at the last minute. Eventually our first date is a 60-person house party. The rest is history 😂",
      it: "Ci siamo conosciuti a San Francisco durante lo stage di Ricky. Facciamo match per caso su Tinder. Il profilo di Ricky dice, com’è noto, “non cerco niente di serio”. Rosa annulla il primo appuntamento all’ultimo minuto. Alla fine il nostro primo appuntamento è una festa in casa con 60 persone. Il resto è storia 😂",
    },
  },
  {
    photo: "/story/03-los-angeles.jpg", width: 1050, height: 1400, place: "los-angeles", focus: "50% 35%",
    also: [{ photo: "/story/02-first-date.jpg", width: 1400, height: 1050, focus: "50% 35%", caption: { en: "October 2021", it: "Ottobre 2021" } }],
    date: { en: "October 2021", it: "Ottobre 2021" },
    caption: { en: "October 2021", it: "Ottobre 2021" },
    text: {
      en: "Our first trip: 2 weeks after meeting, we went on our first trip to LA to visit Becca!😍 we accidentally order 4 giant beers when trying to take advantage of a happy hour",
      it: "Il nostro primo viaggio: 2 settimane dopo esserci conosciuti, siamo andati a LA a trovare Becca!😍 ordiniamo per sbaglio 4 birre giganti cercando di approfittare dell’happy hour",
    },
  },
  {
    photo: "/story/2022-c-coast.jpg", width: 1400, height: 1052, place: "boston", focus: "55% 40%",
    fit: { lng: -96, lat: 38, spanDeg: 56 },
    also: [
      { photo: "/story/2022-a-times-square.jpg", width: 1400, height: 1052, focus: "35% 70%", caption: { en: "Beginning of 2022", it: "Inizio 2022" } },
      { photo: "/story/2022-b-beacon-hill.jpg", width: 1400, height: 1052, focus: "50% 40%", caption: { en: "Beginning of 2022", it: "Inizio 2022" } },
    ],
    date: { en: "Beginning of 2022", it: "Inizio 2022" },
    caption: { en: "Beginning of 2022", it: "Inizio 2022" },
    text: {
      en: "Ricky moves back to Boston. Lots of trips coast to coast to see each other",
      it: "Ricky torna a Boston. Tantissimi viaggi da costa a costa per vederci",
    },
  },
  {
    photo: "/story/2022-e-cali.jpg", width: 1400, height: 1050, place: "austin", focus: "50% 40%",
    fit: { lng: -100, lat: 36, spanDeg: 56 },
    also: [
      { photo: "/story/05-austin.jpg", width: 1100, height: 811, focus: "50% 50%", caption: { en: "May 2022", it: "Mag 2022" } },
      { photo: "/story/2022-d-kayak.jpg", width: 1400, height: 1052, focus: "60% 40%", caption: { en: "May 2022", it: "Mag 2022" } },
    ],
    date: { en: "May 2022", it: "Mag 2022" },
    caption: { en: "May 2022", it: "Mag 2022" },
    text: {
      en: "We go on our first joint birthday trip to Texas and Cali",
      it: "Facciamo il nostro primo viaggio di compleanno insieme in Texas e in California",
    },
  },
  {
    photo: "/story/06-boston.jpg", width: 1400, height: 1050, place: "boston", focus: "55% 40%",
    also: [{ photo: "/story/04-graduation.jpg", width: 1100, height: 735, focus: "32% 40%", caption: { en: "Summer 2022", it: "Estate 2022" } }],
    date: { en: "Summer 2022", it: "Estate 2022" },
    caption: { en: "Summer 2022", it: "Estate 2022" },
    text: {
      en: "Rosa comes to Boston for Ricky’s master’s graduation. She moves in as a “trial run”. Decides to stay 🥰",
      it: "Rosa viene a Boston per la laurea magistrale di Ricky. Si trasferisce da lui come “prova”. Decide di restare 🥰",
    },
  },
  {
    photo: "/story/bologna-2023.jpg", width: 1127, height: 1400, place: "bologna", focus: "50% 35%",
    fit: { lng: 16, lat: 52, spanDeg: 46 },
    highlight: ["Italy", "Finland"],
    morePlaces: ["helsinki"],
    also: [
      { photo: "/story/2023-g-helsinki.jpg", width: 1054, height: 1400, focus: "50% 40%", caption: { en: "", it: "" } },
      { photo: "/story/2023-h-amalfi.jpg", width: 1400, height: 1054, focus: "50% 55%", caption: { en: "", it: "" } },
      { photo: "/story/2024-a-jetski.jpg", width: 1050, height: 1400, focus: "40% 40%", caption: { en: "", it: "" } },
      { photo: "/story/2024-b-jetski.jpg", width: 1050, height: 1400, focus: "40% 50%", caption: { en: "", it: "" } },
      { photo: "/story/2024-c-venice.jpg", width: 1050, height: 1400, focus: "50% 50%", caption: { en: "", it: "" } },
      { photo: "/story/2025-a-boat.jpg", width: 1050, height: 1400, focus: "60% 55%", caption: { en: "", it: "" } },
      { photo: "/story/2023-f-dolomites.jpg", width: 933, height: 1400, focus: "50% 60%", caption: { en: "", it: "" } },
    ],
    date: { en: "May 2023", it: "Maggio 2023" },
    caption: { en: "May 2023", it: "Maggio 2023" },
    text: {
      en: "First of many summer trips around our birthdays to Italy & Finland! This was our equivalent of “hometown dates” in the Bachelor.",
      it: "Il primo di tanti viaggi estivi intorno ai nostri compleanni in Italia e Finlandia! Questo è stato il nostro equivalente degli “hometown dates” del Bachelor.",
    },
  },
  {
    photo: "/story/08-first-home.jpg", width: 1050, height: 1400, place: "boston", focus: "50% 45%",
    date: { en: "October 2023", it: "Ottobre 2023" },
    caption: { en: "October 2023", it: "Ottobre 2023" },
    text: {
      en: "We buy our first place together in Boston and start our real estate business together!",
      it: "Compriamo la nostra prima casa insieme a Boston e avviamo insieme la nostra attività immobiliare!",
    },
  },
  {
    photo: "/story/move-in.jpg", width: 693, height: 916, place: "boston", focus: "50% 50%",
    date: { en: "Jan 2024", it: "Gen 2024" },
    caption: { en: "Jan 2024", it: "Gen 2024" },
    text: {
      en: "We move into our first home together !",
      it: "Ci trasferiamo nella nostra prima casa insieme !",
    },
  },
  {
    photo: "/story/09-zion.jpg", width: 1400, height: 1054, place: "zion", focus: "50% 55%",
    date: { en: "2023-2024", it: "2023-2024" },
    caption: { en: "2023-2024", it: "2023-2024" },
    text: {
      en: "Adventures: We have several incredible trips including Zion, Costa Rica. Lots of adrenaline and cortisol between ATV’s, rappelling down waterfalls and rafting.",
      it: "Avventure: Facciamo diversi viaggi incredibili, tra cui Zion e la Costa Rica. Tantissima adrenalina e cortisolo tra quad, discese in corda lungo le cascate e rafting.",
    },
  },
  {
    photo: "/story/star-wars.jpg", width: 697, height: 882, place: "boston", focus: "50% 40%",
    date: { en: "May 2024", it: "Mag 2024" },
    caption: { en: "May 2024", it: "Mag 2024" },
    text: {
      en: "We go to see Star Wars on May the Fourth",
      it: "Andiamo a vedere Star Wars il May the Fourth",
    },
  },
  {
    photo: "/story/leaf-spotting.jpg", width: 694, height: 914, place: "new-hampshire", focus: "50% 40%",
    date: { en: "Oct 2024", it: "Ott 2024" },
    caption: { en: "Oct 2024", it: "Ott 2024" },
    text: {
      en: "We go to New Hampshire to go leaf-spotting",
      it: "Andiamo nel New Hampshire a vedere il foliage",
    },
  },
  {
    photo: "/story/10-costa-rica.jpg", width: 1400, height: 1050, place: "costa-rica", focus: "50% 50%",
    date: { en: "Nov 2024", it: "Nov 2024" },
    caption: { en: "Nov 2024", it: "Nov 2024" },
    text: {
      en: "We go to Costa Rica for an adventure vacation",
      it: "Andiamo in Costa Rica per una vacanza d’avventura",
    },
  },
  {
    photo: "/story/engagement.jpg", width: 935, height: 1400, place: "boston", focus: "50% 60%",
    date: { en: "October 2025", it: "Ottobre 2025" },
    caption: { en: "October 2025", it: "Ottobre 2025" },
    text: {
      en: "The engagement in Boston commons! Ricky plans a surprise engagement party and brunch😍",
      it: "Il fidanzamento a Boston Common! Ricky organizza a sorpresa una festa di fidanzamento e un brunch😍",
    },
  },
  {
    photo: "/story/12-new-york.jpg", width: 1050, height: 1400, place: "new-york", focus: "50% 45%",
    date: { en: "June 2026", it: "Giugno 2026" },
    caption: { en: "June 2026", it: "Giugno 2026" },
    text: {
      en: "We move to NYC together to begin a new chapter!",
      it: "Ci trasferiamo insieme a New York per iniziare un nuovo capitolo!",
    },
  },
];

/** Six story beats on the Our Story page reel (same photos/copy as the matching TIMELINE entries). */
const STORY_REEL_PHOTOS = [
  "/story/01-san-francisco.jpg", // when we met
  "/story/03-los-angeles.jpg", // LA trip
  "/story/06-boston.jpg", // moving to Boston
  "/story/08-first-home.jpg", // buying first place
  "/story/engagement.jpg", // engagement
  "/story/12-new-york.jpg", // move to NY
] as const;

export const STORY_REEL: StoryMoment[] = STORY_REEL_PHOTOS.map((photo) => {
  const moment = TIMELINE.find((m) => m.photo === photo);
  if (!moment) throw new Error(`STORY_REEL missing timeline photo: ${photo}`);
  return moment;
});

/** Every unique place pinned on the story globe (from the full timeline, not only the reel). */
export const GLOBE_PLACE_IDS: PlaceId[] = (() => {
  const seen = new Set<PlaceId>();
  const out: PlaceId[] = [];
  for (const m of TIMELINE) {
    for (const id of [m.place, ...(m.morePlaces ?? [])]) {
      if (seen.has(id)) continue;
      seen.add(id);
      out.push(id);
    }
  }
  return out;
})();

/**
 * Story moments to show when a globe pin is selected.
 * Primary pins: every TIMELINE entry with that `place`.
 * Secondary pins (e.g. Helsinki via `morePlaces`): a slimmed moment using also-prints whose photo path matches the place id.
 */
export function momentsForPlace(id: PlaceId): StoryMoment[] {
  const primary = TIMELINE.filter((m) => m.place === id);
  if (primary.length) return primary;

  const secondary: StoryMoment[] = [];
  const needle = id.replace(/-/g, "").toLowerCase();
  for (const m of TIMELINE) {
    if (!m.morePlaces?.includes(id)) continue;
    const related = (m.also ?? []).filter((a) => a.photo.toLowerCase().replace(/[-_/]/g, "").includes(needle));
    if (related.length) {
      const [first, ...rest] = related;
      secondary.push({
        ...m,
        place: id,
        photo: first.photo,
        width: first.width,
        height: first.height,
        focus: first.focus,
        caption: first.caption.en || first.caption.it ? first.caption : m.caption,
        also: rest.length ? rest : undefined,
        morePlaces: undefined,
        fit: undefined,
        highlight: undefined,
      });
    } else {
      secondary.push({ ...m, morePlaces: undefined });
    }
  }
  return secondary;
}

/** Photos for the film strip that aren't story moments (every TIMELINE photo is added automatically). */
const EXTRA_FILM_PHOTOS = [
  "/story/sept-july.jpg",
  "/story/rosa-riccardo.jpg",
  "/story/extra-gazebo.jpg",
  "/story/extra-boston-kiss.jpg",
  "/story/extra-cherry-blossoms.jpg",
  "/story/extra-sun-hat.jpg",
  "/story/extra-charles-river.jpg",
  "/story/extra-helsinki.jpg",
  "/story/extra-kayak.jpg",
  "/story/extra-nyc-skyline.jpg",
  "/story/extra-canopy.jpg",
];

/** Every photo on the story page, in order: this is what the home film strip shows. */
export const FILM_PHOTOS: string[] = [...EXTRA_FILM_PHOTOS, ...TIMELINE.flatMap((m) => [m.photo, ...(m.also ?? []).map((a) => a.photo)])];

export const STORY_COPY = {
  intro: {
    en: "From a Tinder match to a life of adventures",
    it: "Da un match su Tinder a una vita di avventure",
  },
};
