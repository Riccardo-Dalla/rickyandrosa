// 11Dec2026 - Used Composer via Cursor to paint one-day route legs 7→8, 8→9, and 9→10 red
// 03Dec2026 - Used Claude Code to number Le Stanze and Diana as the last stops on the one-day map
// 30Nov2026 - Used Claude Code to add the Bologna in One Day map: numbered stops and the stored walking route (OpenStreetMap)
// 16Dec2026 - Used Composer via Cursor to replace red climb with train icons; Piazza Galvani start/end
// 16Dec2026 - Used Composer via Cursor to swap along-route train markers for a dashed San Luca polyline
// 16Dec2026 - Used Composer via Cursor to dash San Luca return leg 8→9 (same style as climb)
// 16Dec2026 - Used Composer via Cursor to drop Galvani/San Luca pins; dash only Galvani↔San Luca legs
// 16Dec2026 - Used Composer via Cursor to restore San Luca numbered map pin (stop 8)
"use client";

import { useEffect, useRef, useState } from "react";
import { googleMapsUrl, itineraryStops, placeById, PIAZZA_GALVANI, type GuidePlace } from "@/lib/bolognaGuide";
import { ITINERARY_ROUTE } from "@/lib/itineraryRoute";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

const ROUTE_GREEN = "#1F3A2E";

/** Gold numbered disc for a walking stop (same language as the list beside it). */
function numberPin(n: number) {
  return `<span style="display:flex;height:28px;width:28px;align-items:center;justify-content:center;border-radius:9999px;background:#C5A47E;color:#1F3A2E;font:600 12px/1 Inter,system-ui,sans-serif;box-shadow:0 0 0 2px #F7F4F1,0 4px 10px rgba(0,0,0,.25)">${n}</span>`;
}

/** Nearest route-point index for each stop, walking forward along the stored path. */
function routeIndicesForStops(stops: GuidePlace[]): number[] {
  const indices: number[] = [];
  let start = 0;
  for (const stop of stops) {
    let bestI = start;
    let bestD = Number.POSITIVE_INFINITY;
    for (let i = start; i < ITINERARY_ROUTE.length; i++) {
      const [lat, lng] = ITINERARY_ROUTE[i];
      const d = (lat - stop.lat) ** 2 + (lng - stop.lng) ** 2;
      if (d < bestD) {
        bestD = d;
        bestI = i;
      }
    }
    indices.push(bestI);
    start = bestI;
  }
  return indices;
}

/** Nearest route point to `target` within inclusive index range. */
function nearestRouteIndex(
  target: { lat: number; lng: number },
  from: number,
  to: number,
): number {
  let bestI = from;
  let bestD = Number.POSITIVE_INFINITY;
  for (let i = from; i <= to; i++) {
    const [lat, lng] = ITINERARY_ROUTE[i];
    const d = (lat - target.lat) ** 2 + (lng - target.lng) ** 2;
    if (d < bestD) {
      bestD = d;
      bestI = i;
    }
  }
  return bestI;
}

function pathSlice(fromIdx: number, toIdx: number): google.maps.LatLngLiteral[] {
  return ITINERARY_ROUTE.slice(fromIdx, toIdx + 1).map(([lat, lng]) => ({ lat, lng }));
}

function solidPolyline(map: google.maps.Map, path: google.maps.LatLngLiteral[]) {
  return new google.maps.Polyline({
    map,
    path,
    strokeColor: ROUTE_GREEN,
    strokeOpacity: 0.8,
    strokeWeight: 3.5,
  });
}

/** Trenino climb/return: dashed green (hide solid stroke, repeat short line symbols). */
function dashedPolyline(map: google.maps.Map, path: google.maps.LatLngLiteral[]) {
  return new google.maps.Polyline({
    map,
    path,
    strokeColor: ROUTE_GREEN,
    strokeOpacity: 0,
    strokeWeight: 3.5,
    icons: [
      {
        icon: {
          path: "M 0,-1 0,1",
          strokeOpacity: 0.85,
          strokeColor: ROUTE_GREEN,
          scale: 3,
        },
        offset: "0",
        repeat: "14px",
      },
    ],
  });
}

