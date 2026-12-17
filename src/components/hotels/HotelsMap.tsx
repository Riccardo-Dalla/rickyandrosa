// 01Dec2026 - Used Claude Code to turn the recommended-area map into the photo of the "Pick your own" hotel card
// 01Dec2026 - Used Claude Code to replace the live hotels map with a picture drawn from OpenStreetMap data (no map widget, no attribution clutter on the map)
// 17Dec2026 - Used Composer via Cursor to restore live pick-your-own map with bride/groom hotel + shuttle pins
// 17Dec2026 - Used Composer via Cursor to restore centro storico polygon and place pin labels under pins
// 17Dec2026 - Used Composer via Cursor to tighten HotelsMap zoom to hotel pins (not full centro extent)
// 17Dec2026 - Used Composer via Cursor to widen HotelsMap initial frame ~20% and scale pins/labels with zoom
// 17Dec2026 - Used Composer via Cursor to match HotelsMap ref framing (centro fitBounds) and smaller pin scale
// 17Dec2026 - Used Composer via Cursor to match ref pin/label chips and open Google Maps on pin click
// 17Dec2026 - Used Composer via Cursor to bump HotelsMap initial framing one zoom step tighter
// 17Dec2026 - Used Composer via Cursor to share Piazza Galvani Maps URL with pick-your-own title link
"use client";

import { useEffect, useRef, useState } from "react";
import { PIAZZA_GALVANI, PIAZZA_GALVANI_MAPS_URL } from "@/lib/bolognaGuide";
import { CENTRO_STORICO } from "@/lib/bolognaCentro";
import { HOTELS, hotelMapsUrl } from "@/lib/hotels";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

const TOURING = HOTELS.find((h) => h.id === "touring");

/** Pin tip is 28px below the overlay origin at scale 1; label sits under the pin. */
const PIN_SVG_H = 28;
/** Design size of pins/chips at centro mid-zoom (~14); shrink below, grow above. */
const PIN_BASE_ZOOM = 14;
/** Absolute scale at PIN_BASE_ZOOM — sized like the Pick-your-own screenshot pins. */
const PIN_SCALE_AT_BASE = 0.82;
/** Padding (px) around centro — tighter than street-only so framing sits one zoom step in. */
const CENTRO_FIT_PADDING = { top: 14, right: 8, bottom: 16, left: 8 };

/**
 * Zoom → pin/chip scale. 0.82 at zoom 14 (centro mid-zoom).
 * scale = clamp(0.82 × 2^((zoom − 14) × 0.45), 0.5, 1.2)
 */
function pinScaleFromZoom(zoom: number): number {
  const raw = PIN_SCALE_AT_BASE * 2 ** ((zoom - PIN_BASE_ZOOM) * 0.45);
  return Math.min(1.2, Math.max(0.5, raw));
}

/** Classic teardrop + white label chip under the tip (overlay origin = pin tip). Click opens Maps. */
function labeledPinHtml(label: string, color: string, mapsUrl: string): string {
  const safe = label
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const href = mapsUrl
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;");
  // Tip-anchored scale: origin at top, translate by scaled pin height so tip stays on lat/lng.
  // White rounded-rect chip (not pill) matches the screenshot label proportions.
  return `<a href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${safe}" title="${safe}" style="display:flex;flex-direction:column;align-items:center;cursor:pointer;text-decoration:none;pointer-events:auto;--pin-scale:1;transform:translate(-50%,calc(-${PIN_SVG_H}px * var(--pin-scale))) scale(var(--pin-scale));transform-origin:top center;filter:drop-shadow(0 2px 5px rgba(31,58,46,.3))">
  <svg width="20" height="${PIN_SVG_H}" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M20 49c-1.2 0-2-1-2.6-1.9C11.6 38.6 2 29.4 2 19.5 2 9.3 10.1 1.5 20 1.5S38 9.3 38 19.5c0 9.9-9.6 19.1-15.4 27.6C22 48 21.2 49 20 49Z" fill="${color}" stroke="#F7F4F1" stroke-width="2.5"/>
    <circle cx="20" cy="19" r="5.5" fill="#F7F4F1"/>
  </svg>
  <span style="margin-top:2px;max-width:9rem;border-radius:4px;background:#fff;box-shadow:0 1px 3px rgba(31,58,46,.18);padding:3px 7px;text-align:center;font:700 8px/1.2 Inter,system-ui,sans-serif;letter-spacing:.05em;text-transform:uppercase;color:#1F3A2E;white-space:nowrap">${safe}</span>
</a>`;
}

