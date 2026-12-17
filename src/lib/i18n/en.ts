// 17Dec2026 - Used Composer via Cursor to add trailing periods on Bologna guide place descriptions
// 17Dec2026 - Used Composer via Cursor to swap Piccola Baita Ricky-sent-you note for wedding owner meet
// 17Dec2026 - Used Composer via Cursor to add Delizie Bolognesi gelato copy
// 17Dec2026 - Used Composer via Cursor to add Sardinia event-card "details here" Notion link label
// 17Dec2026 - Used Composer via Cursor to set Sardinia details link copy to "Details here!"
// 17Dec2026 - Used Composer via Cursor to link Sardinia FAQ to /sardegna and urge early booking
// 17Dec2026 - Used Composer via Cursor to set RSVP form fallback pill to "Not loading? Open form"
// 17Dec2026 - Used Composer via Cursor to update Fantoni restaurant description
// 17Dec2026 - Used Composer via Cursor to add Trattoria Fantoni restaurant copy
// 22Oct2026 - Used Composer via Cursor to add homepage dateShort/city copy keys
// 22Oct2026 - Used Composer via Cursor to remove gallery nav i18n key
// 22Oct2026 - Used Composer via Cursor to rename Reverse Registry labels to Registry
// 28Nov2026 - Used Claude Code to rewrite the Bologna guide copy (restaurants, gelato, sights, foods)
// 30Nov2026 - Used Claude Code to add the FAQ page copy
// 10Dec2026 - Used Composer via Cursor to drop dress-code her/him body copy for collage
// 11Dec2026 - Used Composer via Cursor to restore dress-code copy; rename ceremony to Summer formal
// 11Dec2026 - Used Composer via Cursor to rename one-day guide CTA to "Only have one day"
// 11Dec2026 - Used Composer via Cursor to end oneDay.cta with question mark
// 11Dec2026 - Used Composer via Cursor to set Hotel Touring note with mailto link
// 11Dec2026 - Used Composer via Cursor to rename venue to Palazzo Strazzaroli
// 11Dec2026 - Used Composer via Cursor to add calendar-title emojis for welcome and Sardinia
// 11Dec2026 - Used Composer via Cursor to replace parking-confirm FAQ copy with ample venue parking
// 11Dec2026 - Used Composer via Cursor to remove details-coming-soon copy
// 11Dec2026 - Used Composer via Cursor to restore original for-her/for-him dress-code copy from f60a378
// 16Dec2026 - Used Composer via Cursor to add San Luca portico uphill walk time in one-day note
// 16Dec2026 - Used Composer via Cursor to shorten home RSVP reminder script to RSVP
// 16Dec2026 - Used Composer via Cursor to restore Don't forget to RSVP closing script
// 11Dec2026 - Used Composer via Cursor to set welcome-party description to cocktails and gelato
// 11Dec2026 - Used Composer via Cursor to add ourStory.ourAdventures copy for globe intro title
// 11Dec2026 - Used Composer via Cursor to lowercase Our story display titles
// 16Dec2026 - Used Composer via Cursor to update hotels Details, Formal dress, itinerary, FAQ, foods removal
// 16Dec2026 - Used Composer via Cursor to swap Touring note to room block wording
// 16Dec2026 - Used Composer via Cursor to remove Touring room-block note from hotel card
// 16Dec2026 - Used Composer via Cursor to add oneDay.dinnerOr (or) for dinner alternatives
// 16Dec2026 - Used Composer via Cursor to drop book-ahead from oneDay dinner notes (diana, santa)
// 16Dec2026 - Used Composer via Cursor to sync Guide sightseeing pop-ups with one-day itinerary notes
// 16Dec2026 - Used Composer via Cursor to capitalize Learned/Fat/Red in Bologna guide + Learned in story milestone
// 16Dec2026 - Used Composer via Cursor to flip Our Story pretext to Rosa & Riccardo
// 17Dec2026 - Used Composer via Cursor to drop ourStory.riccardoRosa eyebrow copy
// 16Dec2026 - Used Composer via Cursor to set FAQ celebration start to 5:00 PM
// 17Dec2026 - Used Composer via Cursor to update FAQ transportation answer for Saturday shuttle details
// 17Dec2026 - Used Composer via Cursor to refresh hotels intro, Touring note, and Details copy
// 17Dec2026 - Used Composer via Cursor to note transport FAQ details shared via email
// 17Dec2026 - Used Composer via Cursor to add restaurant Quick eats / Full meal group labels
// 17Dec2026 - Used Composer via Cursor to regroup restaurants: Best for lunch / dinner / Anytime
// 17Dec2026 - Used Composer via Cursor to add via email to hotels intro transport note
// 17Dec2026 - Used Composer via Cursor to add pick-your-own map pin labels + mapUnavailable
// 17Dec2026 - Used Composer via Cursor to capitalize FAQ Cocktail Attire
// 17Dec2026 - Used Composer via Cursor to note kids entertainment planned on wedding day
// 17Dec2026 - Used Composer via Cursor to drop since 1909 from Diana restaurant blurb

