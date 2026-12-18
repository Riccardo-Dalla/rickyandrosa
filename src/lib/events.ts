// 30Nov2026 - Used Claude Code to add the post-wedding adventure in Sardinia
// 29Nov2026 - Used Claude Code to add wedding-weekend event data (venues, calendar times)
// 10Dec2026 - Used Composer via Cursor to drop unused inspoPhotos; dress-code collage lives in /public/dress-code
// 11Dec2026 - Used Composer via Cursor to note ceremony Summer formal looks; welcome is text-only
// 11Dec2026 - Used Composer via Cursor to rename venue to Palazzo Strazzaroli
// 16Dec2026 - Used Composer via Cursor to set ceremony start 4:30; new Villa Benni line-art mask
// 17Dec2026 - Used Composer via Cursor to add Sardinia Notion details URL on the event card
// 17Dec2026 - Used Composer via Cursor to put Notion/maps/site URLs in Google Calendar and .ics descriptions
// 17Dec2026 - Used Composer via Cursor to simplify calendar descriptions to site homepage URL only
// 17Dec2026 - Used Composer via Cursor to set calendar description to bare www.rickyandrosa.com
// 17Dec2026 - Used Composer via Cursor to point Sardinia details at /sardinia Notion embed
// 17Dec2026 - Used Composer via Cursor to point Sardinia details at /sardegna
// 17Dec2026 - Muse updated Villa Benni illustration to new logo (site green mask)

export interface WeddingEvent {
  /** Stable key; also used to look up translated copy in t.events.list */
  id: "welcome" | "ceremony" | "sardinia";
  /** Line drawing from the website deck */
  illustration: string;
  /** Venue on Google Maps (omit while the venue is TBD) */
  venue?: { name: string; placeId: string; lat: number; lng: number; zoom: number };
  /** Calendar entry. Timed events in UTC (Bologna is UTC+2 in June); all-day events as dates. */
  calendar:
    | { kind: "timed"; startUtc: string; endUtc: string }
    | { kind: "allDay"; startDate: string; endDateExclusive: string };
  /** Plain-text location for calendar entries */
  calendarLocation: string;
  /**
   * Public Pinterest board with outfit inspiration, embedded on the back of the card with
   * Pinterest's official board widget (pins stay credited and link to their owners).
   * e.g. "https://www.pinterest.com/<user>/<board>/".
   * Ceremony outfit looks live under /public/dress-code/cutouts/summer-formal; welcome is copy only.
   */
  pinterestBoard?: string;
  /** Optional external details page (e.g. Notion itinerary); label comes from i18n */
  detailsUrl?: string;
}

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: "welcome",
    illustration: "/events/welcome-skyline.png",
    venue: {
      name: "Palazzo Strazzaroli",
      placeId: "ChIJBb-jib7Uf0cR4UhBDHptbew",
      lat: 44.4944369,
      lng: 11.346475,
      zoom: 16,
    },
    // Fri 18 June 2027; time not announced yet, so an all-day entry
    calendar: { kind: "allDay", startDate: "20270618", endDateExclusive: "20270619" },
    calendarLocation: "Palazzo Strazzaroli, Piazza di Porta Ravegnana 1c, Bologna",
  },
  {
    id: "ceremony",
    illustration: "/events/ceremony-villa.svg",
    venue: {
      name: "Villa Benni",
      placeId: "ChIJIcE_3fXUf0cRmFueX-CR4UU",
      lat: 44.4884298,
      lng: 11.3192617,
      zoom: 15,
    },
    // Sat 19 June 2027, 16:30 – Sun 02:00 Bologna (CEST = UTC+2)
    calendar: { kind: "timed", startUtc: "20270619T143000Z", endUtc: "20270620T000000Z" },
    calendarLocation: "Villa Benni, Via Saragozza 210, Bologna",
  },
  {
    id: "sardinia",
    illustration: "/events/sardinia-sea.png",
    // Mon 21 – Thu 24 June 2027; place and hotel to be announced
    calendar: { kind: "allDay", startDate: "20270621", endDateExclusive: "20270625" },
    calendarLocation: "Sardinia, Italy",
    detailsUrl: "/sardegna",
  },
];


export function venueMapsUrl(event: WeddingEvent): string | null {
  if (!event.venue) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${event.venue.name}, Bologna`,
  )}&query_place_id=${event.venue.placeId}`;
}

/** Plain-text calendar DESCRIPTION / GCal `details` — same bare host for every event. */
export function calendarDescription(_event?: WeddingEvent): string {
  return "www.rickyandrosa.com";
}

function calendarDates(event: WeddingEvent): string {
  return event.calendar.kind === "timed"
    ? `${event.calendar.startUtc}/${event.calendar.endUtc}`
    : `${event.calendar.startDate}/${event.calendar.endDateExclusive}`;
}

/** RFC 5545 text escapes for DESCRIPTION / LOCATION. */
function icsEscapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r\n|\n|\r/g, "\\n");
}

export function googleCalendarUrl(event: WeddingEvent, title: string): string {
  // URLSearchParams encodes once — correct for GCal `details` (do not pre-encode URLs).
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: calendarDates(event),
    location: event.calendarLocation,
    details: calendarDescription(event),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** .ics file contents for Apple Calendar / Outlook. */
export function icsFile(event: WeddingEvent, title: string): string {
  const when =
    event.calendar.kind === "timed"
      ? [`DTSTART:${event.calendar.startUtc}`, `DTEND:${event.calendar.endUtc}`]
      : [`DTSTART;VALUE=DATE:${event.calendar.startDate}`, `DTEND;VALUE=DATE:${event.calendar.endDateExclusive}`];
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Rosa & Riccardo//Wedding//EN",
    "BEGIN:VEVENT",
    `UID:rr-wedding-${event.id}@rickyandrosa.com`,
    "DTSTAMP:20261129T000000Z",
    ...when,
    `SUMMARY:${icsEscapeText(title)}`,
    `LOCATION:${icsEscapeText(event.calendarLocation)}`,
    `DESCRIPTION:${icsEscapeText(calendarDescription(event))}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