function applyPinScale(roots: HTMLElement[], zoom: number) {
  const scale = String(pinScaleFromZoom(zoom));
  for (const root of roots) {
    root.style.setProperty("--pin-scale", scale);
  }
}

export function HotelsMap({
  label,
  centroLabel,
  unavailableText,
  brideGroomLabel,
  shuttleLabel,
}: {
  label: string;
  centroLabel: string;
  unavailableText: string;
  brideGroomLabel: string;
  shuttleLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY || !TOURING);

  useEffect(() => {
    if (!MAPS_KEY || !TOURING) return;
    let cancelled = false;
    const overlays: google.maps.OverlayView[] = [];
    let area: google.maps.Polygon | null = null;
    let zoomListener: google.maps.MapsEventListener | null = null;
    setReady(false);
    window.gm_authFailure = () => setFailed(true);

    const pins = [
      {
        lat: TOURING.lat,
        lng: TOURING.lng,
        label: brideGroomLabel,
        color: "#C5A47E",
        mapsUrl: hotelMapsUrl(TOURING),
      },
      {
        lat: PIAZZA_GALVANI.lat,
        lng: PIAZZA_GALVANI.lng,
        label: shuttleLabel,
        color: "#1F3A2E",
        mapsUrl: PIAZZA_GALVANI_MAPS_URL,
      },
    ];

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current || !TOURING) return;
        // Locale swap remounts the map on the same node.
        containerRef.current.replaceChildren();
        const map = new google.maps.Map(containerRef.current, {
          center: {
            lat: (TOURING.lat + PIAZZA_GALVANI.lat) / 2,
            lng: (TOURING.lng + PIAZZA_GALVANI.lng) / 2,
          },
          zoom: 15,
          styles: MAP_STYLES,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          // Card sits in a swipe row on phones — one finger must scroll the carousel.
          gestureHandling: "cooperative",
          backgroundColor: "#f7f4f1",
        });

        const path = CENTRO_STORICO.map(([lat, lng]) => ({ lat, lng }));
        area = new google.maps.Polygon({
          map,
          paths: path,
          fillColor: "#C5A47E",
          fillOpacity: 0.28,
          strokeColor: "#B08B5B",
          strokeOpacity: 0.95,
          strokeWeight: 2,
          clickable: false,
        });

        // Frame the full recommended-area polygon (pins sit inside; both stay visible).
        const bounds = new google.maps.LatLngBounds();
        for (const { lat, lng } of path) bounds.extend({ lat, lng });

        const pinRoots: HTMLElement[] = [];
        for (const pin of pins) {
          const el = document.createElement("div");
          el.className = "absolute";
          el.innerHTML = labeledPinHtml(pin.label, pin.color, pin.mapsUrl);
          const root = el.firstElementChild;
          if (root instanceof HTMLElement) {
            pinRoots.push(root);
            // Keep map pan/zoom free outside the hit target; stop link click from bubbling to the map.
            const stop = (e: Event) => e.stopPropagation();
            root.addEventListener("click", stop);
            root.addEventListener("mousedown", stop);
            root.addEventListener("touchstart", stop, { passive: true });
          }
          overlays.push(createHtmlOverlay(map, { lat: pin.lat, lng: pin.lng }, el));
        }

        const syncPinScale = () => {
          const z = map.getZoom();
          if (typeof z === "number") applyPinScale(pinRoots, z);
        };
        zoomListener = map.addListener("zoom_changed", syncPinScale);

        google.maps.event.addListenerOnce(map, "idle", () => {
          if (cancelled) return;
          map.fitBounds(bounds, CENTRO_FIT_PADDING);
          syncPinScale();
          setReady(true);
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      if (zoomListener) google.maps.event.removeListener(zoomListener);
      overlays.forEach((o) => o.setMap(null));
      area?.setMap(null);
    };
  }, [brideGroomLabel, shuttleLabel]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-rr-cream" role="region" aria-label={label}>
      <div ref={containerRef} className="h-full w-full" />
      {ready && (
        <p className="pointer-events-none absolute left-2 top-2 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-black/10 bg-white px-2 py-1 font-sans text-[8px] font-medium uppercase tracking-[0.12em] text-rr-green shadow-sm md:left-2.5 md:top-2.5 md:px-2.5 md:text-[9px] md:tracking-[0.16em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full border border-[#B08B5B] bg-[#C5A47E] md:h-2 md:w-2" />
          {centroLabel}
        </p>
      )}
      {!ready && !failed && <div className="absolute inset-0 animate-pulse bg-rr-cream" />}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-rr-cream p-4 text-center">
          <p className="max-w-[12rem] font-serif text-xs leading-snug text-warm-gray">{unavailableText}</p>
        </div>
      )}
    </div>
  );
}
