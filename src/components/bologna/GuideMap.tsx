// 28Nov2026 - Used Claude Code to add the Google Map with category pins for the Bologna guide
"use client";

import { useEffect, useRef, useState } from "react";
import { GUIDE_PLACES, type GuidePlace } from "@/lib/bolognaGuide";
import { pinSvg } from "@/components/bologna/GuideIcons";

/**
 * Browser key for the Maps JavaScript API. A dedicated key restricted to the site's
 * domains is safest; falls back to the key the Places address lookup already uses.
 */
const MAPS_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_JS_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

/** Warm, quiet base map in the R&R palette; Google's own POIs hidden so only our pins show. */
const MAP_STYLES: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#f7f4f1" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#6b6259" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#f7f4f1" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ visibility: "on" }, { color: "#e3e9df" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#ffffff" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#efe3d2" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8a7f74" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#cdd9d2" }] },
  { featureType: "administrative", elementType: "geometry.stroke", stylers: [{ color: "#e5dfd7" }] },
];

declare global {
  interface Window {
    __rrMapsReady?: () => void;
    gm_authFailure?: () => void;
  }
}

let mapsPromise: Promise<void> | null = null;

const CITY_CENTER = { lat: 44.4939, lng: 11.3432 };
/** Places farther than this from Piazza Maggiore (San Luca, the San Luca portico) don't drive the default framing. */
const CENTER_RADIUS_KM = 2;

function kmFromCenter(p: GuidePlace) {
  const dLat = (p.lat - CITY_CENTER.lat) * 111;
  const dLng = (p.lng - CITY_CENTER.lng) * 111 * Math.cos((CITY_CENTER.lat * Math.PI) / 180);
  return Math.hypot(dLat, dLng);
}

/** Frame the visible pins, preferring the walkable center so its pins don't pile up. */
function frame(map: google.maps.Map, places: GuidePlace[]) {
  const central = places.filter((p) => kmFromCenter(p) <= CENTER_RADIUS_KM);
  const target = central.length >= 2 ? central : places;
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

function loadGoogleMaps(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no window"));
  if (window.google?.maps?.Map) return Promise.resolve();
  if (mapsPromise) return mapsPromise;
  mapsPromise = new Promise<void>((resolve, reject) => {
    window.__rrMapsReady = () => resolve();
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      MAPS_KEY,
    )}&v=weekly&loading=async&callback=__rrMapsReady`;
    script.async = true;
    script.onerror = () => {
      mapsPromise = null;
      reject(new Error("Google Maps failed to load"));
    };
    document.head.appendChild(script);
  });
  return mapsPromise;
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

  const position = new google.maps.LatLng(place.lat, place.lng);

  class Pin extends google.maps.OverlayView {
    onAdd() {
      google.maps.OverlayView.preventMapHitsAndGesturesFrom(el);
      this.getPanes()?.overlayMouseTarget.appendChild(el);
    }
    draw() {
      const point = this.getProjection()?.fromLatLngToDivPixel(position);
      if (!point) return;
      el.style.left = `${point.x}px`;
      el.style.top = `${point.y}px`;
    }
    onRemove() {
      el.remove();
    }
  }

  const overlay = new Pin();
  overlay.setMap(map);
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
          gestureHandling: "cooperative",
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