import {
  HOTEL_TOURING_MAILTO,
  HOTEL_TOURING_PHONE_HREF,
  HOTEL_TOURING_WHATSAPP_HREF,
} from "@/lib/hotels";

/** One FAQ entry: answer paragraphs, plus an optional link under them. */
export type FaqItem = { q: string; a: string[]; link?: { label: string; href: string } };

/** Optional inline link inside a hotel card note (label must appear in `note`). */
export type HotelNoteLink = { label: string; href: string };

/** Optional mid-sentence link inside an itinerary stop note. */
export type StopNoteLink = { label: string; href: string };

/** Guide place copy; optional mid-sentence link (e.g. Archiginnasio book online). */
export type PlaceCopy = {
  name?: string;
  area: string;
  description: string;
  descriptionLink?: StopNoteLink;
  descriptionAfter?: string;
};

const en = {
  nav: {
    home: "Home",
    events: "Events",
    hotels: "Hotels",
    bolognaGuide: "Bologna Guide",
    ourStory: "Our story",
    reverseRegistry: "Registry",
    faq: "FAQ",
    rsvp: "RSVP",
    toggleMenu: "Toggle menu",
  },

  footer: {
    summerBologna: "Summer 2027 · Bologna, Italy",
    madeWithLove: "Made with love",
  },

  home: {
    summerBologna: "June 19, 2027 \u00A0·\u00A0 Bologna, Italy",
    wedding: "Wedding",
    dateShort: "June 19 2027",
    city: "Bologna",
    muteMusic: "Mute music",
    scrollDown: "Scroll down",
    rsvpReminder: "Don't forget to",
    unmuteMusic: "Unmute music",
  },

  saveTheDate: {
    tapSeal: "Tap the seal to open",
    summerBologna: "June 19, 2027 \u00A0·\u00A0 Bologna, Italy",
    date: "June 19, 2027",
    location: "Bologna, Italy",
    heroBody: "Save the date",
    addToCalendar: "Add to Calendar",
    googleCalendar: "Google Calendar",
    appleCalendar: "Apple Calendar",
    getFormalInvite: "Get your invite",
    countingDown: "Countdown to the big day!",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    untilCelebrate: "",
    inviteModalTitle:
      "Share your details so we can send you a formal invite by mail 💌",
  },

  guestForm: {
    title: "Please share your details so we can\nsend you a formal invite by mail 💌",
    subtitle:
      "so we can send you a formal invite 💌",
    name: "Full Name",
    email: "Email",
    address: "Mailing Address",
    namePlaceholder: "First & Last Name",
    emailPlaceholder: "your@email.com",
    addressPlaceholder: "Start typing your address...",
    submit: "Submit",
    submitting: "Submitting...",
    successTitle: "Thank you",
    successMessageLine1:
      "We have your details now! Stay tuned for a formal invitation in the mail.",
    successMessageLine2: "We hope to see you in Bologna!",
    duplicateTitle: "Already Received!",
    duplicateMessage:
      "We already have your information on file \u2014 no need to submit again.",
    errorMessage: "Something went wrong. Please try again.",
    required: "Please fill out this field 😊",
    invalidEmail: "Please enter a valid email address",
  },

  ourStory: {
    ourStory: "Our story",
    ourAdventures: "Our adventures",
    subtitle: "The moments that brought us here",
    cta: "Read our story",
    milestones: [
      {
        year: "2018",
        title: "How We Met",
        description:
          "A chance encounter that changed everything. What started as a conversation turned into hours of talking, and then into something neither of us expected.",
      },
      {
        year: "2019",
        title: "First Adventures",
        description:
          "Our first trips together — discovering new places, new flavors, and a shared love for exploring the unknown. Every journey deepened what we knew from the start.",
      },
      {
        year: "2020",
        title: "Through It All",
        description:
          "A year that tested the world — and brought us closer. We Learned that home isn't a place, it's a person.",
      },
      {
        year: "2021",
        title: "Moving to Boston",
        description:
          "A bold leap together across the Atlantic. New city, new chapter, same feeling of being exactly where we're meant to be — side by side.",
      },
      {
        year: "2023",
        title: "Building Our Life",
        description:
          "From exploring New England to finding our rhythm in the city, we built a life filled with dinner parties, weekend escapes, and everyday magic.",
      },
      {
        year: "2026",
        title: "The Engagement",
        description:
          "The question that had the most obvious answer. A moment of pure joy, years in the making, and the beginning of our next great adventure.",
      },
      {
        year: "2027",
        title: "Bologna",
        description:
          "And now, we celebrate — in the city that captures everything we love. Great food, warmth, beauty, and the people closest to our hearts.",
      },
    ],
    quote:
      "\u201CIn all the world, there is no heart for me like yours.\u201D",
    quoteAuthor: "— Maya Angelou",
  },

  rsvpPage: {
    fallback: "Not loading? Open form",
  },

  events: {
    eyebrow: "June 18–24, 2027",
    title: "Event Details",
    addToCalendar: "Add to calendar",
    googleCalendar: "Google Calendar",
    appleOutlook: "Apple / Outlook",
    mapUnavailable: "The map couldn't load. Tap the venue to open it in Google Maps.",
    dressCodeIdeas: "Outfit ideas",
    back: "Back",
    forHer: "For her",
    forHim: "For him",
    inspo: {
      welcome: {
        title: "Cocktail Attire",
        her: "A cocktail or midi dress, a chic jumpsuit, or dressy separates.",
        him: "A suit, or a blazer with tailored trousers. Breathable fabrics like linen recommended. Tie optional.",
        tip: "",
      },
      ceremony: {
        title: "Formal",
        her: "A floor-length gown, or an elegant midi or cocktail dress. Block heels or wedges are your friend on the lawn, and bring a light layer for later.",
        him: "A suit, or a blazer with tailored trousers. Breathable fabrics like linen recommended. Tie optional.",
        tip: "",
      },
    } as Record<string, { title: string; her: string; him: string; tip: string }>,
    list: {
      welcome: {
        name: "Welcome Party",
        description: "An evening in the heart of Bologna to welcome everyone with cocktails and gelato.",
        when: "Friday, June 18",
        venue: "Palazzo Strazzaroli, Bologna",
        dressCode: "Dress code: Cocktail Attire",
        calendarTitle: "Rosa & Riccardo: Welcome Party 🥂",
      },
      ceremony: {
        name: "Wedding Celebration",
        description: "A relaxed garden party in a historic villa with all our favorite people.",
        when: "Saturday, June 19 · 4:30 PM",
        venue: "Villa Benni, Bologna",
        dressCode: "Dress code: Formal",
        calendarTitle: "Rosa & Riccardo's Wedding 💍",
      },
      sardinia: {
        name: "Post-Wedding Adventure",
        description: "A few days by the sea in Sardinia for anyone who wants to keep the party going.",
        when: "Monday–Thursday, June 21–24",
        venue: "Sardinia",
        dressCode: "",
        calendarTitle: "Rosa & Riccardo: Sardinia 🏖️",
        detailsLink: "Details here!",
      },
    } as Record<
      string,
      {
        name: string;
        description: string;
        when: string;
        venue: string;
        dressCode: string;
        calendarTitle: string;
        detailsLink?: string;
      }
    >,
  },

  hotels: {
    eyebrow: "Where to Stay",
    title: "Hotels",
    intro:
      "Here are a few hotels we recommend in the heart of Bologna, all within a 5-minute walk of our wedding shuttle pickup point at Piazza Galvani. Feel free to explore other options in the historic center as well. We’ll share more transportation details via email closer to the wedding.",
    averagePrice: "Average price",
    book: "Website",
    details: "Details",
    photoBy: "Photo:",
    openInMaps: "Open in Google Maps",
    mapLabel: "Map of the hotels, with bride and groom hotel and shuttle pickup marked",
    centro: "Recommended area",
    pinBrideGroom: "Bride and groom hotel",
    pinShuttle: "Shuttle pickup",
    mapUnavailable: "The map couldn't load. Browse the hotels above, or open Google Maps for Piazza Galvani.",
    pickTitle: "Pick your own",
    pickNote: "We recommend staying in the historic center (Centro Storico)",
    list: {
      touring: {
        area: "Via de' Mattuiani · near San Domenico",
        note: "The bride and groom will be staying here!",
        details: [
          "The bride and groom will be staying here! ❤️ We’ve also reserved a limited room block for the wedding weekend.",
          "To book, please email the hotel directly and mention Rosa & Riccardo’s wedding. Include your full name, dates, number of guests and preferred room type.",
          "You can also reach them at +39 051 584305 (phone) or +39 350 0251251 (WhatsApp).",
          "Please book by March 31 2027. Rooms are limited and available on a first-come, first-served basis. The hotel will share a secure payment link and payment is due by May 18, 2027.",
        ],
        detailsEmailLabel: "email",
        detailsMailto: HOTEL_TOURING_MAILTO,
        detailsLinks: [
          { label: "+39 051 584305", href: HOTEL_TOURING_PHONE_HREF },
          { label: "+39 350 0251251", href: HOTEL_TOURING_WHATSAPP_HREF },
        ],
      },
      brun: { area: "Piazza Galilei · steps from Piazza Maggiore" },
      cavour: { area: "Via Goito · just off Via Indipendenza" },
    } as Record<
      string,
      {
        area: string;
        note?: string;
        noteLink?: HotelNoteLink;
        details?: string[];
        detailsEmailLabel?: string;
        detailsMailto?: string;
        detailsLinks?: HotelNoteLink[];
      }
    >,
  },

  bolognaGuide: {
    eyebrow: "A Guide to",
    bologna: "Bologna",
    subtitle:
      "La Dotta, La Grassa, La Rossa: the Learned, the Fat, the Red.",
    history: [
      "Bologna is home to the oldest university in continuous operation in the Western world, founded in 1088. Scholars came from all over Europe to study here, which earned the city its first nickname, La Dotta: the Learned.",
      "By the 1200s nearly a hundred tower houses rose over its streets. About twenty still stand, led by the leaning Asinelli and Garisenda. The terracotta rooftops and brick palazzi make it La Rossa, and a kitchen that gave the world tortellini, ragù and mortadella makes it La Grassa.",
      "Its more than 60 km of porticoes, a UNESCO World Heritage Site since 2021, keep the city shaded in summer and dry in winter. It's a place made for walking slowly and eating well.",
    ],
    filterAll: "All",
    categories: {
      restaurants: "Restaurants",
      gelato: "Gelato",
      sights: "Sightseeing",
    } as Record<string, string>,
    restaurantGroups: {
      lunch: "Best for lunch",
      dinner: "Best for dinner",
      anytime: "Anytime",
    } as Record<string, string>,
    categoryIntros: {
      restaurants: "Where we'd take you for dinner. Book ahead, especially on weekends.",
      gelato: "Bologna takes gelato seriously. Try a cream flavor at each and pick a favorite.",
      sights: "All walkable from the center, except San Luca, which is a beautiful uphill walk.",
    } as Record<string, string>,
    places: {
      orsa: { area: "University quarter", description: "A lively student-quarter osteria with shared tables. Go for the tagliatelle al ragù." },
      santa: { area: "Via Urbana", description: "A warm, family-run trattoria loved for its handmade pasta and classic Bolognese cooking." },
      diana: { area: "Via Volturno", description: "Old-school elegance: white tablecloths, the bollito cart and perfect tortellini in brodo." },
      pescherie: { area: "Quadrilatero", description: "The old market lanes, packed with salumerie and wine bars. Grab a board of mortadella and a glass outside." },
      "piccola-baita": { area: "Via Saragozza", description: "A much-loved neighborhood deli on Via Saragozza, on the way to San Luca. Meet the owner at the wedding." },
      "borgo-delle-erbe": { area: "Via Ugo Bassi", description: "Get away from the heat and grab a bite in this indoor market." },
      "bottega-portici": { area: "Piazza di Porta Ravegnana", description: "Bologna fast-food, terrace with a view upstairs." },
      "da-me-nella-torre": { area: "Corte de' Galluzzi", description: "A trattoria in the Galluzzi tower." },
      "le-stanze": { area: "Via del Borgo di San Pietro", description: "Cocktails under Renaissance frescoes in a former chapel." },
      fantoni: { area: "Via del Pratello", description: "Classic trattoria with checkered cloths and handmade pasta." },
      "vecchia-stalla": { area: "Via Santo Stefano", description: "Rosa's favorite! Small cremeria with rich, creamy flavors. Perfect after a walk around Santo Stefano." },
      "delizie-bolognesi": { area: "Via Riva di Reno", description: "Artisan gelato on Via Riva di Reno — creamy classics and inventive scoops, worth the short walk from the center." },
      cavour: { area: "Piazza Cavour", description: "Elegant gelato under the porticoes. Their cream flavors are some of the best in town." },
      gianni: { area: "Via San Vitale", description: "A Bologna classic by the Two Towers, known for indulgent flavors like Crema Gianni." },
      "piazza-maggiore": {
        area: "City center",
        description:
          "The heart of Bologna, framed by the vast, unfinished facade of San Petronio. Start with a cappuccino on the piazza, then step inside to see its giant meridian line.",
      },
      nettuno: {
        area: "Piazza del Nettuno",
        description:
          "Giambologna's 16th-century Neptune fountain, just off Piazza Maggiore — the city's favorite meeting point. Next door, whisper into a corner of the Voltone del Podestà and you'll be heard across the arch.",
      },
      salaborsa: { area: "Piazza del Nettuno", description: "The city library in the old stock exchange. Virtus Bologna used to play basketball here, and through the glass floor you can see the ruins of Roman Bononia below." },
      archiginnasio: {
        area: "Piazza Galvani",
        description: "The university's first permanent seat, its walls covered in coats of arms. Get a tour or walk in. ",
        descriptionLink: {
          label: "Book online",
          href: "https://www.bolognawelcome.com/en/experiences/331861/Palazzo-dell-Archiginnasio-and-Teatro-Anatomico---Guided-or-audio-guided-tour",
        },
        descriptionAfter: " to see the carved wooden anatomy theater.",
      },
      "due-torri": {
        area: "Porta Ravegnana",
        description:
          "The leaning Asinelli and Garisenda towers, Bologna's medieval skyline. Fine to look and take photos — you can't go up anymore. Garisenda is under restoration.",
      },
      "santo-stefano": {
        area: "Piazza Santo Stefano",
        description:
          "Step inside the \"Seven Churches\": a maze of chapels and cloisters on one of the city's prettiest squares. Allow about 45 minutes.",
      },
      "giardini-margherita": { area: "Viale Gozzadini", description: "Bologna's favorite park: shady lawns, a small lake and summer kiosks. Perfect for a lazy afternoon." },
      "san-luca": {
        area: "Colle della Guardia",
        description:
          "The hilltop sanctuary watching over the city. Ride the San Luca Express trenino from Piazza Galvani (or walk the world's longest portico uphill — about 1 hour 15 minutes). Worth it for the view and the golden light.",
      },
      portici: { area: "Throughout the city", description: "Over 60 km of arcaded walkways, a UNESCO World Heritage Site. Follow them from the center all the way up to San Luca, or admire them throughout the Centro Storico." },
    } as Record<string, PlaceCopy>,
    openInMaps: "Open in Google Maps",
    saveList: "Save the whole list to Google Maps",
    mapLabel: "Map of our Bologna recommendations",
    mapUnavailable: "The map couldn't load. Every place still opens in Google Maps.",
    oneDay: {
      title: "Bologna in One Day",
      intro: "Only have one day to experience Bologna? Here's our recommended itinerary.",
      cta: "Only have one day?",
      ctaHint: "Here's our recommended itinerary",
      walk: "Walk it in Google Maps",
      dinnerOr: "or",
      sections: { morning: "Morning", lunch: "Lunch", afternoon: "Afternoon", aperitivo: "Aperitivo", dinner: "Dinner" } as Record<string, string>,
      stops: {
        "piazza-maggiore": { note: "The heart of Bologna. Start with a cappuccino on the piazza, then step inside San Petronio to see its giant meridian line." },
        nettuno: {
          note: "Just next to Piazza Maggiore, take a look at the 16th-century Neptune fountain, the city's favorite meeting point. Next door, whisper into a corner of the Voltone del Podestà and you'll be heard across the arch.",
        },
        archiginnasio: {
          note: "The university's first permanent home, its walls covered in coats of arms. Get a tour or walk in. ",
          noteLink: {
            label: "Book online",
            href: "https://www.bolognawelcome.com/en/experiences/331861/Palazzo-dell-Archiginnasio-and-Teatro-Anatomico---Guided-or-audio-guided-tour",
          },
          noteAfter: " to see the carved wooden anatomy theater.",
        },
        pescherie: { note: "Lunch in the old market lanes of the Quadrilatero: a board of mortadella, tigelle and a glass of Pignoletto at an outdoor table." },
        "due-torri": {
          note: "The leaning Asinelli and Garisenda towers, Bologna's medieval skyline. Fine to look and take photos — you can't go up anymore.",
        },
        "santo-stefano": {
          note: "Step inside the \"Seven Churches\": a maze of chapels and cloisters on one of the city's prettiest squares. Allow about 45 minutes.",
        },
        "vecchia-stalla": { note: "Your gelato break, a few doors down the same street: a small cremeria with rich, creamy flavors." },
        "san-luca": {
          note: "Ride the San Luca Express trenino from Piazza Galvani up to the hilltop sanctuary (or walk the portico uphill — about 1 hour 15 minutes). Catch the golden light, then ride back down to Piazza Galvani for aperitivo.",
        },
        "le-stanze": { note: "Cocktails under Renaissance frescoes in a former chapel, before dinner." },
        diana: { note: "Old-school elegance and white tablecloths." },
        santa: { note: "Warm family-run trattoria." },
      } as Record<string, { note: string; noteLink?: StopNoteLink; noteAfter?: string }>,
    },
  },

  reverseRegistry: {
    reverseRegistry: "Registry",
    title: "The Things We\u2019ll Finally Do",
    subtitle:
      "Instead of buying things for the couple, choose from a list of experiences to do for yourself — and commit to actually doing them. You can also add your own ideas.",
    browseActivities: "Browse Activities",
    liveFeed: "Live Feed",
    aDifferentKind: "A Different Kind of Gift",
    howItWorks: "How It Works",
    steps: [
      {
        step: "01",
        title: "Choose",
        description:
          "Browse our curated list of experiences — from cooking classes to skydiving — or add your own custom activity.",
      },
      {
        step: "02",
        title: "Commit",
        description:
          "Select the activities you want to do and make a commitment. We\u2019ll remind you every 6 months to follow through.",
      },
      {
        step: "03",
        title: "Share",
        description:
          "Complete the activity and submit a photo. Your experience appears on the live feed for everyone to see.",
      },
    ],
    quote:
      "\u201CThe greatest gift you can give someone is your time.\u201D",
    exploreActivities: "Explore Activities \u2192",
  },

  activities: {
    reverseRegistry: "Registry",
    chooseYourAdventure: "Choose Your Adventure",
    commit: "Commit \u2192",
    yourIdea: "Your Idea",
    addCustomActivity: "Add a Custom Activity",
    addCustomDescription:
      "Have something else in mind? Add your own experience below.",
    activityName: "Activity Name",
    description: "Description",
    estimatedCost: "Estimated Cost",
    placeholders: {
      activityName: "e.g. Learn to surf",
      description: "Tell us about it...",
      cost: "e.g. $100 \u2013 $200",
      name: "First & Last Name",
      email: "your@email.com",
    },
    commitToThis: "Commit to This",
    commitTo: "Commit to",
    yourName: "Your Name",
    email: "Email",
    submitting: "Submitting...",
    iCommit: "I Commit",
    cancel: "Cancel",
    keepPrivate: "Keep my commitment private",
    privateHint: "Your name won\u2019t appear on the live feed",
    committed: "You\u2019re Committed!",
    committedMessage:
      "We\u2019ll send you a confirmation email and remind you every 6 months. Now go make it happen!",
    close: "Close",
    errorMessage: "Something went wrong. Please try again.",
    activityList: [
      {
        id: "cooking",
        name: "Cooking Class",
        description:
          "Learn to make fresh pasta, sauces, or a full Italian meal with a hands-on class.",
        costRange: "$50 \u2013 $150",
        icon: "\uD83C\uDF5D",
      },
      {
        id: "skydiving",
        name: "Skydiving Experience",
        description:
          "Take the leap — literally. A tandem skydive to remember for a lifetime.",
        costRange: "$200 \u2013 $400",
        icon: "\uD83E\uDE82",
      },
      {
        id: "weekend-trip",
        name: "Weekend Trip",
        description:
          "Plan a weekend getaway somewhere you've always wanted to visit.",
        costRange: "$300 \u2013 $800",
        icon: "\u2708\uFE0F",
      },
      {
        id: "language",
        name: "Language Class",
        description:
          "Start learning a new language — take the first level of a course.",
        costRange: "$100 \u2013 $300",
        icon: "\uD83D\uDCDA",
      },
      {
        id: "balloon",
        name: "Hot Air Balloon Ride",
        description:
          "Float above the world at sunrise. A magical, once-in-a-lifetime experience.",
        costRange: "$250 \u2013 $500",
        icon: "\uD83C\uDF88",
      },
      {
        id: "scuba",
        name: "Scuba Diving Certification",
        description:
          "Get certified and explore the underwater world. PADI Open Water is just the start.",
        costRange: "$400 \u2013 $700",
        icon: "\uD83E\uDD3F",
      },
      {
        id: "pottery",
        name: "Pottery Workshop",
        description:
          "Get your hands dirty and create something beautiful from clay.",
        costRange: "$60 \u2013 $200",
        icon: "\uD83C\uDFFA",
      },
      {
        id: "wellness",
        name: "Weekend Wellness Retreat",
        description:
          "A weekend of yoga, meditation, and deep relaxation. You deserve it.",
        costRange: "$300 \u2013 $600",
        icon: "\uD83E\uDDD8",
      },
    ],
  },

  feed: {
    liveFeed: "Live Feed",
    guestAdventures: "Guest Adventures",
    seeWhat: "See what other guests have committed to",
    loading: "Loading adventures...",
    noAdventures: "No Adventures Yet",
    beFirst: "Be the first to commit to an experience!",
    browseActivities: "Browse Activities",
    committed: "Committed",
    anonymous: "Anonymous",
    completedActivity: "Completed an Activity?",
    shareExperience: "Share Your Experience",
    shareDescription:
      "Submit a photo and a short message about your adventure.",
    uploadPhoto: "Upload Photo",
    timeAgo: {
      justNow: "just now",
      mAgo: "m ago",
      hAgo: "h ago",
      dAgo: "d ago",
      moAgo: "mo ago",
    },
    completed: "Completed",
    upload: {
      title: "Share Your Experience",
      enterNameOrEmail: "Enter your name or email",
      placeholder: "Name or email",
      findCommitments: "Find My Commitments",
      searching: "Searching...",
      noCommitments: "No commitments found. Try your full name or email.",
      selectCommitment: "Which activity did you complete?",
      addPhoto: "Add a Photo (optional)",
      dragOrClick: "Drag a photo here or click to browse",
      uploading: "Submitting...",
      submit: "I Did It!",
      success: "Well Done!",
      successMessage: "Your experience is now visible on the feed.",
      error: "Something went wrong. Please try again.",
      close: "Close",
      back: "Back",
      maxSize: "Max 10 MB",
    },
  },

  faq: {
    eyebrow: "Good to Know",
    title: "Questions & Answers",
    items: [
      {
        q: "When do I need to RSVP by?",
        a: ["Please RSVP by February 1st, 2027."],
        link: { label: "RSVP", href: "/rsvp" },
      },
      {
        q: "What is the dress code?",
        a: [
          "Welcome Party (Friday): Cocktail Attire.",
          "Wedding Celebration (Saturday): Formal.",
        ],
      },
      {
        q: "Can I bring my kids?",
        a: ["Yes! Make sure they are on your RSVP. We'll have some entertainment planned on the wedding day."],
      },
      {
        q: "How do I get to Bologna?",
        a: [
          "By plane: Bologna's Guglielmo Marconi Airport (BLQ) is the closest. The Marconi Express shuttle train reaches Bologna Centrale station in about 7 minutes, and a taxi to the center takes about 20.",
          "By train: Bologna is a high-speed rail hub. It's about 35 minutes from Florence, 1 hour from Milan, 1.5 hours from Venice and 2 hours from Rome, so flying into any of those cities works too.",
        ],
      },
      {
        q: "Will transportation be provided to the wedding?",
        a: ["Transportation to Villa Benni will be provided on Saturday. We'll share your designated departure time and pickup location via email closer to the wedding."],
      },
      {
        q: "How do we get around Bologna?",
        a: ["The center is very walkable. For longer trips, buses and trams are easy to use, and you can pay with a contactless card. If you need a taxi, we suggest downloading the BTaxi app to call one (please note Uber is not available)."],
      },
      {
        q: "Do you have a registry?",
        a: ["We don't have one. Your presence is the greatest gift of all. If you can, please also consider coming along for the adventure in Sardinia!"],
      },
      {
        q: "What are the details for Sardinia?",
        a: [
          "From Monday, June 21 to Thursday, June 24, we'll spend a few days by the sea in Sardinia with anyone who wants to join. Please help us plan by submitting your RSVP as soon as you can and booking early!",
        ],
        link: { label: "Details here!", href: "/sardegna" },
      },
      {
        q: "What time should we arrive at the ceremony?",
        a: ["Please plan to arrive at 4:30pm. If you're taking the shuttle, we'll share the departure times so you arrive with time to spare."],
      },
      {
        q: "Will there be vegetarian or other dietary options?",
        a: ["Of course! Please share your dietary needs in your RSVP."],
      },
      {
        q: "What will the weather be like?",
        a: ["Bologna in June is warm and usually sunny 🤞, with afternoons often around 28–32°C (82–90°F) and pleasant evenings. Breathable fabrics, sunglasses and a light layer for later are a good idea."],
      },
      {
        q: "Can I drive to the wedding venue?",
        a: [
          "Yes, you can. Villa Benni is at Via Saragozza 210, just outside the historic center at the foot of the hills. There is ample parking at the venue.",
          "If you rent a car, note that Bologna's historic center is a limited traffic zone (ZTL) watched by cameras, and rental cars that enter it get fined. Check whether your hotel can register your plate.",
        ],
      },
    ] as FaqItem[],
  },
};

export type Translations = typeof en;
export default en;
