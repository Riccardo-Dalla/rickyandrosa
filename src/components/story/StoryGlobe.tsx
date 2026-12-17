// 17Dec2026 - Used Composer via Cursor to add ~10% more spacing throughout Our Adventures
// 17Dec2026 - Used Composer via Cursor to vertically center globe between intro and RSVP
// 17Dec2026 - Used Composer via Cursor to try cream Adventures bg (swap with Story green; green top wave)
// 17Dec2026 - Used Composer via Cursor to place Our Adventures after Our Story (id + cream→green wave; drop reel scroll cue)
// 17Dec2026 - Used Composer via Cursor to lead with green Adventures globe above cream story reel
// 17Dec2026 - Used Composer via Cursor to tighten space above/below Adventures globe
// 17Dec2026 - Used Composer via Cursor to drop StoryGlobe canvas-fail fallback (always show globe + StoryReel)
// 16Dec2026 - Used Composer via Cursor to soften StoryGlobe pin bounce (3.6s, sin^4)
// 16Dec2026 - Used Composer via Cursor to restore StoryGlobe gold pins + slower sin² bounce
// 16Dec2026 - Used Composer via Cursor to draw StoryGlobe map-pin markers with slow bounce
// 16Dec2026 - Used Composer via Cursor to reset StoryGlobe zoom/rotation on zoom-out + leave viewport
// 16Dec2026 - Used Composer via Cursor to fix StoryGlobe zoom (undefined reduce killed RAF)
// 16Dec2026 - Used Composer via Cursor to soft-coral StoryGlobe pins + wheel/pinch/dblclick zoom
// 16Dec2026 - Used Composer via Cursor to smooth StoryGlobe polaroid + pin lerp motion
// 16Dec2026 - Used Composer via Cursor to strengthen globe pin dots for first open
// 11Dec2026 - Used Composer via Cursor to center incomplete last polaroid row (flex-wrap justify-center)
// 11Dec2026 - Used Composer via Cursor to pin-anchor all place polaroids (drop high stage-center grid)
// 11Dec2026 - Used Composer via Cursor to lowercase Our story in globe aria-label
// 11Dec2026 - Used Composer via Cursor to drop Our Story title from globe (title now sits above StoryReel)
// 11Dec2026 - Used Composer via Cursor to add Our adventures title above globe intro tagline
// 11Dec2026 - Used Composer via Cursor to enlarge pin dots + darken land/sea; fan/grid polaroids; clamp glow
// 11Dec2026 - Used Composer via Cursor to shrink Our Story globe pin dots ~25% (keep under-disc + cream stroke)
// 11Dec2026 - Used Composer via Cursor to match singles globe drag/momentum/auto-spin; ignore pager pointer capture
// 11Dec2026 - Used Composer via Cursor to show all place polaroids at once (fan/grid); clamp glow inside canvas
// 11Dec2026 - Used Composer via Cursor to zoom globe out (0.54→0.46); restore pin labels; pin-side photo pager
// 11Dec2026 - Used Composer via Cursor to zoom globe in (radius 0.42→0.54); country caption + multi-moment pager
// 11Dec2026 - Used Composer via Cursor to hide date/text caption under the globe when a pin is selected
// 11Dec2026 - Used Composer via Cursor to remove Drag / Trascina hint under Our Story globe
// 11Dec2026 - Used Composer via Cursor to drop pin labels; anchor polaroids below the selected city pin
// 11Dec2026 - Used Composer via Cursor to show TIMELINE polaroids when a globe city pin is selected
// 11Dec2026 - Used Composer via Cursor to add homepage-style scroll arrow and drop the intro vertical line
// 11Dec2026 - Used Composer via Cursor to make the Our Story globe free-spin + drag (canvas 2D, no WebGL)
// 03Dec2026 - Used Claude Code to let a story moment zoom out to a whole region with its polaroids in the middle of the screen
// 01Dec2026 - Used Claude Code to draw the Our Story globe on a plain canvas (country outlines from a bundled file): no WebGL, no map tiles, no network
// 01Dec2026 - Used Claude Code to build the Our Story globe: scrolling flies a turning globe from place to place and drops each photo in as a polaroid
"use client";