export function ItineraryMap({ label, unavailableText }: { label: string; unavailableText: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY);

  useEffect(() => {
    if (!MAPS_KEY) return;
    let cancelled = false;
    const overlays: google.maps.OverlayView[] = [];
    const lines: google.maps.Polyline[] = [];
    window.gm_authFailure = () => setFailed(true);

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const map = new google.maps.Map(containerRef.current, {
          center: { lat: 44.4939, lng: 11.3432 },
          zoom: 15,
          styles: MAP_STYLES,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          // One finger pans the map on phones too (scroll the page with a finger outside the map)
          gestureHandling: "greedy",
          backgroundColor: "#f7f4f1",
        });

        // Numbered walking stops (including San Luca as stop 8).
        const walking = itineraryStops();
        const dayIds = walking.map((p) => p.id);
        dayIds.forEach((id) => {
          const place = placeById(id);
          const n = walking.findIndex((p) => p.id === id);
          const el = document.createElement("a");
          el.href = googleMapsUrl(place);
          el.target = "_blank";
          el.rel = "noopener noreferrer";
          el.title = place.name;
          el.setAttribute("aria-label", place.name);
          el.className = "absolute z-10 block -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110";
          el.innerHTML = numberPin(n + 1);
          overlays.push(createHtmlOverlay(map, { lat: place.lat, lng: place.lng }, el));
        });

        // One polyline per stop-to-stop leg; only Galvani↔San Luca (climb + return) is dashed.
        const routeIdx = routeIndicesForStops(walking);
        const sanLucaStop = walking.findIndex((p) => p.id === "san-luca");
        const galvaniClimb =
          sanLucaStop > 0
            ? nearestRouteIndex(PIAZZA_GALVANI, routeIdx[sanLucaStop - 1], routeIdx[sanLucaStop])
            : -1;
        const galvaniReturn =
          sanLucaStop >= 0 && sanLucaStop < routeIdx.length - 1
            ? nearestRouteIndex(PIAZZA_GALVANI, routeIdx[sanLucaStop], routeIdx[sanLucaStop + 1])
            : -1;

        for (let leg = 0; leg < routeIdx.length - 1; leg++) {
          const from = routeIdx[leg];
          const to = routeIdx[leg + 1];
          if (to <= from) continue;

          if (leg === sanLucaStop - 1 && galvaniClimb >= from && galvaniClimb <= to) {
            // Approach Galvani solid; Galvani → San Luca dashed (climb).
            if (galvaniClimb > from) lines.push(solidPolyline(map, pathSlice(from, galvaniClimb)));
            if (to > galvaniClimb) lines.push(dashedPolyline(map, pathSlice(galvaniClimb, to)));
          } else if (leg === sanLucaStop && galvaniReturn >= from && galvaniReturn <= to) {
            // San Luca → Galvani dashed (return); onward solid.
            if (galvaniReturn > from) lines.push(dashedPolyline(map, pathSlice(from, galvaniReturn)));
            if (to > galvaniReturn) lines.push(solidPolyline(map, pathSlice(galvaniReturn, to)));
          } else {
            lines.push(solidPolyline(map, pathSlice(from, to)));
          }
        }

        // Frame center + San Luca so the trenino climb fits.
        const frameBounds = new google.maps.LatLngBounds();
        dayIds.map(placeById).forEach((p) => frameBounds.extend({ lat: p.lat, lng: p.lng }));
        frameBounds.extend({ lat: PIAZZA_GALVANI.lat, lng: PIAZZA_GALVANI.lng });
        map.fitBounds(frameBounds, { top: 40, right: 40, bottom: 40, left: 40 });
        google.maps.event.addListenerOnce(map, "idle", () => {
          if (!cancelled) setReady(true);
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
      overlays.forEach((o) => o.setMap(null));
      lines.forEach((l) => l.setMap(null));
    };
  }, []);

  return (
    <div className="relative h-full w-full overflow-hidden bg-rr-cream" role="region" aria-label={label}>
      <div ref={containerRef} className="h-full w-full" />
      {ready && (
        <p className="pointer-events-none absolute bottom-6 left-2 rounded bg-white/80 px-1.5 py-0.5 font-sans text-[9px] text-warm-gray">
          Route © OpenStreetMap contributors
        </p>
      )}
      {!ready && !failed && <div className="absolute inset-0 animate-pulse bg-rr-cream" />}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-rr-cream p-8 text-center">
          <p className="max-w-xs font-serif text-base text-warm-gray">{unavailableText}</p>
        </div>
      )}
    </div>
  );
}
