// 28Nov2026 - Used Claude Code to add the Google Map with category pins for the Bologna guide
// 16Dec2026 - Used Composer via Cursor to frame San Luca + center sights in sightseeing zoom
"use client";

import { useEffect, useRef, useState } from "react";
import { GUIDE_PLACES, type GuidePlace } from "@/lib/bolognaGuide";
import { pinSvg } from "@/components/bologna/GuideIcons";
import { MAPS_KEY, MAP_STYLES, createHtmlOverlay, loadGoogleMaps } from "@/components/bologna/googleMaps";

const CITY_CENTER = { lat: 44.4939, lng: 11.3432 };
/** Walkable-center radius. Far pins (San Luca) are still included when any visible pin is outside it. */
const CENTER_RADIUS_KM = 2;

function kmFromCenter(p: GuidePlace) {
  const dLat = (p.lat - CITY_CENTER.lat) * 111;
  const dLng = (p.lng - CITY_CENTER.lng) * 111 * Math.cos((CITY_CENTER.lat * Math.PI) / 180);
  return Math.hypot(dLat, dLng);
}

/** Frame visible pins. If any lie outside the walkable center (San Luca), include all so west hills fit. */
function frame(map: google.maps.Map, places: GuidePlace[]) {
  const central = places.filter((p) => kmFromCenter(p) <= CENTER_RADIUS_KM);
  const far = places.filter((p) => kmFromCenter(p) > CENTER_RADIUS_KM);
  const target = far.length > 0 ? places : central.length >= 2 ? central : places;
  if (target.length === 0) return;
  if (target.length === 1) {
    map.panTo({ lat: target[0].lat, lng: target[0].lng });
    map.setZoom(15);
    return;
  }
  const bounds = new google.maps.LatLngBounds();
  target.forEach((p) => bounds.extend({ lat: p.lat, lng: p.lng }));
  map.fitBounds(bounds, { top: 70, right: 40, bottom: 30, left: 40 });
}

interface PinHandle {
  el: HTMLButtonElement;
  overlay: google.maps.OverlayView;
}

/** HTML pin on the map, so it can use our SVG and CSS (no Map ID or deprecated Marker needed). */
function createPin(map: google.maps.Map, place: GuidePlace, onClick: () => void): PinHandle {
  const el = document.createElement("button");
  el.type = "button";
  el.setAttribute("aria-label", place.name);
  el.title = place.name;
  el.className =
    "absolute -translate-x-1/2 -translate-y-full cursor-pointer border-0 bg-transparent p-0 transition-transform duration-200 ease-out hover:z-30 hover:scale-110 data-[active=true]:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rr-gold";
  el.style.transformOrigin = "50% 100%";
  el.innerHTML = pinSvg(place.category);
  el.addEventListener("click", (e) => {
    e.stopPropagation();
    onClick();
  });

  const overlay = createHtmlOverlay(map, { lat: place.lat, lng: place.lng }, el);
  return { el, overlay };
}

export interface GuideMapProps {
  visibleIds: string[];
  activeId: string | null;
  /** Changes whenever the map should pan to `focus.id` (e.g. a place was clicked in the list). */
  focus: { id: string; n: number } | null;
  onSelect: (id: string) => void;
  label: string;
  unavailableText: string;
}

export function GuideMap({ visibleIds, activeId, focus, onSelect, label, unavailableText }: GuideMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const pinsRef = useRef<Map<string, PinHandle>>(new Map());
  const onSelectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(!MAPS_KEY);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Load the API and create the map + every pin once.
  useEffect(() => {
    if (!MAPS_KEY) return;
    let cancelled = false;
    // Google calls this on key problems (API not enabled, referrer not allowed, ...).
    window.gm_authFailure = () => setFailed(true);

    loadGoogleMaps()
      .then(() => {
        if (cancelled || !containerRef.current) return;
        const map = new google.maps.Map(containerRef.current, {
          center: CITY_CENTER,
          zoom: 14,
          styles: MAP_STYLES,
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
          // Desktop: scroll / two-finger trackpad zooms without Ctrl. Touch: keep one-finger page scrolling.
          // One finger pans the map on phones too (scroll the page with a finger outside the map)
          gestureHandling: "greedy",
          backgroundColor: "#f7f4f1",
        });
        mapRef.current = map;
        for (const place of GUIDE_PLACES) {
          pinsRef.current.set(
            place.id,
            createPin(map, place, () => onSelectRef.current(place.id)),
          );
        }
        // Frame once the map has its real size (it mounts inside a sticky panel).
        google.maps.event.addListenerOnce(map, "idle", () => {
          if (!cancelled) setReady(true);
        });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });

    const pins = pinsRef.current;
    return () => {
      cancelled = true;
      pins.forEach((p) => p.overlay.setMap(null));
      pins.clear();
      mapRef.current = null;
    };
  }, []);

  // Show only the filtered pins and frame them.
  const visibleKey = visibleIds.join(",");
  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map) return;
    const visible = new Set(visibleKey.split(","));
    for (const place of GUIDE_PLACES) {
      const pin = pinsRef.current.get(place.id);
      if (pin) pin.el.style.display = visible.has(place.id) ? "" : "none";
    }
    frame(map, GUIDE_PLACES.filter((p) => visible.has(p.id)));
  }, [ready, visibleKey]);

  // Highlight the active place.
  useEffect(() => {
    pinsRef.current.forEach((pin, id) => {
      const active = id === activeId;
      pin.el.dataset.active = String(active);
      pin.el.style.zIndex = active ? "10" : "";
    });
  }, [activeId, ready]);

  // Pan to a place picked in the list.
  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map || !focus) return;
    const place = GUIDE_PLACES.find((p) => p.id === focus.id);
    if (!place) return;
    map.panTo({ lat: place.lat, lng: place.lng });
    if ((map.getZoom() ?? 0) < 15) map.setZoom(15);
  }, [focus, ready]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-rr-cream" role="region" aria-label={label}>
      <div ref={containerRef} className="h-full w-full" />
      {!ready && !failed && <div className="absolute inset-0 animate-pulse bg-rr-cream" />}
      {failed && (
        <div className="absolute inset-0 flex items-center justify-center bg-rr-cream p-8 text-center">
          <p className="max-w-xs font-serif text-base text-warm-gray">{unavailableText}</p>
        </div>
      )}
    </div>
  );
}