import { useEffect, useRef, useState } from "react";
import { geoCentroid, geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world110 from "world-atlas/countries-110m.json";
import { Polaroid } from "@/components/story/Polaroid";
import { pinyonScript } from "@/lib/fonts";
import { useI18n } from "@/lib/i18n/context";
import {
  GLOBE_PLACE_IDS,
  PLACES,
  STORY_COPY,
  photosForPlace,
  placePinLabel,
  type PlaceId,
} from "@/lib/ourStoryTimeline";

/** Brand gold (--color-rr-gold) for idle map pins. */
const PIN_IDLE = "#C5A47E";
/** Brighter gold for selected pin (prior GOLD variant). */
const PIN_SELECTED = "#E3C78A";
/** Per-frame lerp at 60fps; applied time-scaled in the tick so low FPS does not stutter. */
const LERP_SPEED = 0.032;
const FRICTION = 0.965;
const MIN_VELOCITY = 0.0002;
/** How fast polaroid anchor follows the projected pin (1/s). */
const PIN_FOLLOW = 14;
const TILT_LAT = 26;
/**
 * Orthographic scale as a fraction of min(canvas W,H).
 * Diameter = 2 * frac * size — must stay < 1 or the sphere clips the square canvas.
 * 0.42 original; 0.54 clipped; 0.46 fits sphere with ~8% padding.
 * Halo wants GLOW_OUTER_MUL * radius but is clamped to the canvas edge so it never squares off.
 * User zoom multiplies this (ZOOM_MIN…ZOOM_MAX) so clusters can be inspected.
 */
const GLOBE_RADIUS_FRAC = 0.46;
/** Relative zoom: 1 = default fit; below = more world; above = into clusters (may clip sphere). */
const ZOOM_MIN = 0.7;
const ZOOM_MAX = 2.0;
const ZOOM_DEFAULT = 1;
/** Home longitude (matches lngRef initial). Latitude tilt stays TILT_LAT. */
const LNG_DEFAULT = -45;
/** Zoom-out that lands at/near ZOOM_MIN triggers soft home to ZOOM_DEFAULT + LNG_DEFAULT. */
const ZOOM_HOME_EPS = 0.012;
const HOME_LERP = 0.055;
const ZOOM_WHEEL_SENS = 0.00135;
const ZOOM_DBLCLICK_STEP = 1.28;
const GLOW_OUTER_MUL = 1.18;
const GLOW_INNER_MUL = 0.98;
/** Map-pin head radius (idle / selected). Tip sits on the geo point. */
const PIN_R = 6.5;
const PIN_R_SELECTED = 8;
/** Tip-to-head-center length as multiple of head radius (~classic teardrop). */
const PIN_TIP_MUL = 2.45;
const PIN_HIT = 28;
/** Soft idle hop: period seconds, amplitude px upward from tip rest. */
const PIN_BOUNCE_PERIOD = 3.6;
const PIN_BOUNCE_AMP = 2.2;

function clampZoom(z: number) {
  return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
}

/** Classic map-pin silhouette; tip at (tipX, tipY), head above. */
function traceMapPin(ctx: CanvasRenderingContext2D, tipX: number, tipY: number, headR: number) {
  const tipLen = headR * PIN_TIP_MUL;
  const cx = tipX;
  const cy = tipY - tipLen;
  ctx.beginPath();
  ctx.moveTo(tipX, tipY);
  ctx.bezierCurveTo(tipX - headR * 0.12, tipY - tipLen * 0.32, cx - headR, cy + headR * 0.55, cx - headR, cy);
  ctx.arc(cx, cy, headR, Math.PI, 0, false);
  ctx.bezierCurveTo(cx + headR, cy + headR * 0.55, tipX + headR * 0.12, tipY - tipLen * 0.32, tipX, tipY);
  ctx.closePath();
}

function pinBounceY(nowMs: number, phaseOffset: number, reduceMotion: boolean) {
  if (reduceMotion) return 0;
  const t = (nowMs / 1000) * ((Math.PI * 2) / PIN_BOUNCE_PERIOD) + phaseOffset;
  // sin^4: always lifts, flatter landings than sin², C1 at rest/apex (no abs cusp).
  const s = Math.sin(t);
  const s2 = s * s;
  return -PIN_BOUNCE_AMP * (s2 * s2);
}

type Country = { name: string; shape: GeoPermissibleObjects; lng: number; lat: number; radius: number };

function toCountries(topo: Topology): Country[] {
  const fc = feature(topo, topo.objects.countries as GeometryCollection) as unknown as {
    features: { properties?: { name?: string }; geometry: { type: string; coordinates: unknown } }[];
  };
  return fc.features
    .filter((f) => f.geometry)
    .map((f) => {
      const shape = f as unknown as GeoPermissibleObjects;
      const [lng, lat] = geoCentroid(shape);
      let radius = 0;
      const walk = (c: unknown) => {
        if (Array.isArray(c) && typeof c[0] === "number") {
          radius = Math.max(radius, geoDistance([lng, lat], c as [number, number]));
        } else if (Array.isArray(c)) {
          c.forEach(walk);
        }
      };
      walk(f.geometry.coordinates);
      return { name: f.properties?.name ?? "", shape, lng, lat, radius };
    });
}

const SPHERE: GeoPermissibleObjects = { type: "Sphere" };
const GRATICULE = geoGraticule10();

const PINS = GLOBE_PLACE_IDS.map((id) => ({ id, ...PLACES[id] }));

const soloWidth = "w-[min(40vw,170px)] sm:w-[min(32vw,220px)]";
const pairWidth = "w-[min(38vw,165px)] sm:w-[min(29vw,210px)]";
const trioWidth = "w-[min(29vw,125px)] sm:w-[min(22vw,170px)]";

function wrapDelta(a: number, b: number) {
  let d = b - a;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

type PlacePhoto = ReturnType<typeof photosForPlace>[number];

/** All polaroids for the selected place at once — fan for 2–3, wrap-grid for 4+; incomplete last row centered. */
function PlacePolaroids({ photos, locale }: { photos: PlacePhoto[]; locale: "en" | "it" }) {
  if (!photos.length) return null;
  const n = photos.length;
  const many = n > 3;
  // Flex wrap + justify-center: leftover 1–2 on last row sit under middle of full rows (CSS grid left-aligns orphans).
  const manyCell = "w-[calc((100%-4vw)/3)] sm:w-[calc((100%-2.25rem)/4)]";

  return (
    <div
      className="pointer-events-none absolute left-0 top-0 z-20 will-change-transform"
      style={{
        transform: "translate(calc(var(--pin-x, -999px) - 50%), calc(var(--pin-y, -999px) + 18px))",
      }}
      aria-hidden="true"
    >
      <div
        className={
          many
            ? "flex w-[min(92vw,520px)] flex-wrap items-end justify-center gap-[2vw] sm:gap-3"
            : "flex items-end justify-center gap-[2vw] sm:gap-3"
        }
      >
        {photos.map((p, k) => {
          const size = n === 1 ? soloWidth : n === 2 ? pairWidth : many ? manyCell : trioWidth;
          const tiltClass = n === 1 ? "rotate-2" : k % 2 ? "rotate-1" : "-rotate-3";
          return (
            <div
              key={p.photo}
              className={`${tiltClass} ${size} animate-[fade-in-up_560ms_cubic-bezier(0.22,1,0.36,1)]`}
              style={{ animationDelay: `${k * 45}ms` }}
            >
              <Polaroid moment={p} locale={locale} className="w-full" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StoryGlobe() {
  const { locale, t } = useI18n();
  const canvasEl = useRef<HTMLCanvasElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const lngRef = useRef(LNG_DEFAULT);
  const targetLngRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const pointerXRef = useRef(0);
  const velocityRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const zoomRef = useRef(ZOOM_DEFAULT);
  const selectedRef = useRef<PlaceId | null>(null);
  const localeRef = useRef(locale);
  const [selected, setSelected] = useState<PlaceId | null>(null);

  localeRef.current = locale;
  const selectedPhotos = selected ? photosForPlace(selected) : [];
  const hasPhotos = selectedPhotos.length > 0;

  useEffect(() => {
    selectedRef.current = selected;
    if (selected) {
      targetLngRef.current = PLACES[selected].lng;
    } else {
      targetLngRef.current = null;
    }
  }, [selected]);

  useEffect(() => {
    const canvas = canvasEl.current;
    const stageNode = stageEl.current;
    // No canvas/2d → skip draw loop; keep globe chrome + StoryReel below (no alternate reel UI).
    if (!canvas || !stageNode) return;
    const surface = canvas;
    const stage = stageNode;
    const ctx = surface.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let raf = 0;
    let last = performance.now();
    const coarse = toCountries(world110 as unknown as Topology);
    let fine: Country[] | null = null;
    let W = 0;
    let H = 0;
    let smoothPinX: number | null = null;
    let smoothPinY: number | null = null;
    let lastSelForPin: PlaceId | null = null;
    // Bounce only when motion is OK — keep mq listener local so RAF never reads undefined.
    let reduceMotion = false;
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduceMotion = () => {
      reduceMotion = motionMq.matches;
    };
    syncReduceMotion();
    motionMq.addEventListener("change", syncReduceMotion);

    const measure = () => {
      W = surface.clientWidth;
      H = surface.clientHeight;
    };
    measure();

    import("world-atlas/countries-50m.json")
      .then((m) => {
        if (!cancelled) fine = toCountries((m.default ?? m) as unknown as Topology);
      })
      .catch(() => {
        // Coarse outlines already on screen are enough
      });

    const globeRadius = () => Math.min(W, H) * GLOBE_RADIUS_FRAC * zoomRef.current;

    const hitTest = (clientX: number, clientY: number): PlaceId | null => {
      const rect = surface.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const cx = W / 2;
      const cy = H / 2;
      const radius = globeRadius();
      const projection = geoOrthographic()
        .translate([cx, cy])
        .scale(radius)
        .rotate([-lngRef.current, -TILT_LAT, 0])
        .clipAngle(90);
      let best: PlaceId | null = null;
      let bestDist = PIN_HIT;
      for (const pin of PINS) {
        if (geoDistance([pin.lng, pin.lat], [lngRef.current, TILT_LAT]) > Math.PI / 2 - 0.03) continue;
        const xy = projection([pin.lng, pin.lat]);
        if (!xy) continue;
        const d = Math.hypot(xy[0] - x, xy[1] - y);
        if (d < bestDist) {
          bestDist = d;
          best = pin.id;
        }
      }
      return best;
    };

    let dragTravel = 0;
    /** Active pointers for pinch-zoom (id → client coords). */
    const pointers = new Map<number, { x: number; y: number }>();
    let pinchStartDist = 0;
    let pinchStartZoom = ZOOM_DEFAULT;
    let pinching = false;
    let lastTapAt = 0;
    let lastTapX = 0;
    let lastTapY = 0;
    /** Soft ease back to ZOOM_DEFAULT + LNG_DEFAULT (zoom-out floor or leave viewport). */
    let homing = false;
    let wasInView = true;

    const beginHome = () => {
      if (homing) return;
      homing = true;
      velocityRef.current = 0;
      targetLngRef.current = null;
      draggingRef.current = false;
      pinching = false;
      setSelected(null);
    };

    const cancelHome = () => {
      homing = false;
    };

    const applyZoom = (next: number, opts?: { fromOut?: boolean }) => {
      const prev = zoomRef.current;
      const clamped = clampZoom(next);
      zoomRef.current = clamped;
      // Zoom-out that hits the floor → ease home (default zoom + home longitude).
      if (opts?.fromOut && clamped <= ZOOM_MIN + ZOOM_HOME_EPS && next <= prev) {
        beginHome();
      }
    };

    // Drag → momentum → lerp to pin; idle holds longitude (auto-spin off). Zoom via wheel/pinch/dbltap.
    const onPointerDown = (e: PointerEvent) => {
      // Same as singles: pager/buttons own the gesture; do not start a globe drag.
      if ((e.target as HTMLElement).closest("button, [data-globe-pager]")) return;
      cancelHome();
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      try {
        stage.setPointerCapture(e.pointerId);
      } catch {
        // Capture unsupported / already released
      }
      if (pointers.size === 2) {
        // Two fingers: pinch zoom; cancel single-finger drag/momentum.
        draggingRef.current = false;
        velocityRef.current = 0;
        pinching = true;
        const pts = [...pointers.values()];
        pinchStartDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        pinchStartZoom = zoomRef.current;
        targetLngRef.current = null;
        return;
      }
      draggingRef.current = true;
      dragTravel = 0;
      pinching = false;
      pointerXRef.current = e.clientX;
      velocityRef.current = 0;
      lastMoveTimeRef.current = performance.now();
      targetLngRef.current = null;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (pointers.has(e.pointerId)) {
        pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
      if (pinching && pointers.size >= 2) {
        const pts = [...pointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
        const next = pinchStartZoom * (dist / pinchStartDist);
        applyZoom(next, { fromOut: next < zoomRef.current || next < pinchStartZoom });
        return;
      }
      if (!draggingRef.current) return;
      const now = performance.now();
      const dt = now - lastMoveTimeRef.current;
      const dx = e.clientX - pointerXRef.current;
      pointerXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
      dragTravel += Math.abs(dx);
      const size = Math.max(1, Math.min(W, H));
      // Same gain as singles (dx / (size * 0.25)); Story stores degrees, singles stores radians.
      const instantVelocity = dt > 0 ? dx / (size * 0.25) / (dt / 16) : 0;
      velocityRef.current = velocityRef.current * 0.3 + instantVelocity * 0.7;
      lngRef.current -= (dx / (size * 0.25)) * (180 / Math.PI);
    };

    const onPointerUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
      if (pinching) {
        if (pointers.size < 2) {
          pinching = false;
          pinchStartDist = 0;
          // Resume pin lerp after pinch if a place is selected.
          if (selectedRef.current) {
            targetLngRef.current = PLACES[selectedRef.current].lng;
          }
        }
        try {
          stage.releasePointerCapture(e.pointerId);
        } catch {
          // Capture may already be released
        }
        return;
      }
      if (!draggingRef.current) return;
      draggingRef.current = false;
      try {
        stage.releasePointerCapture(e.pointerId);
      } catch {
        // Capture may already be released
      }
      const timeSinceLastMove = performance.now() - lastMoveTimeRef.current;
      if (timeSinceLastMove > 80) velocityRef.current = 0;

      // Short press = pin select / deselect (singles uses HTML pin buttons; we hit-test the canvas)
      if (dragTravel < 8) {
        const now = performance.now();
        const dbl =
          now - lastTapAt < 320 &&
          Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 28;
        lastTapAt = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
        // Double-tap / double-click: step zoom in (desktop click-to-zoom + mobile).
        if (dbl) {
          cancelHome();
          applyZoom(zoomRef.current * ZOOM_DBLCLICK_STEP);
          return;
        }
        const hit = hitTest(e.clientX, e.clientY);
        setSelected((cur) => (hit ? (cur === hit ? null : hit) : null));
        return;
      }
      // After a fling with a pin selected, re-engage lerp toward that pin (singles keeps targetPhi set)
      if (selectedRef.current) {
        targetLngRef.current = PLACES[selectedRef.current].lng;
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      // Trackpads send pixel deltas; mice often line/page — normalize roughly to pixels.
      const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * 40 : e.deltaY;
      const factor = Math.exp(-dy * ZOOM_WHEEL_SENS);
      const next = zoomRef.current * factor;
      if (factor > 1) cancelHome();
      applyZoom(next, { fromOut: factor < 1 });
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
    stage.addEventListener("wheel", onWheel, { passive: false });

    // Leave viewport (scroll away from globe) → home zoom + rotation.
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const inView = entry.isIntersecting && entry.intersectionRatio > 0.08;
        if (wasInView && !inView) beginHome();
        wasInView = inView;
      },
      { threshold: [0, 0.08, 0.2] },
    );
    io.observe(stage);

    function render(dt = 1 / 60) {
      if (cancelled || !ctx) return;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      if (!W || !H) return;
      if (surface.width !== Math.round(W * dpr) || surface.height !== Math.round(H * dpr)) {
        surface.width = Math.round(W * dpr);
        surface.height = Math.round(H * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const size = Math.min(W, H);
      const cx = W / 2;
      const cy = H / 2;
      const radius = globeRadius();
      const viewLng = lngRef.current;
      const viewLat = TILT_LAT;

      const projection = geoOrthographic()
        .translate([cx, cy])
        .scale(radius)
        .rotate([-viewLng, -viewLat, 0])
        .clipAngle(90)
        .precision(1);
      const path = geoPath(projection, ctx);

      // Glow must stay inside the canvas bitmap (overflow:visible cannot save canvas pixels).
      const glowOuter = Math.min(radius * GLOW_OUTER_MUL, size * 0.5 - 1.5);
      const glowInner = Math.min(radius * GLOW_INNER_MUL, glowOuter * 0.9);
      const glow = ctx.createRadialGradient(cx, cy, glowInner, cx, cy, glowOuter);
      glow.addColorStop(0, "rgba(227,199,138,0.28)");
      glow.addColorStop(1, "rgba(197,164,126,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, glowOuter, 0, Math.PI * 2);
      ctx.fill();

      // Slightly darker sea so gold pins read clearly
      const sea = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
      sea.addColorStop(0, "#1f3f31");
      sea.addColorStop(1, "#14281f");
      ctx.fillStyle = sea;
      ctx.beginPath();
      path(SPHERE);
      ctx.fill();

      ctx.lineWidth = 0.6;
      ctx.strokeStyle = "rgba(247,244,241,0.06)";
      ctx.beginPath();
      path(GRATICULE);
      ctx.stroke();

      const countries = fine ?? coarse;
      const farthest = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy));
      const seen = farthest >= radius ? Math.PI / 2 : Math.asin(farthest / radius);
      // Warmer-muted land (was bright cream) so pins pop
      ctx.fillStyle = "#D4C8B4";
      ctx.strokeStyle = "rgba(80,65,45,0.4)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (const c of countries) {
        if (geoDistance([c.lng, c.lat], [viewLng, viewLat]) - c.radius < seen + 0.02) path(c.shape);
      }
      ctx.fill();
      ctx.stroke();

      const centre: [number, number] = [viewLng, viewLat];
      const sel = selectedRef.current;
      const loc = localeRef.current;
      const nowMs = performance.now();
      let pinX = "-999px";
      let pinY = "-999px";
      PINS.forEach((pin, pinIndex) => {
        if (geoDistance([pin.lng, pin.lat], centre) > Math.PI / 2 - 0.03) return;
        const xy = projection([pin.lng, pin.lat]);
        if (!xy) return;
        const isNow = sel === pin.id;
        const headR = isNow ? PIN_R_SELECTED : PIN_R;
        const tipLen = headR * PIN_TIP_MUL;
        // Hit-test + polaroid anchor stay on geo tip; only the drawn pin hops.
        const bounce = pinBounceY(nowMs, pinIndex * 0.85, reduceMotion);
        const drawX = xy[0];
        const drawY = xy[1] + bounce;
        if (isNow) {
          pinX = `${xy[0]}px`;
          pinY = `${xy[1]}px`;
          ctx.fillStyle = "rgba(227,199,138,0.45)";
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], headR + 7, 0, Math.PI * 2);
          ctx.fill();
        }
        // Ground contact shadow (fixed at tip rest) so hop reads as a jump.
        ctx.fillStyle = "rgba(20,40,31,0.55)";
        ctx.beginPath();
        ctx.ellipse(xy[0], xy[1], headR * 0.55, headR * 0.28, 0, 0, Math.PI * 2);
        ctx.fill();
        // Gold map pin + cream stroke + inner eye
        ctx.fillStyle = isNow ? PIN_SELECTED : PIN_IDLE;
        traceMapPin(ctx, drawX, drawY, headR);
        ctx.fill();
        ctx.strokeStyle = "#F7F4F1";
        ctx.lineWidth = isNow ? 2.4 : 2;
        traceMapPin(ctx, drawX, drawY, headR);
        ctx.stroke();
        const eyeR = headR * 0.38;
        ctx.fillStyle = "#F7F4F1";
        ctx.beginPath();
        ctx.arc(drawX, drawY - tipLen, eyeR, 0, Math.PI * 2);
        ctx.fill();
        // Pin label: US → city; else country. Above bouncing head so polaroids below stay clear.
        if (isNow) {
          const text = placePinLabel(pin.id, loc);
          const labelY = drawY - tipLen - headR - 8;
          ctx.font = "600 12px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.lineWidth = 4;
          ctx.strokeStyle = "rgba(241,236,228,0.95)";
          ctx.fillStyle = "#1F3A2E";
          ctx.strokeText(text, drawX, labelY);
          ctx.fillText(text, drawX, labelY);
        }
      });
      // Polaroid overlay anchors to the selected pin via CSS vars on the stage.
      // Soft-follow the projected pin so globe rotation does not yank the prints.
      if (sel !== lastSelForPin) {
        lastSelForPin = sel;
        smoothPinX = null;
        smoothPinY = null;
      }
      if (pinX === "-999px" || pinY === "-999px") {
        smoothPinX = null;
        smoothPinY = null;
        stage.style.setProperty("--pin-x", "-999px");
        stage.style.setProperty("--pin-y", "-999px");
      } else {
        const tx = parseFloat(pinX);
        const ty = parseFloat(pinY);
        if (smoothPinX === null || smoothPinY === null) {
          smoothPinX = tx;
          smoothPinY = ty;
        } else {
          const pinBlend = 1 - Math.exp(-PIN_FOLLOW * dt);
          smoothPinX += (tx - smoothPinX) * pinBlend;
          smoothPinY += (ty - smoothPinY) * pinBlend;
        }
        stage.style.setProperty("--pin-x", `${smoothPinX}px`);
        stage.style.setProperty("--pin-y", `${smoothPinY}px`);
      }
    }

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const frameScale = dt * 60;

      // Soft home: ease zoom + longitude to defaults (no auto-spin).
      if (homing) {
        velocityRef.current = 0;
        targetLngRef.current = null;
        const homeAlpha = 1 - Math.pow(1 - HOME_LERP, frameScale);
        zoomRef.current += (ZOOM_DEFAULT - zoomRef.current) * homeAlpha;
        lngRef.current += wrapDelta(lngRef.current, LNG_DEFAULT) * homeAlpha;
        if (
          Math.abs(zoomRef.current - ZOOM_DEFAULT) < 0.004 &&
          Math.abs(wrapDelta(lngRef.current, LNG_DEFAULT)) < 0.25
        ) {
          zoomRef.current = ZOOM_DEFAULT;
          lngRef.current = LNG_DEFAULT;
          homing = false;
        }
      } else if (draggingRef.current) {
        // lng updated by pointer events
      } else if (Math.abs(velocityRef.current) > MIN_VELOCITY) {
        // Drag → friction coast → lerp to pin; else idle (no auto-spin).
        // Friction/lerp are time-scaled so frame drops do not look stepped.
        lngRef.current -= velocityRef.current * (180 / Math.PI) * frameScale;
        velocityRef.current *= Math.pow(FRICTION, frameScale);
      } else if (targetLngRef.current !== null) {
        velocityRef.current = 0;
        const d = wrapDelta(lngRef.current, targetLngRef.current);
        const alpha = 1 - Math.pow(1 - LERP_SPEED, frameScale);
        lngRef.current += d * alpha;
      } else {
        velocityRef.current = 0;
      }

      render(dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const ro = new ResizeObserver(() => {
      measure();
      render();
    });
    ro.observe(surface);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      motionMq.removeEventListener("change", syncReduceMotion);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
      stage.removeEventListener("wheel", onWheel);
    };
  }, []);

  return (
    <section id="our-adventures" className="relative flex flex-1 flex-col scroll-mt-16 bg-rr-green pt-16">
      <div className="pointer-events-none relative z-10 shrink-0 px-6 pb-1 pt-3 text-center sm:pb-2 sm:pt-4">
        <IntroText locale={locale} />
      </div>

      {/* Flex-grow: globe centered in the adventures block */}
      <div className="relative z-0 flex min-h-0 flex-1 flex-col items-center justify-center py-2 sm:py-3">
        <div
          ref={stageEl}
          className="relative mx-auto aspect-square w-[min(92vw,min(520px,70svh))] cursor-grab overflow-visible touch-none active:cursor-grabbing sm:w-[min(80vw,min(560px,70svh))]"
          aria-label={locale === "it" ? "Globo interattivo della nostra storia" : "Interactive Our story globe"}
        >
          <canvas ref={canvasEl} className="absolute inset-0 h-full w-full" aria-hidden="true" />
          {hasPhotos ? (
            <PlacePolaroids key={selected ?? "none"} photos={selectedPhotos} locale={locale} />
          ) : null}
        </div>
      </div>

      {/* Scroll down to Our story */}
      <div className="flex shrink-0 justify-center pb-1 pt-1 sm:pb-2 sm:pt-2">
        <button
          type="button"
          onClick={() =>
            document.getElementById("story-reel")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          aria-label={t.home.scrollDown}
          className="p-2 text-[#F7F4F1]/70 transition-colors hover:text-rr-gold"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.4}
            className="h-8 w-8 motion-safe:animate-[hero-scroll-hint_2.4s_ease-in-out_infinite]"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}

function IntroText({ locale }: { locale: "en" | "it" }) {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-md">
      <h2 className={`${pinyonScript.className} text-[3.2rem] leading-[1.15] text-[#F7F4F1] sm:text-[4rem]`}>
        {t.ourStory.ourAdventures}
      </h2>
      <p className="mt-2 font-serif text-lg text-[#F7F4F1]/85 sm:mt-3 sm:text-xl">{STORY_COPY.intro[locale]}</p>
    </div>
  );
}
