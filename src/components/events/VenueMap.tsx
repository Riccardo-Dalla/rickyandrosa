// 29Nov2026 - Used Claude Code to add a single-venue Google Map for the Events page
"use client";

import { useEffect, useRef, useState } from "react";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

const PIN_SVG = `<svg width="34" height="43" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M20 49c-1.2 0-2-1-2.6-1.9C11.6 38.6 2 29.4 2 19.5 2 9.3 10.1 1.5 20 1.5S38 9.3 38 19.5c0 9.9-9.6 19.1-15.4 27.6C22 48 21.2 49 20 49Z" fill="#C5A47E" stroke="#F7F4F1" stroke-width="2.5"/>
  <circle cx="20" cy="19.5" r="6" fill="#1F3A2E"/>
</svg>`;

export function VenueMap({
  lat,
  lng,
  zoom,
  label,
  unavailableText,
}: {
  lat: number;
  lng: number;
  zoom: number;
  label: string;
  unavailableText: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY);

  useEffect(() => {
    if (!MAPS_KEY) return;
    let cancelled = false;
    let overlay: google.maps.OverlayView | null = null;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const map = new google.maps.Map(containerRef.current, {
          center: { lat, lng },
          zoom,
          styles: MAP_STYLES,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          // Desktop: scroll / two-finger trackpad zooms without Ctrl. Touch: keep page scrolling.
          // One finger pans the map on phones too (scroll the page with a finger outside the map)
          gestureHandling: "greedy",
          backgroundColor: "#f7f4f1",
        });
        const el = document.createElement("div");
        el.className = "pointer-events-none absolute -translate-x-1/2 -translate-y-full";
        el.innerHTML = PIN_SVG;
        overlay = createHtmlOverlay(map, { lat, lng }, el);
        google.maps.event.addListenerOnce(map, "idle", () => {
          if (!cancelled) setReady(true);
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
      overlay?.setMap(null);
    };
  }, [lat, lng, zoom]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-rr-cream" role="region" aria-label={label}>
      <div ref={containerRef} className="h-full w-full" />
      {!ready && !failed && <div className="absolute inset-0 animate-pulse bg-rr-cream" />}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-rr-cream p-6 text-center">
          <p className="font-serif text-sm text-warm-gray">{unavailableText}</p>
        </div>
      )}
    </div>
  );
}
