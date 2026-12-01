// 01Dec2026 - Used Claude Code to add the small hotels map with the recommended area highlighted (static, no zoom buttons)
"use client";

import { useEffect, useRef, useState } from "react";
import { HOTELS } from "@/lib/hotels";
import { CENTRO_STORICO } from "@/lib/bolognaCentro";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

/** Small static square map: the recommended area shaded in gold, the hotels as dots (the wedding hotel is larger). */
export function HotelsMap({
  label,
  centroLabel,
  size,
  className = "",
}: {
  label: string;
  centroLabel: string;
  /** Side of the square in px */
  size: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY);

  useEffect(() => {
    if (!MAPS_KEY) return;
    let cancelled = false;
    const overlays: google.maps.OverlayView[] = [];
    let area: google.maps.Polygon | null = null;
    window.gm_authFailure = () => setFailed(true);

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const map = new google.maps.Map(containerRef.current, {
          center: { lat: 44.4939, lng: 11.3432 },
          zoom: 14,
          styles: MAP_STYLES,
          disableDefaultUI: true,
          zoomControl: false,
          clickableIcons: false,
          // A picture, not a tool: no panning, zooming or keyboard controls
          gestureHandling: "none",
          keyboardShortcuts: false,
          disableDoubleClickZoom: true,
          isFractionalZoomEnabled: true,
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

        HOTELS.forEach((hotel) => {
          const el = document.createElement("span");
          el.title = hotel.name;
          el.className = "absolute block -translate-x-1/2 -translate-y-1/2";
          const size = hotel.featured ? 16 : 11;
          el.innerHTML = `<span style="display:block;height:${size}px;width:${size}px;border-radius:9999px;background:#1F3A2E;box-shadow:0 0 0 2px #F7F4F1${hotel.featured ? ",0 0 0 4px #C5A47E" : ""},0 3px 8px rgba(0,0,0,.3)"></span>`;
          overlays.push(createHtmlOverlay(map, { lat: hotel.lat, lng: hotel.lng }, el));
        });

        const bounds = new google.maps.LatLngBounds();
        path.forEach((p) => bounds.extend(p));
        // Fit the whole outline as snugly as the square allows (fractional zoom, so no wasted margin)
        map.fitBounds(bounds, 20);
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
      area?.setMap(null);
    };
  }, []);

  return (
    <div className={`relative overflow-hidden bg-rr-cream ${className}`} style={{ width: size, height: size }} role="region" aria-label={label}>
      <div ref={containerRef} className="h-full w-full" />
      {ready && (
        <p className="pointer-events-none absolute left-1.5 top-1.5 flex items-center gap-1 whitespace-nowrap rounded-full bg-white/90 px-1.5 py-0.5 font-sans text-[7px] font-medium uppercase tracking-[0.1em] text-rr-green shadow-sm md:bottom-2 md:left-2 md:top-auto md:gap-1.5 md:px-2.5 md:py-1 md:text-[9px] md:tracking-[0.18em]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-sm border border-[#B08B5B] bg-[#C5A47E]/50 md:h-2 md:w-2" />
          {centroLabel}
        </p>
      )}
      {!ready && !failed && <div className="absolute inset-0 animate-pulse bg-rr-cream" />}
    </div>
  );
}
