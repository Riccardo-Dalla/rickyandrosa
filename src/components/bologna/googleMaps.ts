// 29Nov2026 - Used Claude Code to share the Google Maps loader, style and HTML pins between guide maps
"use client";

/**
 * Browser key for the Maps JavaScript API. A dedicated key restricted to the site's
 * domains is safest; falls back to the key the Places address lookup already uses.
 */
export const MAPS_KEY =
  process.env.NEXT_PUBLIC_GOOGLE_MAPS_JS_KEY || process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";

/** Warm, quiet base map in the R&R palette; Google's own POIs hidden so only our pins show. */
export const MAP_STYLES: google.maps.MapTypeStyle[] = [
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

export function loadGoogleMaps(): Promise<void> {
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

/** Places a DOM element on the map at `position` (bottom-center anchored by the element's own CSS). */
export function createHtmlOverlay(
  map: google.maps.Map,
  position: google.maps.LatLngLiteral,
  el: HTMLElement,
): google.maps.OverlayView {
  const latLng = new google.maps.LatLng(position.lat, position.lng);
  class HtmlOverlay extends google.maps.OverlayView {
    onAdd() {
      google.maps.OverlayView.preventMapHitsAndGesturesFrom(el);
      this.getPanes()?.overlayMouseTarget.appendChild(el);
    }
    draw() {
      const point = this.getProjection()?.fromLatLngToDivPixel(latLng);
      if (!point) return;
      el.style.left = `${point.x}px`;
      el.style.top = `${point.y}px`;
    }
    onRemove() {
      el.remove();
    }
  }
  const overlay = new HtmlOverlay();
  overlay.setMap(map);
  return overlay;
}
