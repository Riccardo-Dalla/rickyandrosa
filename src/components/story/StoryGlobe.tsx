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

const GOLD = "#E3C78A";
const GOLD_CORE = "#C5A47E";
/** ~singles InteractiveGlobe ROTATE_SPEED 0.002 rad/frame @60fps → ~6.9°/s */
const ROTATE_DEG_PER_SEC = 7;
const LERP_SPEED = 0.04;
const FRICTION = 0.96;
const MIN_VELOCITY = 0.0002;
const TILT_LAT = 26;
/**
 * Orthographic scale as a fraction of min(canvas W,H).
 * Diameter = 2 * frac * size — must stay < 1 or the sphere clips the square canvas.
 * 0.42 original; 0.54 clipped; 0.46 fits sphere with ~8% padding.
 * Halo wants GLOW_OUTER_MUL * radius but is clamped to the canvas edge so it never squares off.
 */
const GLOBE_RADIUS_FRAC = 0.46;
const GLOW_OUTER_MUL = 1.18;
const GLOW_INNER_MUL = 0.98;
const PIN_R = 5;
const PIN_R_SELECTED = 6.75;
const PIN_HIT = 28;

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
            <div key={p.photo} className={`${tiltClass} ${size} animate-[fade-in-up_320ms_ease-out]`}>
              <Polaroid moment={p} locale={locale} className="w-full" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function StoryGlobe() {
  const { t, locale } = useI18n();
  const canvasEl = useRef<HTMLCanvasElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const lngRef = useRef(-45);
  const targetLngRef = useRef<number | null>(null);
  const draggingRef = useRef(false);
  const pointerXRef = useRef(0);
  const velocityRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const selectedRef = useRef<PlaceId | null>(null);
  const localeRef = useRef(locale);
  const [selected, setSelected] = useState<PlaceId | null>(null);
  const [failed, setFailed] = useState(false);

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
    if (!canvas || !stageNode) {
      setFailed(true);
      return;
    }
    const surface = canvas;
    const stage = stageNode;
    const ctx = surface.getContext("2d");
    if (!ctx) {
      setFailed(true);
      return;
    }

    let cancelled = false;
    let raf = 0;
    let last = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = toCountries(world110 as unknown as Topology);
    let fine: Country[] | null = null;
    let W = 0;
    let H = 0;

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

    const hitTest = (clientX: number, clientY: number): PlaceId | null => {
      const rect = surface.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      const size = Math.min(W, H);
      const cx = W / 2;
      const cy = H / 2;
      const radius = size * GLOBE_RADIUS_FRAC;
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

    // Match singles InteractiveGlobe: drag → momentum → idle auto-spin; pin select holds longitude.
    const onPointerDown = (e: PointerEvent) => {
      // Same as singles: pager/buttons own the gesture; do not start a globe drag.
      if ((e.target as HTMLElement).closest("button, [data-globe-pager]")) return;
      draggingRef.current = true;
      dragTravel = 0;
      pointerXRef.current = e.clientX;
      velocityRef.current = 0;
      lastMoveTimeRef.current = performance.now();
      targetLngRef.current = null;
      stage.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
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
        const hit = hitTest(e.clientX, e.clientY);
        setSelected((cur) => (hit ? (cur === hit ? null : hit) : null));
        return;
      }
      // After a fling with a pin selected, re-engage lerp toward that pin (singles keeps targetPhi set)
      if (selectedRef.current) {
        targetLngRef.current = PLACES[selectedRef.current].lng;
      }
    };

    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);

    function render() {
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
      const radius = size * GLOBE_RADIUS_FRAC;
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
      let pinX = "-999px";
      let pinY = "-999px";
      PINS.forEach((pin) => {
        if (geoDistance([pin.lng, pin.lat], centre) > Math.PI / 2 - 0.03) return;
        const xy = projection([pin.lng, pin.lat]);
        if (!xy) return;
        const isNow = sel === pin.id;
        const r = isNow ? PIN_R_SELECTED : PIN_R;
        if (isNow) {
          pinX = `${xy[0]}px`;
          pinY = `${xy[1]}px`;
          ctx.fillStyle = "rgba(227,199,138,0.45)";
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], r + 8, 0, Math.PI * 2);
          ctx.fill();
        }
        // Dark under-disc + bright gold + cream ring
        ctx.fillStyle = "rgba(20,40,31,0.55)";
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], r + 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = isNow ? GOLD : GOLD_CORE;
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#F7F4F1";
        ctx.lineWidth = isNow ? 2.5 : 2;
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], r, 0, Math.PI * 2);
        ctx.stroke();
        // Pin label: US → city; else country. Above pin so polaroids below stay clear.
        if (isNow) {
          const text = placePinLabel(pin.id, loc);
          ctx.font = "600 12px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "bottom";
          ctx.lineWidth = 4;
          ctx.strokeStyle = "rgba(241,236,228,0.95)";
          ctx.fillStyle = "#1F3A2E";
          ctx.strokeText(text, xy[0], xy[1] - r - 8);
          ctx.fillText(text, xy[0], xy[1] - r - 8);
        }
      });
      // Polaroid overlay anchors to the selected pin via CSS vars on the stage
      stage.style.setProperty("--pin-x", pinX);
      stage.style.setProperty("--pin-y", pinY);
    }

    const tick = (now: number) => {
      if (cancelled) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // Idle loop mirrors singles: drag → friction coast → lerp to pin → else auto-spin
      if (draggingRef.current) {
        // lng updated by pointer events
      } else if (Math.abs(velocityRef.current) > MIN_VELOCITY) {
        lngRef.current -= velocityRef.current * (180 / Math.PI);
        velocityRef.current *= FRICTION;
      } else if (targetLngRef.current !== null) {
        velocityRef.current = 0;
        const d = wrapDelta(lngRef.current, targetLngRef.current);
        lngRef.current += d * LERP_SPEED;
      } else if (!reduce) {
        velocityRef.current = 0;
        lngRef.current += ROTATE_DEG_PER_SEC * dt;
      }

      render();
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
      ro.disconnect();
      stage.removeEventListener("pointerdown", onPointerDown);
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerup", onPointerUp);
      stage.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  if (failed) {
    return (
      <section className="relative bg-rr-green px-6 pb-16 pt-24 text-center">
        <IntroText locale={locale} />
      </section>
    );
  }

  return (
    <section className="relative bg-rr-green pt-20">
      <div className="pointer-events-none relative z-10 px-6 pt-[4svh] text-center sm:pt-[6svh]">
        <IntroText locale={locale} />
      </div>

      <div
        ref={stageEl}
        className="relative mx-auto aspect-square w-[min(92vw,520px)] cursor-grab overflow-visible touch-pan-y active:cursor-grabbing sm:w-[min(80vw,560px)]"
        aria-label={locale === "it" ? "Globo interattivo della nostra storia" : "Interactive Our story globe"}
      >
        <canvas ref={canvasEl} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {hasPhotos ? (
          <PlacePolaroids key={selected ?? "none"} photos={selectedPhotos} locale={locale} />
        ) : null}
      </div>

      {/* Scroll down to the reel — same cue as the homepage hero */}
      <div className="flex justify-center pb-2 pt-4 sm:pb-4 sm:pt-6">
        <button
          type="button"
          onClick={() =>
            document.getElementById("story-reel")?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
          aria-label={t.home.scrollDown}
          className="p-2 text-white/85 transition-colors hover:text-[#E3C78A]"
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

      {/* Cream wave into the reel below */}
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative z-[5] -mb-px block h-14 w-full sm:h-20 lg:h-28">
        <path d="M0,92 C110,104 250,112 420,72 C820,-30 1180,150 1440,8 V121 H0 Z" fill="#F7F4F1" />
        <path d="M0,92 C110,104 250,112 420,72 C820,-30 1180,150 1440,8" fill="none" stroke="#C5A47E" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </svg>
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
      <p className="mt-3 font-serif text-lg text-[#F7F4F1]/85 sm:text-xl">{STORY_COPY.intro[locale]}</p>
    </div>
  );
}
