import type { PlaceCopy, Translations } from "./en";
import {
  HOTEL_TOURING_MAILTO,
  HOTEL_TOURING_PHONE_HREF,
  HOTEL_TOURING_WHATSAPP_HREF,
} from "@/lib/hotels";

// 17Dec2026 - Used Composer via Cursor to add trailing periods on Bologna guide place descriptions
// 17Dec2026 - Used Composer via Cursor to swap Piccola Baita Ricky-sent-you note for wedding owner meet
// 17Dec2026 - Used Composer via Cursor to add restaurant Qualcosa di veloce / Pasto completo group labels
// 17Dec2026 - Used Composer via Cursor to regroup restaurants: Meglio a pranzo / cena / Sempre
// 17Dec2026 - Used Composer via Cursor to add Delizie Bolognesi gelato copy
// 17Dec2026 - Used Composer via Cursor to add Sardinia event-card "dettagli qui" Notion link label
// 17Dec2026 - Used Composer via Cursor to set Sardinia details link copy to "Dettagli qui!"
// 17Dec2026 - Used Composer via Cursor to link Sardinia FAQ to /sardegna and urge early booking
// 17Dec2026 - Used Composer via Cursor to set RSVP form fallback pill to "Non carica? Apri form"
// 17Dec2026 - Used Composer via Cursor to update Fantoni restaurant description
// 17Dec2026 - Used Composer via Cursor to add Trattoria Fantoni restaurant copy
// 16Dec2026 - Used Composer via Cursor to update hotels Details, Formal dress, itinerary, FAQ, foods removal
// 16Dec2026 - Used Composer via Cursor to set FAQ celebration start to 17:00
// 16Dec2026 - Used Composer via Cursor to add San Luca portico uphill walk time in one-day note
// 16Dec2026 - Used Composer via Cursor to swap Touring note to room block wording
// 16Dec2026 - Used Composer via Cursor to remove Touring room-block note from hotel card
// 16Dec2026 - Used Composer via Cursor to add oneDay.dinnerOr (oppure) for dinner alternatives
// 16Dec2026 - Used Composer via Cursor to drop book-ahead from oneDay dinner notes (diana, santa)
// 16Dec2026 - Used Composer via Cursor to sync Guide sightseeing pop-ups with one-day itinerary notes
// 16Dec2026 - Used Composer via Cursor to shorten home RSVP reminder script to RSVP
// 16Dec2026 - Used Composer via Cursor to restore Non dimenticate closing RSVP script
// 11Dec2026 - Used Composer via Cursor to rename one-day guide CTA to "Hai solo un giorno"
// 11Dec2026 - Used Composer via Cursor to end oneDay.cta with question mark
// 30Nov2026 - Used Claude Code to add the FAQ page copy
// 28Nov2026 - Used Claude Code to rewrite the Bologna guide copy (restaurants, gelato, sights, foods)
// 22Oct2026 - Used Composer via Cursor to add homepage dateShort/city copy keys
// 22Oct2026 - Used Composer via Cursor to remove gallery nav i18n key
// 22Oct2026 - Used Composer via Cursor to rename Reverse Registry labels to Registry
// 10Dec2026 - Used Composer via Cursor to drop dress-code her/him body copy for collage
// 11Dec2026 - Used Composer via Cursor to restore dress-code copy; rename ceremony to Summer formal
// 11Dec2026 - Used Composer via Cursor to set Hotel Touring note with mailto link
// 11Dec2026 - Used Composer via Cursor to rename venue to Palazzo Strazzaroli
// 11Dec2026 - Used Composer via Cursor to add calendar-title emojis for welcome and Sardinia
// 11Dec2026 - Used Composer via Cursor to replace parking-confirm FAQ copy with ample venue parking
// 11Dec2026 - Used Composer via Cursor to remove details-coming-soon copy
// 11Dec2026 - Used Composer via Cursor to restore original for-her/for-him dress-code copy from f60a378
// 11Dec2026 - Used Composer via Cursor to set welcome-party description to cocktails and gelato
// 11Dec2026 - Used Composer via Cursor to add ourStory.ourAdventures copy for globe intro title
// 11Dec2026 - Used Composer via Cursor to lowercase nostra storia display titles
// 16Dec2026 - Used Composer via Cursor to capitalize Imparato in story milestone (Learned equivalent)
// 16Dec2026 - Used Composer via Cursor to flip Our Story pretext to Rosa & Riccardo
// 17Dec2026 - Used Composer via Cursor to drop ourStory.riccardoRosa eyebrow copy
// 17Dec2026 - Used Composer via Cursor to update FAQ transportation answer for Saturday shuttle details
// 17Dec2026 - Used Composer via Cursor to refresh hotels intro, Touring note, and Details copy
// 17Dec2026 - Used Composer via Cursor to note transport FAQ details shared via email
// 17Dec2026 - Used Composer via Cursor to add via email to hotels intro transport note
// 17Dec2026 - Used Composer via Cursor to add pick-your-own map pin labels + mapUnavailable
// 17Dec2026 - Used Composer via Cursor to capitalize FAQ Cocktail attire label
// 17Dec2026 - Used Composer via Cursor to note kids entertainment planned on wedding day
// 17Dec2026 - Used Composer via Cursor to drop dal 1909 from Diana restaurant blurb
const it: Translations = {
  nav: {
    home: "Home",
    events: "Eventi",
    hotels: "Hotel",
    bolognaGuide: "Guida a Bologna",
    ourStory: "La nostra storia",
    reverseRegistry: "Registry",
    faq: "FAQ",
    rsvp: "RSVP",
    toggleMenu: "Apri menu",
  },

  footer: {
    summerBologna: "Estate 2027 · Bologna, Italia",
    madeWithLove: "Fatto con amore",
  },

  home: {
    summerBologna: "19 Giugno 2027 \u00A0·\u00A0 Bologna, Italia",
    wedding: "Matrimonio",
    dateShort: "19 Giugno 2027",
    city: "Bologna",
    muteMusic: "Disattiva audio",
    scrollDown: "Scorri giù",
    rsvpReminder: "Non dimenticate di rispondere",
    unmuteMusic: "Attiva audio",
  },

  saveTheDate: {
    tapSeal: "Tocca il sigillo per aprire",
    summerBologna: "19 Giugno 2027 \u00A0·\u00A0 Bologna, Italia",
    date: "19 Giugno 2027",
    location: "Bologna, Italia",
    heroBody: "Metti in calendario",
    addToCalendar: "Aggiungi al Calendario",
    googleCalendar: "Google Calendar",
    appleCalendar: "Apple Calendar",
    getFormalInvite: "Richiedi il tuo invito",
    countingDown: "Conto alla Rovescia",
    days: "Giorni",
    hours: "Ore",
    minutes: "Minuti",
    seconds: "Secondi",
    untilCelebrate: "Fino a quando festeggeremo insieme",
    inviteModalTitle:
      "Condividi i tuoi dati così possiamo inviarti un invito formale per posta 💌",
  },

  guestForm: {
    title:
      "Condividi i tuoi dati così possiamo\ninviarti un invito formale per posta 💌",
    subtitle: "così possiamo inviarti un invito formale 💌",
    name: "Nome e Cognome",
    email: "Email",
    address: "Indirizzo Postale",
    namePlaceholder: "Nome e Cognome",
    emailPlaceholder: "tizio.caio@gmail.com",
    addressPlaceholder: "Inizia a digitare il tuo indirizzo...",
    submit: "Invia",
    submitting: "Invio in corso...",
    successTitle: "Grazie",
    successMessageLine1:
      "Abbiamo i tuoi dati adesso! Resta in attesa dell\u2019invito formale per posta.",
    successMessageLine2: "Non vediamo l\u2019ora di vederti a Bologna!",
    duplicateTitle: "Gi\u00E0 ricevuto!",
    duplicateMessage:
      "Abbiamo gi\u00E0 le tue informazioni in archivio \u2014 non serve inviare di nuovo.",
    errorMessage: "Qualcosa \u00E8 andato storto. Riprova.",
    required: "Per favore compila questo campo 😊",
    invalidEmail: "Inserisci un indirizzo email valido",
  },

  ourStory: {
    ourStory: "La nostra storia",
    ourAdventures: "Le nostre avventure",
    subtitle: "I momenti che ci hanno portato fin qui",
    cta: "Leggi la nostra storia",
    milestones: [
      {
        year: "2018",
        title: "Come Ci Siamo Conosciuti",
        description:
          "Un incontro casuale che ha cambiato tutto. Quella che è iniziata come una conversazione si è trasformata in ore di chiacchiere, e poi in qualcosa che nessuno dei due si aspettava.",
      },
      {
        year: "2019",
        title: "Prime Avventure",
        description:
          "I nostri primi viaggi insieme — scoprendo nuovi posti, nuovi sapori e un amore condiviso per l\u2019ignoto. Ogni viaggio ha rafforzato ciò che sapevamo fin dall\u2019inizio.",
      },
      {
        year: "2020",
        title: "Attraverso Tutto",
        description:
          "Un anno che ha messo alla prova il mondo — e ci ha avvicinati. Abbiamo Imparato che casa non è un posto, è una persona.",
      },
      {
        year: "2021",
        title: "Il Trasferimento a Boston",
        description:
          "Un grande salto insieme oltre l\u2019Atlantico. Nuova città, nuovo capitolo, stessa sensazione di essere esattamente dove dovevamo essere — fianco a fianco.",
      },
      {
        year: "2023",
        title: "Costruire la Nostra Vita",
        description:
          "Dall\u2019esplorare il New England al trovare il nostro ritmo in città, abbiamo costruito una vita fatta di cene con amici, fughe nel weekend e magia quotidiana.",
      },
      {
        year: "2026",
        title: "La Proposta",
        description:
          "La domanda con la risposta più ovvia. Un momento di pura gioia, maturato in anni, e l\u2019inizio della nostra prossima grande avventura.",
      },
      {
        year: "2027",
        title: "Bologna",
        description:
          "E ora, festeggiamo — nella città che racchiude tutto ciò che amiamo. Buon cibo, calore, bellezza, e le persone più care ai nostri cuori.",
      },
    ],
    quote:
      "\u201CIn tutto il mondo, non c\u2019è cuore per me come il tuo.\u201D",
    quoteAuthor: "— Maya Angelou",
  },

  rsvpPage: {
    fallback: "Non carica? Apri form",
  },

  events: {
    eyebrow: "18–24 giugno 2027",
    title: "Gli Eventi",
    addToCalendar: "Aggiungi al calendario",
    googleCalendar: "Google Calendar",
    appleOutlook: "Apple / Outlook",
    mapUnavailable: "Non è stato possibile caricare la mappa. Tocca il luogo per aprirlo in Google Maps.",
    dressCodeIdeas: "Idee per l'outfit",
    back: "Indietro",
    forHer: "Per lei",
    forHim: "Per lui",
    inspo: {
      welcome: {
        title: "Cocktail",
        her: "Un abito da cocktail o midi, una jumpsuit elegante, o due pezzi raffinati.",
        him: "Un abito, oppure blazer e pantaloni sartoriali. Tessuti traspiranti come il lino consigliati. Cravatta facoltativa.",
        tip: "",
      },
      ceremony: {
        title: "Formale",
        her: "Un abito lungo, oppure un abito midi o da cocktail elegante. Sul prato, tacchi larghi o zeppe sono i vostri alleati, e portate uno strato leggero per più tardi.",
        him: "Un abito, oppure blazer e pantaloni sartoriali. Tessuti traspiranti come il lino consigliati. Cravatta facoltativa.",
        tip: "",
      },
    } as Record<string, { title: string; her: string; him: string; tip: string }>,
    list: {
      welcome: {
        name: "Festa di Benvenuto",
        description: "Una serata nel cuore di Bologna per dare il benvenuto ai nostri amici e familiari più stretti.",
        when: "Venerdì 18 giugno",
        venue: "Palazzo Strazzaroli, Bologna",
        dressCode: "Dress code: Cocktail",
        calendarTitle: "Rosa & Riccardo: Festa di Benvenuto 🥂",
      },
      ceremony: {
        name: "Matrimonio",
        description: "Una festa in una villa storica con tutte le persone a cui vogliamo bene.",
        when: "Sabato 19 giugno · ore 16:30",
        venue: "Villa Benni, Bologna",
        dressCode: "Dress code: Formale",
        calendarTitle: "Matrimonio di Rosa & Riccardo 💍",
      },
      sardinia: {
        name: "Avventura Post-Matrimonio",
        description: "Qualche giorno al mare in Sardegna per chi vuole continuare la festa.",
        when: "Lunedì 21 – giovedì 24 giugno",
        venue: "Sardegna",
        dressCode: "",
        calendarTitle: "Rosa & Riccardo: Sardegna 🏖️",
        detailsLink: "Dettagli qui!",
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
    eyebrow: "Dove Dormire",
    title: "Hotel",
    intro:
      "Ecco alcuni hotel che consigliamo nel cuore di Bologna, tutti a 5 minuti a piedi dal punto di ritrovo dello shuttle nuziale in Piazza Galvani. Sentitevi liberi di esplorare anche altre opzioni nel centro storico. Condivideremo altri dettagli sui trasporti via email più vicino al matrimonio.",
    averagePrice: "Prezzo medio",
    book: "Sito web",
    details: "Dettagli",
    photoBy: "Foto:",
    openInMaps: "Apri in Google Maps",
    mapLabel: "Mappa degli hotel, con hotel degli sposi e ritrovo shuttle",
    centro: "Zona consigliata",
    pinBrideGroom: "Hotel degli sposi",
    pinShuttle: "Ritrovo shuttle",
    mapUnavailable: "Non è stato possibile caricare la mappa. Sfoglia gli hotel sopra, oppure apri Google Maps per Piazza Galvani.",
    pickTitle: "Scegli tu",
    pickNote: "Consigliamo di alloggiare nel centro storico (Centro Storico)",
    list: {
      touring: {
        area: "Via de' Mattuiani · vicino a San Domenico",
        note: "Gli sposi soggiorneranno qui!",
        details: [
          "Gli sposi soggiorneranno qui! ❤️ Abbiamo anche riservato un numero limitato di camere per il weekend del matrimonio.",
          "Per prenotare, mandate un'email direttamente all'hotel citando il matrimonio di Rosa e Riccardo. Indicate nome e cognome, date, numero di ospiti e tipo di camera preferito.",
          "Potete anche contattarli al +39 051 584305 (telefono) o al +39 350 0251251 (WhatsApp).",
          "Prenotate entro il 31 marzo 2027. Le camere sono limitate e assegnate in ordine di arrivo. L'hotel vi invierà un link sicuro per il pagamento; il pagamento è dovuto entro il 18 maggio 2027.",
        ],
        detailsEmailLabel: "email",
        detailsMailto: HOTEL_TOURING_MAILTO,
        detailsLinks: [
          { label: "+39 051 584305", href: HOTEL_TOURING_PHONE_HREF },
          { label: "+39 350 0251251", href: HOTEL_TOURING_WHATSAPP_HREF },
        ],
      },
      brun: { area: "Piazza Galilei · a due passi da Piazza Maggiore" },
      cavour: { area: "Via Goito · accanto a Via Indipendenza" },
    },
  },

  bolognaGuide: {
    eyebrow: "Una Guida a",
    bologna: "Bologna",
    subtitle:
      "La Dotta, La Grassa, La Rossa.",
    history: [
      "Bologna ospita la più antica università del mondo occidentale ancora in attività, fondata nel 1088. Studiosi da tutta Europa venivano a studiare qui, ed è da loro che nasce il primo soprannome della città: La Dotta.",
      "Nel Duecento quasi cento case torri svettavano sulle sue strade. Ne restano una ventina, guidate dalle pendenti Asinelli e Garisenda. I tetti in cotto e i palazzi di mattoni la rendono La Rossa, e una cucina che ha regalato al mondo tortellini, ragù e mortadella la rende La Grassa.",
      "Gli oltre 60 km di portici, Patrimonio UNESCO dal 2021, la tengono all'ombra d'estate e all'asciutto d'inverno. Una città fatta per camminare piano e mangiare bene.",
    ],
    filterAll: "Tutti",
    categories: {
      restaurants: "Ristoranti",
      gelato: "Gelato",
      sights: "Da Vedere",
    } as Record<string, string>,
    restaurantGroups: {
      lunch: "Meglio a pranzo",
      dinner: "Meglio a cena",
      anytime: "Sempre",
    } as Record<string, string>,
    categoryIntros: {
      restaurants: "Dove vi porteremmo a cena. Meglio prenotare, soprattutto nel weekend.",
      gelato: "A Bologna il gelato è una cosa seria. Provate un gusto crema in ognuna e scegliete il vostro preferito.",
      sights: "Tutto raggiungibile a piedi dal centro, tranne San Luca: una bellissima passeggiata in salita.",
    } as Record<string, string>,
    places: {
      orsa: { area: "Zona universitaria", description: "Osteria vivace in zona universitaria, con tavoli condivisi. Da provare le tagliatelle al ragù." },
      santa: { area: "Via Urbana", description: "Trattoria accogliente a conduzione familiare, amata per la pasta fatta a mano e la cucina bolognese classica." },
      diana: { area: "Via Volturno", description: "Eleganza d'altri tempi: tovaglie bianche, il carrello dei bolliti e tortellini in brodo perfetti." },
      pescherie: { area: "Quadrilatero", description: "Le vie dell'antico mercato, piene di salumerie e osterie. Un tagliere di mortadella e un calice all'aperto." },
      "piccola-baita": { area: "Via Saragozza", description: "Una gastronomia di quartiere amatissima in Via Saragozza, sulla strada per San Luca. Incontrate il proprietario al matrimonio." },
      "borgo-delle-erbe": { area: "Via Ugo Bassi", description: "Rifugiatevi dal caldo e fate uno spuntino in questo mercato coperto." },
      "bottega-portici": { area: "Piazza di Porta Ravegnana", description: "Fast food bolognese, con terrazza panoramica al piano di sopra." },
      "da-me-nella-torre": { area: "Corte de' Galluzzi", description: "Una trattoria nella torre dei Galluzzi." },
      "le-stanze": { area: "Via del Borgo di San Pietro", description: "Cocktail sotto affreschi rinascimentali in un'antica cappella." },
      fantoni: { area: "Via del Pratello", description: "Trattoria classica con tovaglie a scacchi e pasta fatta a mano." },
      "vecchia-stalla": { area: "Via Santo Stefano", description: "La preferita di Rosa! Piccola cremeria dai gusti ricchi e cremosi. Perfetta dopo un giro a Santo Stefano." },
      "delizie-bolognesi": { area: "Via Riva di Reno", description: "Gelato artigianale in Via Riva di Reno — classici cremosi e gusti inventivi, vale la breve passeggiata dal centro." },
      cavour: { area: "Piazza Cavour", description: "Gelato elegante sotto i portici. I gusti crema sono tra i migliori della città." },
      gianni: { area: "Via San Vitale", description: "Un classico bolognese vicino alle Due Torri, famoso per gusti golosi come la Crema Gianni." },
      "piazza-maggiore": {
        name: "Piazza Maggiore e San Petronio",
        area: "Centro",
        description:
          "Il cuore di Bologna, dominato dall'enorme facciata incompiuta di San Petronio. Un cappuccino in piazza, poi entrate a vedere la grande meridiana.",
      },
      nettuno: {
        area: "Piazza del Nettuno",
        description:
          "La fontana del Nettuno cinquecentesca del Giambologna, accanto a Piazza Maggiore — il punto d'incontro preferito della città. Accanto, sussurrate in un angolo del Voltone del Podestà: vi sentiranno dall'altra parte dell'arco.",
      },
      salaborsa: { area: "Piazza del Nettuno", description: "La biblioteca della città nell'antica Borsa. Qui giocava la Virtus Bologna, e dal pavimento di vetro si vedono le rovine della Bononia romana." },
      archiginnasio: {
        area: "Piazza Galvani",
        description: "La prima sede stabile dell'Università, con le pareti coperte di stemmi. Fate un tour o entrate da soli. ",
        descriptionLink: {
          label: "Prenotate online",
          href: "https://www.bolognawelcome.com/en/experiences/331861/Palazzo-dell-Archiginnasio-and-Teatro-Anatomico---Guided-or-audio-guided-tour",
        },
        descriptionAfter: " per vedere il Teatro Anatomico in legno intagliato.",
      },
      "due-torri": {
        area: "Porta Ravegnana",
        description:
          "Asinelli e Garisenda, le torri pendenti simbolo della Bologna medievale. Si possono ammirare e fotografare — non si sale più. La Garisenda è in restauro.",
      },
      "santo-stefano": {
        area: "Piazza Santo Stefano",
        description:
          "Entrate nelle \"Sette Chiese\": un intreccio di cappelle e chiostri su una delle piazze più belle della città. Prevedete circa 45 minuti.",
      },
      "giardini-margherita": { area: "Viale Gozzadini", description: "Il parco preferito dai bolognesi: prati all'ombra, un laghetto e chioschi d'estate. Perfetto per un pomeriggio di relax." },
      "san-luca": {
        area: "Colle della Guardia",
        description:
          "Il santuario sul colle che veglia sulla città. Dal trenino San Luca Express a Piazza Galvani (oppure a piedi sotto il portico più lungo del mondo in salita — circa 1 ora e 15 minuti). Vale la pena per la vista e la luce dorata.",
      },
      portici: { name: "Portici (UNESCO)", area: "In tutta la città", description: "Oltre 60 km di portici, Patrimonio UNESCO. Seguiteli dal centro fino a San Luca, oppure ammirateli in tutto il Centro Storico." },
    } as Record<string, PlaceCopy>,
    openInMaps: "Apri in Google Maps",
    saveList: "Salva tutta la lista su Google Maps",
    mapLabel: "Mappa dei nostri consigli a Bologna",
    mapUnavailable: "Non è stato possibile caricare la mappa. Ogni luogo si apre comunque in Google Maps.",
    oneDay: {
      title: "Bologna in un Giorno",
      intro: "Avete solo un giorno per vivere Bologna? Ecco il nostro itinerario consigliato.",
      cta: "Hai solo un giorno?",
      ctaHint: "Ecco il nostro itinerario consigliato",
      walk: "Percorrilo su Google Maps",
      dinnerOr: "oppure",
      sections: { morning: "Mattina", lunch: "Pranzo", afternoon: "Pomeriggio", aperitivo: "Aperitivo", dinner: "Cena" } as Record<string, string>,
      stops: {
        "piazza-maggiore": { note: "Il cuore di Bologna. Un cappuccino in piazza, poi entrate in San Petronio per vedere la grande meridiana." },
        nettuno: {
          note: "Proprio accanto a Piazza Maggiore, date un'occhiata alla fontana del Nettuno del Cinquecento, il punto d'incontro preferito della città. Accanto, sussurrate in un angolo del Voltone del Podestà: vi sentiranno dall'altra parte dell'arco.",
        },
        archiginnasio: {
          note: "La prima sede stabile dell'Università, con le pareti coperte di stemmi. Fate un tour o entrate da soli. ",
          noteLink: {
            label: "Prenotate online",
            href: "https://www.bolognawelcome.com/en/experiences/331861/Palazzo-dell-Archiginnasio-and-Teatro-Anatomico---Guided-or-audio-guided-tour",
          },
          noteAfter: " per vedere il Teatro Anatomico in legno intagliato.",
        },
        pescherie: { note: "Pranzo tra le vie dell'antico mercato del Quadrilatero: un tagliere di mortadella, tigelle e un calice di Pignoletto all'aperto." },
        "due-torri": {
          note: "Asinelli e Garisenda, le torri pendenti simbolo della Bologna medievale. Si possono ammirare e fotografare — non si sale più.",
        },
        "santo-stefano": {
          note: "Entrate nelle \"Sette Chiese\": un intreccio di cappelle e chiostri su una delle piazze più belle della città. Prevedete circa 45 minuti.",
        },
        "vecchia-stalla": { note: "Pausa gelato, a pochi passi sulla stessa via: una piccola cremeria dai gusti ricchi e cremosi." },
        "san-luca": {
          note: "Dal trenino San Luca Express a Piazza Galvani salite al santuario sul colle (oppure a piedi sotto i portici in salita — circa 1 ora e 15 minuti). Godetevi la luce dorata, poi tornate a Piazza Galvani per l'aperitivo.",
        },
        "le-stanze": { note: "Cocktail sotto affreschi rinascimentali in un'antica cappella, prima di cena." },
        diana: { note: "Eleganza d'altri tempi e tovaglie bianche." },
        santa: { note: "Trattoria familiare e accogliente." },
      },
    },
  },

  reverseRegistry: {
    reverseRegistry: "Registry",
    title: "Le Cose Che Finalmente Faremo",
    subtitle:
      "Invece di comprare regali per gli sposi, scegliete dalla lista di esperienze da fare per voi stessi — e impegnatevi davvero a farle. Potete anche aggiungere le vostre idee.",
    browseActivities: "Sfoglia le Attività",
    liveFeed: "Feed Live",
    aDifferentKind: "Un Tipo Diverso di Regalo",
    howItWorks: "Come Funziona",
    steps: [
      {
        step: "01",
        title: "Scegli",
        description:
          "Sfoglia la nostra lista curata di esperienze — dai corsi di cucina al paracadutismo — o aggiungi la tua attività personalizzata.",
      },
      {
        step: "02",
        title: "Impegnati",
        description:
          "Seleziona le attività che vuoi fare e prendi un impegno. Ti ricorderemo ogni 6 mesi di mantenerlo.",
      },
      {
        step: "03",
        title: "Condividi",
        description:
          "Completa l\u2019attività e invia una foto. La tua esperienza apparirà nel feed live per tutti da vedere.",
      },
    ],
    quote:
      "\u201CIl regalo più grande che puoi fare a qualcuno è il tuo tempo.\u201D",
    exploreActivities: "Esplora le Attività \u2192",
  },

  activities: {
    reverseRegistry: "Registry",
    chooseYourAdventure: "Scegli la Tua Avventura",
    commit: "Mi Impegno \u2192",
    yourIdea: "La Tua Idea",
    addCustomActivity: "Aggiungi un\u2019Attività Personalizzata",
    addCustomDescription:
      "Hai qualcos\u2019altro in mente? Aggiungi la tua esperienza qui sotto.",
    activityName: "Nome Attività",
    description: "Descrizione",
    estimatedCost: "Costo Stimato",
    placeholders: {
      activityName: "es. Imparare a fare surf",
      description: "Raccontaci di più...",
      cost: "es. 100\u20AC \u2013 200\u20AC",
      name: "Nome e Cognome",
      email: "tua@email.com",
    },
    commitToThis: "Mi Impegno",
    commitTo: "Impegnati per",
    yourName: "Il Tuo Nome",
    email: "Email",
    submitting: "Invio in corso...",
    iCommit: "Mi Impegno",
    cancel: "Annulla",
    keepPrivate: "Mantieni il mio impegno privato",
    privateHint: "Il tuo nome non apparirà nel feed live",
    committed: "Ti Sei Impegnato!",
    committedMessage:
      "Ti invieremo un\u2019email di conferma e ti ricorderemo ogni 6 mesi. Ora vai e fallo!",
    close: "Chiudi",
    errorMessage: "Qualcosa è andato storto. Riprova.",
    activityList: [
      {
        id: "cooking",
        name: "Corso di Cucina",
        description:
          "Impara a fare la pasta fresca, i sughi o un intero pasto italiano con un corso pratico.",
        costRange: "50\u20AC \u2013 150\u20AC",
        icon: "\uD83C\uDF5D",
      },
      {
        id: "skydiving",
        name: "Lancio con il Paracadute",
        description:
          "Fai il grande salto — letteralmente. Un lancio in tandem che ricorderai per tutta la vita.",
        costRange: "200\u20AC \u2013 400\u20AC",
        icon: "\uD83E\uDE82",
      },
      {
        id: "weekend-trip",
        name: "Weekend Fuori Porta",
        description:
          "Pianifica un weekend in un posto che hai sempre voluto visitare.",
        costRange: "300\u20AC \u2013 800\u20AC",
        icon: "\u2708\uFE0F",
      },
      {
        id: "language",
        name: "Corso di Lingua",
        description:
          "Inizia a imparare una nuova lingua — fai il primo livello di un corso.",
        costRange: "100\u20AC \u2013 300\u20AC",
        icon: "\uD83D\uDCDA",
      },
      {
        id: "balloon",
        name: "Volo in Mongolfiera",
        description:
          "Fluttua sopra il mondo all\u2019alba. Un\u2019esperienza magica, irripetibile.",
        costRange: "250\u20AC \u2013 500\u20AC",
        icon: "\uD83C\uDF88",
      },
      {
        id: "scuba",
        name: "Brevetto Subacqueo",
        description:
          "Prenditi il brevetto ed esplora il mondo sottomarino. Il PADI Open Water è solo l\u2019inizio.",
        costRange: "400\u20AC \u2013 700\u20AC",
        icon: "\uD83E\uDD3F",
      },
      {
        id: "pottery",
        name: "Laboratorio di Ceramica",
        description:
          "Sporcati le mani e crea qualcosa di bello dall\u2019argilla.",
        costRange: "60\u20AC \u2013 200\u20AC",
        icon: "\uD83C\uDFFA",
      },
      {
        id: "wellness",
        name: "Ritiro Benessere Weekend",
        description:
          "Un weekend di yoga, meditazione e relax profondo. Te lo meriti.",
        costRange: "300\u20AC \u2013 600\u20AC",
        icon: "\uD83E\uDDD8",
      },
    ],
  },

  feed: {
    liveFeed: "Feed Live",
    guestAdventures: "Avventure degli Ospiti",
    seeWhat: "Scopri a cosa si sono impegnati gli altri ospiti",
    loading: "Caricamento avventure...",
    noAdventures: "Nessuna Avventura Ancora",
    beFirst: "Sii il primo a impegnarti in un\u2019esperienza!",
    browseActivities: "Sfoglia le Attività",
    committed: "Impegnato",
    anonymous: "Anonimo",
    completedActivity: "Hai Completato un\u2019Attività?",
    shareExperience: "Condividi la Tua Esperienza",
    shareDescription:
      "Invia una foto e un breve messaggio sulla tua avventura.",
    uploadPhoto: "Carica Foto",
    timeAgo: {
      justNow: "adesso",
      mAgo: "min fa",
      hAgo: "h fa",
      dAgo: "g fa",
      moAgo: "mesi fa",
    },
    completed: "Completato",
    upload: {
      title: "Condividi la Tua Esperienza",
      enterNameOrEmail: "Inserisci il tuo nome o email",
      placeholder: "Nome o email",
      findCommitments: "Trova i Miei Impegni",
      searching: "Ricerca...",
      noCommitments: "Nessun impegno trovato. Prova con il nome completo o l\u2019email.",
      selectCommitment: "Quale attivit\u00E0 hai completato?",
      addPhoto: "Aggiungi una Foto (opzionale)",
      dragOrClick: "Trascina una foto qui o clicca per sfogliare",
      uploading: "Invio...",
      submit: "Fatto!",
      success: "Ben Fatto!",
      successMessage: "La tua esperienza \u00E8 ora visibile nel feed.",
      error: "Qualcosa \u00E8 andato storto. Riprova.",
      close: "Chiudi",
      back: "Indietro",
      maxSize: "Max 10 MB",
    },
  },

  faq: {
    eyebrow: "Da Sapere",
    title: "Domande & Risposte",
    items: [
      {
        q: "Entro quando devo confermare la presenza?",
        a: ["Vi chiediamo di confermare entro il 1° febbraio 2027."],
        link: { label: "RSVP", href: "/rsvp" },
      },
      {
        q: "Qual è il dress code?",
        a: [
          "Festa di Benvenuto (venerdì): Cocktail.",
          "Matrimonio (sabato): Formale.",
        ],
      },
      {
        q: "Posso portare i bambini?",
        a: ["Sì! Assicuratevi che siano nel vostro RSVP. Il giorno del matrimonio avremo qualcosa di pensato per loro."],
      },
      {
        q: "Come arrivo a Bologna?",
        a: [
          "In aereo: l'aeroporto Guglielmo Marconi (BLQ) è il più vicino. Il Marconi Express arriva alla stazione di Bologna Centrale in circa 7 minuti, e in taxi il centro è a circa 20 minuti.",
          "In treno: Bologna è un nodo dell'alta velocità. È a circa 35 minuti da Firenze, 1 ora da Milano, 1 ora e mezza da Venezia e 2 ore da Roma, quindi si può volare anche su queste città.",
        ],
      },
      {
        q: "Ci sarà un trasporto per il matrimonio?",
        a: ["Sabato sarà disponibile un trasporto per Villa Benni. Vi comunicheremo via email orario di partenza e punto di ritrovo più vicino al matrimonio."],
      },
      {
        q: "Come ci si muove a Bologna?",
        a: ["Il centro si gira benissimo a piedi. Per i tragitti più lunghi, autobus e tram sono semplici da usare e si possono pagare con la carta contactless. Se vi serve un taxi, vi consigliamo di scaricare l'app BTaxi per chiamarlo (attenzione: Uber non è disponibile)."],
      },
      {
        q: "Avete una lista nozze?",
        a: ["Non ne abbiamo una. La vostra presenza è il regalo più grande. Se potete, pensate anche di unirvi a noi per l'avventura in Sardegna!"],
      },
      {
        q: "Quali sono i dettagli per la Sardegna?",
        a: [
          "Da lunedì 21 a giovedì 24 giugno passeremo qualche giorno al mare in Sardegna con chi vorrà unirsi. Aiutateci a organizzarci inviando il vostro RSVP il prima possibile e prenotando per tempo!",
        ],
        link: { label: "Dettagli qui!", href: "/sardegna" },
      },
      {
        q: "A che ora dobbiamo arrivare alla cerimonia?",
        a: ["Vi chiediamo di arrivare alle 16:30. Se prendete la navetta, vi comunicheremo gli orari di partenza per arrivare con calma."],
      },
      {
        q: "Ci saranno opzioni vegetariane o per altre esigenze alimentari?",
        a: ["Certo! Indicate le vostre esigenze alimentari nel vostro RSVP."],
      },
      {
        q: "Che tempo farà?",
        a: ["A giugno Bologna è calda e di solito soleggiata 🤞, con pomeriggi spesso intorno ai 28–32°C e serate piacevoli. Meglio tessuti traspiranti, occhiali da sole e uno strato leggero per la sera."],
      },
      {
        q: "Posso arrivare in auto al luogo del matrimonio?",
        a: [
          "Sì, si può. Villa Benni è in Via Saragozza 210, appena fuori dal centro storico, ai piedi dei colli. C'è ampio parcheggio presso la location.",
          "Se noleggiate un'auto, attenzione: il centro storico di Bologna è una zona a traffico limitato (ZTL) controllata da telecamere, e le auto a noleggio che vi entrano vengono multate. Chiedete al vostro hotel se può registrare la targa.",
        ],
      },
    ],
  },
};

export default it;
