// 16Dec2026 - Used Composer via Cursor to crop baked beige top pad from Oct 2023 first-home (reel gap)
// 16Dec2026 - Used Composer via Cursor to reframe StoryReel crops (LA/NYC/engagement/first-home focus)
// 11Dec2026 - Used Composer via Cursor to drop Boston kitchen + renovation also-photos; keep Italy ridge, drop only dolomites over-shoulder
// 11Dec2026 - Used Composer via Cursor to drop Italy dolomites over-shoulder photo; keep lift on italy pin
// 11Dec2026 - Used Composer via Cursor to add Oman (Muscat) globe place + beach dusk photo with palms also-photo
// 11Dec2026 - Used Composer via Cursor to add Costa Rica boat + La Fortuna also-photos on existing costa-rica pin
// 11Dec2026 - Used Composer via Cursor to append Dolomites lift also-photo on existing Italy (Bologna) pin
// 11Dec2026 - Used Composer via Cursor to drop Italy green-dress overlook dupes; reel uses color engagement.jpg; Boston globe keeps park B&W
// 11Dec2026 - Used Composer via Cursor to drop Finland fjord-boat dupe; add Suomenlinna cafe + Tampere sign selfies on helsinki pin
// 11Dec2026 - Used Composer via Cursor to clean Boston polaroids (coast→SF, drop Times Sq/move-in/color engagement/dupes); B&W engagement primary
// 11Dec2026 - Used Composer via Cursor to drop SoCal first-date also-photo; remove duplicate NH autumn river also
// 11Dec2026 - Used Composer via Cursor to add Houston place + NASA logo TIMELINE moment with Saturn V also-photo
// 11Dec2026 - Used Composer via Cursor to add Seattle place + lake/hike story photos; keep Norway also-photos
// 11Dec2026 - Used Composer via Cursor to add Norway glacial-lake + fjord-boat also-photos on existing norway pin
// 11Dec2026 - Used Composer via Cursor to wire Costa Rica also-photos + Arenal pin; add Florida place; Italy terrace also-photo
// 11Dec2026 - Used Composer via Cursor to add New Hampshire autumn river also-photo; pin White Mountains coords
// 11Dec2026 - Used Composer via Cursor to add Boston Star Wars costume also-photo on May the Fourth moment
// 11Dec2026 - Used Composer via Cursor to add Zion Narrows + ATV also-photos; shorten pin label to Zion
// 11Dec2026 - Used Composer via Cursor to add Boston kitchen + renovation also-photos on first-home moment
// 11Dec2026 - Used Composer via Cursor to add SF Golden Gate also-photo; create Dallas place + formal TIMELINE moment
// 11Dec2026 - Used Composer via Cursor to rename LA pin to Southern California; add coastal + move cali kiss from Austin; add Austin safari
// 11Dec2026 - Used Composer via Cursor to top-pad/crop Oct 2023 first-home + top-weighted focus for faces
// 11Dec2026 - Used Composer via Cursor to drop duplicate Bologna Italy pin; center italy on Bologna coords
// 11Dec2026 - Used Composer via Cursor to add city field on PLACES for US pin map labels
// 11Dec2026 - Used Composer via Cursor to reframe Oct 2023 first-home (no letterbox, full red sign)
// 11Dec2026 - Used Composer via Cursor to add city field + pinLabel helper (US city / else country)
// 11Dec2026 - Used Composer via Cursor to rename Boston commons → Boston Common in engagement copy
// 11Dec2026 - Used Composer via Cursor to set Oct 2021 trip copy to visit Rosa's friend Becca (EN/IT)
// 11Dec2026 - Used Composer via Cursor to restore full Fall 2021 SF meeting subtext (EN/IT)
// 11Dec2026 - Used Composer via Cursor to add country labels on PLACES; pad Oct 2023 first-home; lower Oct 2021 focus
// 11Dec2026 - Used Composer via Cursor to replace Moving-to-Boston story photo (Beacon Hill selfie)
// 11Dec2026 - Used Composer via Cursor to replace Move-to-NYC story photo (pier skyline)
// 11Dec2026 - Used Composer via Cursor to wire Italy+Finland collage photos onto italy/helsinki pins; B&W engagement
// 11Dec2026 - Used Composer via Cursor to add Italy (Dolomites) globe place and engagement park also-photo
// 11Dec2026 - Used Composer via Cursor to add Philippines globe place with three TIMELINE moments
// 11Dec2026 - Used Composer via Cursor to add Dubai globe place with three TIMELINE moments
// 11Dec2026 - Used Composer via Cursor to add Norway (Senja) globe place with three TIMELINE moments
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

