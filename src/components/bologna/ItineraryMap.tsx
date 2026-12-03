// 03Dec2026 - Used Claude Code to number Le Stanze and Diana as the last stops on the one-day map
// 30Nov2026 - Used Claude Code to add the Bologna in One Day map: numbered stops and the stored walking route (OpenStreetMap)
"use client";

import { useEffect, useRef, useState } from "react";
import { googleMapsUrl, itineraryStops, placeById } from "@/lib/bolognaGuide";
import { ITINERARY_ROUTE } from "@/lib/itineraryRoute";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

/** Gold numbered disc for a walking stop (same language as the list beside it). */
function numberPin(n: number) {
  return `<span style="display:flex;height:28px;width:28px;align-items:center;justify-content:center;border-radius:9999px;background:#C5A47E;color:#1F3A2E;font:600 12px/1 Inter,system-ui,sans-serif;box-shadow:0 0 0 2px #F7F4F1,0 4px 10px rgba(0,0,0,.25)">${n}</span>`;
}

export function ItineraryMap({ label, unavailableText }: { label: string; unavailableText: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY);

  useEffect(() => {
    if (!MAPS_KEY) return;
    let cancelled = false;
    const overlays: google.maps.OverlayView[] = [];
    let line: google.maps.Polyline | null = null;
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

        // The numbered walking stops, in order.
        const walking = itineraryStops().map((p) => p.id);
        const dayIds = walking;
        dayIds.forEach((id) => {
          const place = placeById(id);
          const n = walking.indexOf(id);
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

        // The walking route along the streets (stored; see itineraryRoute.ts).
        line = new google.maps.Polyline({
          map,
          path: ITINERARY_ROUTE.map(([lat, lng]) => ({ lat, lng })),
          strokeColor: "#1F3A2E",
          strokeOpacity: 0.8,
          strokeWeight: 3.5,
        });

        // Frame the walkable center; San Luca (up on the hill) stays a short pan away.
        const center = { lat: 44.4939, lng: 11.3432 };
        const near = dayIds.map(placeById).filter((p) => Math.hypot((p.lat - center.lat) * 111, (p.lng - center.lng) * 79) <= 1.5);
        const frameBounds = new google.maps.LatLngBounds();
        (near.length >= 2 ? near : dayIds.map(placeById)).forEach((p) => frameBounds.extend({ lat: p.lat, lng: p.lng }));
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
      line?.setMap(null);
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