/**
 * Places on the story globe.
 * city = city/region name; country = localised country (canvas pin label uses city for US, else country).
 * zoom = camera closeness (~5 region, ~10 city, ~14 park).
 */
export const PLACES = {
  "san-francisco": { city: "San Francisco", country: { en: "United States", it: "Stati Uniti" }, lat: 37.7749, lng: -122.4194, zoom: 10.8 },
  "los-angeles": { city: "Southern California", country: { en: "United States", it: "Stati Uniti" }, lat: 34.0522, lng: -118.2437, zoom: 10.4 },
  "san-diego": { city: "San Diego", country: { en: "United States", it: "Stati Uniti" }, lat: 32.7157, lng: -117.1611, zoom: 10.8 },
  austin: { city: "Austin", country: { en: "United States", it: "Stati Uniti" }, lat: 30.2672, lng: -97.7431, zoom: 10.8 },
  dallas: { city: "Dallas", country: { en: "United States", it: "Stati Uniti" }, lat: 32.7767, lng: -96.797, zoom: 10.8 },
  houston: { city: "Houston", country: { en: "United States", it: "Stati Uniti" }, lat: 29.7604, lng: -95.3698, zoom: 10.8 },
  boston: { city: "Boston", country: { en: "United States", it: "Stati Uniti" }, lat: 42.3601, lng: -71.0589, zoom: 11.6 },
  helsinki: { city: "Helsinki", country: { en: "Finland", it: "Finlandia" }, lat: 60.1699, lng: 24.9384, zoom: 10.8 },
  zion: { city: "Zion", country: { en: "United States", it: "Stati Uniti" }, lat: 37.2982, lng: -113.0263, zoom: 9.6 },
  "new-hampshire": { city: "New Hampshire", country: { en: "United States", it: "Stati Uniti" }, lat: 44.2706, lng: -71.3036, zoom: 8.4 },
  "costa-rica": { city: "Costa Rica", country: { en: "Costa Rica", it: "Costa Rica" }, lat: 10.4626, lng: -84.7032, zoom: 8.2 },
  florida: { city: "Florida", country: { en: "United States", it: "Stati Uniti" }, lat: 25.7617, lng: -80.1918, zoom: 8.8 },
  seattle: { city: "Seattle", country: { en: "United States", it: "Stati Uniti" }, lat: 47.6062, lng: -122.3321, zoom: 10.8 },
  norway: { city: "Norway", country: { en: "Norway", it: "Norvegia" }, lat: 69.5, lng: 17.5, zoom: 8.2 },
  dubai: { city: "Dubai", country: { en: "United Arab Emirates", it: "Emirati Arabi Uniti" }, lat: 25.2, lng: 55.3, zoom: 10.4 },
  oman: { city: "Muscat", country: { en: "Oman", it: "Oman" }, lat: 23.588, lng: 58.3829, zoom: 9.6 },
  philippines: { city: "Philippines", country: { en: "Philippines", it: "Filippine" }, lat: 11.18, lng: 119.39, zoom: 9.2 },
  // Pin sits on Bologna; label stays country ("Italy" / "Italia") via placePinLabel
  italy: { city: "Bologna", country: { en: "Italy", it: "Italia" }, lat: 44.4949, lng: 11.3426, zoom: 10.8 },
  "new-york": { city: "New York", country: { en: "United States", it: "Stati Uniti" }, lat: 40.7128, lng: -74.006, zoom: 10.8 },
} as const;
export type PlaceId = keyof typeof PLACES;

/** Canvas pin text: US → city; everywhere else → localised country. */
export function placePinLabel(id: PlaceId, locale: "en" | "it"): string {
  const place = PLACES[id];
  if (place.country.en === "United States") return place.city;
  return place.country[locale];
}

export const TIMELINE: StoryMoment[] = [
  {
    photo: "/story/01-san-francisco.jpg", width: 1100, height: 834, place: "san-francisco", focus: "70% 40%",
    also: [
      {
        photo: "/story/sf-golden-gate.jpg",
        width: 768,
        height: 1024,
        focus: "35% 55%",
        caption: { en: "Golden Gate", it: "Golden Gate" },
      },
      {
        photo: "/story/2022-c-coast.jpg",
        width: 1400,
        height: 1052,
        focus: "55% 40%",
        caption: { en: "Coast hike", it: "Escursione sulla costa" },
      },
    ],
    date: { en: "Fall 2021", it: "Autunno 2021" },
    caption: { en: "Fall 2021", it: "Autunno 2021" },
    text: {
      en: "We met in San Francisco during Ricky’s internship. We randomly match on Tinder. Ricky’s profile famously says “not looking for anything serious”. Rosa cancels the first date at the last minute. Eventually our first date is a 60-person house party. The rest is history 😂",
      it: "Ci siamo conosciuti a San Francisco durante lo stage di Ricky. Facciamo match per caso su Tinder. Il profilo di Ricky dice, com’è noto, “non cerco niente di serio”. Rosa annulla il primo appuntamento all’ultimo minuto. Alla fine il nostro primo appuntamento è una festa in casa con 60 persone. Il resto è storia 😂",
    },
  },
  {
    photo: "/story/03-los-angeles.jpg", width: 1050, height: 1400, place: "los-angeles", focus: "50% 72%",
    also: [
      { photo: "/story/socal-coastal.jpg", width: 1024, height: 770, focus: "50% 45%", caption: { en: "May 2022", it: "Mag 2022" } },
      { photo: "/story/2022-e-cali.jpg", width: 1400, height: 1050, focus: "50% 40%", caption: { en: "May 2022", it: "Mag 2022" } },
    ],
    date: { en: "October 2021", it: "Ottobre 2021" },
    caption: { en: "October 2021", it: "Ottobre 2021" },
    text: {
      en: "Our first trip: 2 weeks after meeting, we went on our first trip to LA to visit Rosa's friend Becca!😍 we accidentally order 4 giant beers when trying to take advantage of a happy hour",
      it: "Il nostro primo viaggio: 2 settimane dopo esserci conosciuti, siamo andati a LA a trovare l’amica di Rosa, Becca!😍 ordiniamo per sbaglio 4 birre giganti cercando di approfittare dell’happy hour",
    },
  },
  {
    photo: "/story/05-austin.jpg", width: 1100, height: 811, place: "austin", focus: "50% 50%",
    fit: { lng: -100, lat: 36, spanDeg: 56 },
    also: [
      { photo: "/story/2022-d-kayak.jpg", width: 1400, height: 1052, focus: "60% 40%", caption: { en: "May 2022", it: "Mag 2022" } },
      { photo: "/story/austin-safari.jpg", width: 1024, height: 768, focus: "45% 40%", caption: { en: "May 2022", it: "Mag 2022" } },
    ],
    date: { en: "May 2022", it: "Mag 2022" },
    caption: { en: "May 2022", it: "Mag 2022" },
    text: {
      en: "We go on our first joint birthday trip to Texas and Cali",
      it: "Facciamo il nostro primo viaggio di compleanno insieme in Texas e in California",
    },
  },
  {
    photo: "/story/dallas-formal.jpg", width: 643, height: 1024, place: "dallas", focus: "45% 35%",
    date: { en: "Dallas", it: "Dallas" },
    caption: { en: "Dallas formal", it: "Dallas in formale" },
    text: {
      en: "Dressed up in Dallas — black gown, navy suit, golden hour under the trees",
      it: "In elegante a Dallas — abito nero, completo blu, ora d’oro sotto gli alberi",
    },
  },
  {
    photo: "/story/06-boston.jpg", width: 1024, height: 769, place: "boston", focus: "50% 42%",
    also: [{ photo: "/story/04-graduation.jpg", width: 1100, height: 735, focus: "32% 40%", caption: { en: "Summer 2022", it: "Estate 2022" } }],
    date: { en: "Summer 2022", it: "Estate 2022" },
    caption: { en: "Summer 2022", it: "Estate 2022" },
    text: {
      en: "Rosa comes to Boston for Ricky’s master’s graduation. She moves in as a “trial run”. Decides to stay 🥰",
      it: "Rosa viene a Boston per la laurea magistrale di Ricky. Si trasferisce da lui come “prova”. Decide di restare 🥰",
    },
  },
  {
    photo: "/story/italy-terrace.jpg", width: 682, height: 1024, place: "italy", focus: "50% 35%",
    fit: { lng: 16, lat: 52, spanDeg: 46 },
    highlight: ["Italy", "Finland"],
    morePlaces: ["helsinki"],
    date: { en: "May 2023", it: "Maggio 2023" },
    caption: { en: "May 2023", it: "Maggio 2023" },
    text: {
      en: "First of many summer trips around our birthdays to Italy & Finland! This was our equivalent of “hometown dates” in the Bachelor.",
      it: "Il primo di tanti viaggi estivi intorno ai nostri compleanni in Italia e Finlandia! Questo è stato il nostro equivalente degli “hometown dates” del Bachelor.",
    },
  },
  {
    photo: "/story/08-first-home.jpg", width: 1050, height: 1092, place: "boston", focus: "50% 12%",
    date: { en: "October 2023", it: "Ottobre 2023" },
    caption: { en: "October 2023", it: "Ottobre 2023" },
    text: {
      en: "We buy our first place together in Boston and start our real estate business together!",
      it: "Compriamo la nostra prima casa insieme a Boston e avviamo insieme la nostra attività immobiliare!",
    },
  },
  {
    photo: "/story/09-zion.jpg", width: 1400, height: 1054, place: "zion", focus: "50% 55%",
    also: [
      {
        photo: "/story/zion-narrows.jpg",
        width: 768,
        height: 1024,
        focus: "50% 40%",
        caption: { en: "The Narrows", it: "The Narrows" },
      },
      {
        photo: "/story/zion-atv.jpg",
        width: 1024,
        height: 770,
        focus: "45% 40%",
        caption: { en: "ATV ride", it: "Giro in quad" },
      },
    ],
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
    also: [
      {
        photo: "/story/costa-rica-arenal.jpg",
        width: 1024,
        height: 768,
        focus: "50% 40%",
        caption: { en: "Arenal Volcano", it: "Vulcano Arenal" },
      },
      {
        photo: "/story/costa-rica-rafting.jpg",
        width: 1024,
        height: 682,
        focus: "45% 45%",
        caption: { en: "Whitewater rafting", it: "Rafting" },
      },
      {
        photo: "/story/costa-rica-boat.jpg",
        width: 1024,
        height: 768,
        focus: "55% 40%",
        caption: { en: "Jungle river boat", it: "Barca sul fiume" },
      },
      {
        photo: "/story/costa-rica-la-fortuna.jpg",
        width: 768,
        height: 1024,
        focus: "50% 40%",
        caption: { en: "La Fortuna waterfall", it: "Cascata La Fortuna" },
      },
    ],
    date: { en: "Nov 2024", it: "Nov 2024" },
    caption: { en: "Nov 2024", it: "Nov 2024" },
    text: {
      en: "We go to Costa Rica for an adventure vacation",
      it: "Andiamo in Costa Rica per una vacanza d’avventura",
    },
  },
  {
    photo: "/story/florida-sunset.jpg", width: 768, height: 1024, place: "florida", focus: "50% 38%",
    date: { en: "Florida", it: "Florida" },
    caption: { en: "Florida sunset", it: "Tramonto in Florida" },
    text: {
      en: "Sunset beach selfie in Florida — palms and golden hour",
      it: "Selfie al tramonto in Florida — palme e ora d’oro",
    },
  },
  {
    photo: "/story/seattle-lake.jpg", width: 771, height: 1024, place: "seattle", focus: "50% 40%",
    also: [
      {
        photo: "/story/seattle-hike.jpg",
        width: 768,
        height: 1024,
        focus: "50% 35%",
        caption: { en: "Seattle hike", it: "Escursione a Seattle" },
      },
    ],
    date: { en: "Seattle", it: "Seattle" },
    caption: { en: "Seattle lakeside", it: "Lago a Seattle" },
    text: {
      en: "Dressed up by the lake in Seattle — then a mountain hike in the evergreens",
      it: "In elegante sul lago a Seattle — poi un’escursione tra gli sempreverdi",
    },
  },
  {
    photo: "/story/houston-nasa.jpg", width: 768, height: 1024, place: "houston", focus: "50% 38%",
    also: [
      {
        photo: "/story/houston-saturn-v.jpg",
        width: 771,
        height: 1024,
        focus: "55% 40%",
        caption: { en: "Saturn V", it: "Saturn V" },
      },
    ],
    date: { en: "Houston", it: "Houston" },
    caption: { en: "Space Center Houston", it: "Space Center Houston" },
    text: {
      en: "Space Center Houston — posing under the NASA meatball, then under the Saturn V engines",
      it: "Space Center Houston — posa sotto il logo NASA, poi sotto i motori del Saturn V",
    },
  },
  {
    photo: "/story/norway-segla.jpg", width: 682, height: 1024, place: "norway", focus: "50% 38%",
    highlight: ["Norway"],
    also: [
      {
        photo: "/story/norway-glacial-lake.jpg",
        width: 1024,
        height: 682,
        focus: "50% 45%",
        caption: { en: "Glacial lake", it: "Lago glaciale" },
      },
      {
        photo: "/story/norway-fjord-boat.jpg",
        width: 768,
        height: 1024,
        focus: "50% 35%",
        caption: { en: "Fjord boat", it: "Barca sul fiordo" },
      },
    ],
    date: { en: "Summer 2025", it: "Estate 2025" },
    caption: { en: "Segla, Senja", it: "Segla, Senja" },
    text: {
      en: "Senja: we hike Segla and stand under that knife-edge peak",
      it: "Senja: saliamo a Segla e restiamo sotto quella vetta a coltello",
    },
  },
  {
    photo: "/story/norway-beach.jpg", width: 1024, height: 682, place: "norway", focus: "50% 45%",
    highlight: ["Norway"],
    date: { en: "Summer 2025", it: "Estate 2025" },
    caption: { en: "Senja beach", it: "Spiaggia di Senja" },
    text: {
      en: "Survival suits on a white-sand beach under the midnight sun",
      it: "Tute di sopravvivenza su una spiaggia di sabbia bianca sotto il sole di mezzanotte",
    },
  },
  {
    photo: "/story/norway-summit.jpg", width: 1024, height: 768, place: "norway", focus: "50% 28%",
    highlight: ["Norway"],
    date: { en: "Summer 2025", it: "Estate 2025" },
    caption: { en: "Senja summit", it: "Vetta a Senja" },
    text: {
      en: "Summit selfie with the fjords stretched out below",
      it: "Selfie in vetta con i fiordi stesi sotto di noi",
    },
  },
  {
    photo: "/story/dubai-desert.jpg", width: 576, height: 1024, place: "dubai", focus: "50% 70%",
    highlight: ["United Arab Emirates"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Dubai desert", it: "Deserto di Dubai" },
    text: {
      en: "Sunset walk on the dunes outside Dubai",
      it: "Passeggiata al tramonto sulle dune fuori Dubai",
    },
  },
  {
    photo: "/story/dubai-burj-day.jpg", width: 771, height: 1024, place: "dubai", focus: "50% 40%",
    highlight: ["United Arab Emirates"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Burj Khalifa", it: "Burj Khalifa" },
    text: {
      en: "Daytime by the Burj Khalifa and the fountains",
      it: "Di giorno al Burj Khalifa e alle fontane",
    },
  },
  {
    photo: "/story/dubai-burj-night.jpg", width: 771, height: 1024, place: "dubai", focus: "45% 35%",
    highlight: ["United Arab Emirates"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Dubai night", it: "Dubai di notte" },
    text: {
      en: "Night balcony view with the Burj lit up behind us",
      it: "Vista dal balcone di notte con il Burj illuminato dietro di noi",
    },
  },
  {
    photo: "/story/oman-beach.jpg", width: 576, height: 1024, place: "oman", focus: "50% 58%",
    also: [
      {
        photo: "/story/oman-palms.jpg",
        width: 576,
        height: 1024,
        focus: "50% 40%",
        caption: { en: "Palm path", it: "Viale di palme" },
      },
    ],
    highlight: ["Oman"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Oman beach", it: "Spiaggia in Oman" },
    text: {
      en: "Hand in hand through the shallows at dusk on the Oman coast",
      it: "Mano nella mano nell’acqua bassa al crepuscolo sulla costa dell’Oman",
    },
  },
  {
    photo: "/story/philippines-beach.jpg", width: 771, height: 1024, place: "philippines", focus: "50% 40%",
    highlight: ["Philippines"],
    date: { en: "2025", it: "2025" },
    caption: { en: "El Nido beach", it: "Spiaggia di El Nido" },
    text: {
      en: "Arms up on an El Nido beach with limestone cliffs behind us",
      it: "Braccia alzate su una spiaggia di El Nido con le scogliere di calcare dietro di noi",
    },
  },
  {
    photo: "/story/philippines-viewpoint.jpg", width: 768, height: 1024, place: "philippines", focus: "50% 35%",
    highlight: ["Philippines"],
    date: { en: "2025", it: "2025" },
    caption: { en: "El Nido viewpoint", it: "Belvedere di El Nido" },
    text: {
      en: "Helmets on at an El Nido cliff viewpoint over the bay",
      it: "Caschi in testa al belvedere sulla baia di El Nido",
    },
  },
  {
    photo: "/story/philippines-canyoneering.jpg", width: 1024, height: 768, place: "philippines", focus: "50% 45%",
    highlight: ["Philippines"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Kawasan Falls", it: "Cascate di Kawasan" },
    text: {
      en: "Kawasan canyoneering — laughing in the waterfall splash",
      it: "Canyoneering a Kawasan — ridiamo sotto lo spruzzo della cascata",
    },
  },
  {
    photo: "/story/italy-amalfi.jpg", width: 1400, height: 1054, place: "italy", focus: "50% 55%",
    highlight: ["Italy"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Amalfi boat", it: "Barca ad Amalfi" },
    text: {
      en: "Boat day on the Amalfi coast with the town stacked up the cliff",
      it: "Giornata in barca sulla costiera amalfitana con il paese arrampicato sulla scogliera",
    },
  },
  {
    photo: "/story/italy-venice.jpg", width: 1050, height: 1400, place: "italy", focus: "50% 50%",
    highlight: ["Italy"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Venice gondola", it: "Gondola a Venezia" },
    text: {
      en: "Gondola selfie under the Rialto Bridge",
      it: "Selfie in gondola sotto il Ponte di Rialto",
    },
  },
  {
    photo: "/story/italy-ridge.jpg", width: 933, height: 1400, place: "italy", focus: "50% 60%",
    highlight: ["Italy"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Mountain ridge", it: "Cresta di montagna" },
    text: {
      en: "Holding hands on a rocky ridge with a sheer face behind us",
      it: "Mani intrecciate su una cresta rocciosa con una parete a picco dietro di noi",
    },
  },
  {
    photo: "/story/italy-bike.jpg", width: 768, height: 1024, place: "italy", focus: "45% 35%",
    highlight: ["Italy"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Dolomites bike path", it: "Ciclabile delle Dolomiti" },
    text: {
      en: "Bike-path selfie in the Dolomites — sunny hills and a long paved trail",
      it: "Selfie sulla ciclabile delle Dolomiti — colline al sole e una lunga pista asfaltata",
    },
  },
  {
    photo: "/story/italy-dolomites-lift.jpg", width: 682, height: 1024, place: "italy", focus: "50% 38%",
    highlight: ["Italy"],
    date: { en: "2025", it: "2025" },
    caption: { en: "Dolomites lift", it: "Sollevamento in Dolomiti" },
    text: {
      en: "Lift and kiss on a Dolomites ridge with the peak behind us",
      it: "Sollevamento e bacio su una cresta delle Dolomiti con la cima alle spalle",
    },
  },
  {
    photo: "/story/finland-helsinki.jpg", width: 1054, height: 1400, place: "helsinki", focus: "50% 40%",
    highlight: ["Finland"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Helsinki Cathedral", it: "Cattedrale di Helsinki" },
    text: {
      en: "Selfie on the cathedral steps with the Helsinki sign behind us",
      it: "Selfie sui gradini della cattedrale con il cartello Helsinki dietro di noi",
    },
  },
  {
    photo: "/story/finland-jetski.jpg", width: 1050, height: 1400, place: "helsinki", focus: "40% 50%",
    highlight: ["Finland"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Finland jet ski", it: "Jet ski in Finlandia" },
    text: {
      en: "Jet-ski selfie on open Finnish water",
      it: "Selfie in jet ski sulle acque aperte finlandesi",
    },
  },
  {
    photo: "/story/finland-suomenlinna.jpg", width: 1024, height: 768, place: "helsinki", focus: "45% 40%",
    highlight: ["Finland"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Suomenlinna cafe", it: "Caffè a Suomenlinna" },
    text: {
      en: "Cafe selfie at Suomenlinna with Vesikko across the water",
      it: "Selfie al caffè di Suomenlinna con il Vesikko dall’altra parte dell’acqua",
    },
  },
  {
    photo: "/story/finland-tampere.jpg", width: 1024, height: 768, place: "helsinki", focus: "50% 40%",
    highlight: ["Finland"],
    date: { en: "Summer", it: "Estate" },
    caption: { en: "Tampere", it: "Tampere" },
    text: {
      en: "Selfie at the Tampere Finland sign in the town square",
      it: "Selfie al cartello Tampere Finland in piazza",
    },
  },
  {
    photo: "/story/engagement-park.jpg", width: 683, height: 1024, place: "boston", focus: "50% 40%",
    date: { en: "October 2025", it: "Ottobre 2025" },
    caption: { en: "October 2025", it: "Ottobre 2025" },
    text: {
      en: "The engagement in Boston Common! Ricky plans a surprise engagement party and brunch😍",
      it: "Il fidanzamento a Boston Common! Ricky organizza a sorpresa una festa di fidanzamento e un brunch😍",
    },
  },
  {
    photo: "/story/12-new-york.jpg", width: 768, height: 1024, place: "new-york", focus: "50% 28%",
    date: { en: "June 2026", it: "Giugno 2026" },
    caption: { en: "June 2026", it: "Giugno 2026" },
    text: {
      en: "We move to NYC together to begin a new chapter!",
      it: "Ci trasferiamo insieme a New York per iniziare un nuovo capitolo!",
    },
  },
];

/** Six story beats on the Our Story page reel (same copy as TIMELINE; engagement uses color while globe keeps park B&W). */
const STORY_REEL_PHOTOS = [
  "/story/01-san-francisco.jpg", // when we met
  "/story/03-los-angeles.jpg", // LA trip
  "/story/06-boston.jpg", // moving to Boston
  "/story/08-first-home.jpg", // buying first place
  "/story/engagement.jpg", // engagement (color; TIMELINE primary stays engagement-park for Boston globe)
  "/story/12-new-york.jpg", // move to NY
] as const;

/** TIMELINE photo that owns the engagement beat when the reel shows a different (color) frame. */
const STORY_REEL_PHOTO_ALIASES: Partial<Record<(typeof STORY_REEL_PHOTOS)[number], string>> = {
  "/story/engagement.jpg": "/story/engagement-park.jpg",
};

/**
 * Reel-only object-position overrides (5:4 landscape crop on sm+).
 * Used when the reel photo differs from the TIMELINE primary, or when polaroid focus is wrong for the strip.
 */
const STORY_REEL_FOCUS: Partial<Record<(typeof STORY_REEL_PHOTOS)[number], string>> = {
  // Color engagement: faces ~40–48%, ring ~55%; park B&W focus stays on TIMELINE.
  "/story/engagement.jpg": "50% 55%",
  // Polaroid keeps top-weighted focus; 5:4 reel centers eyes/house peak after pad crop.
  "/story/08-first-home.jpg": "50% 28%",
};

export const STORY_REEL: StoryMoment[] = STORY_REEL_PHOTOS.map((photo) => {
  const lookup = STORY_REEL_PHOTO_ALIASES[photo] ?? photo;
  const moment = TIMELINE.find((m) => m.photo === lookup);
  if (!moment) throw new Error(`STORY_REEL missing timeline photo: ${lookup}`);
  const focus = STORY_REEL_FOCUS[photo] ?? moment.focus;
  if (photo === moment.photo && focus === moment.focus) return moment;
  return { ...moment, photo, focus };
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

/** Flat photo list for a pin (each TIMELINE moment + its also[] prints), for globe paging. */
export function photosForPlace(id: PlaceId): Pick<StoryMoment, "photo" | "focus" | "caption" | "width" | "height">[] {
  const seen = new Set<string>();
  const out: Pick<StoryMoment, "photo" | "focus" | "caption" | "width" | "height">[] = [];
  for (const m of momentsForPlace(id)) {
    const entries: typeof out = [
      { photo: m.photo, focus: m.focus, caption: m.caption, width: m.width, height: m.height },
      ...(m.also ?? []).map((a) => ({
        photo: a.photo,
        focus: a.focus,
        caption: a.caption,
        width: a.width,
        height: a.height,
      })),
    ];
    for (const e of entries) {
      if (seen.has(e.photo)) continue;
      seen.add(e.photo);
      out.push(e);
    }
  }
  return out;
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
