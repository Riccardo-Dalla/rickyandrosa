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
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import {
  GLOBE_PLACE_IDS,
  PLACES,
  STORY_COPY,
  momentsForPlace,
  type PlaceId,
  type StoryMoment,
} from "@/lib/ourStoryTimeline";

const GOLD = "#C5A47E";
const ROTATE_DEG_PER_SEC = 8;
const LERP_SPEED = 0.04;
const FRICTION = 0.96;
const MIN_VELOCITY = 0.0002;
const TILT_LAT = 26;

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

const pairWidth = "w-[min(38vw,165px)] sm:w-[min(29vw,210px)]";
const trioWidth = "w-[min(29vw,125px)] sm:w-[min(22vw,170px)]";
const soloWidth = "w-[min(40vw,170px)] sm:w-[min(32vw,220px)]";

function wrapDelta(a: number, b: number) {
  let d = b - a;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

/** Polaroids for the selected city — pin-anchored, or centred when the moment uses a region fit / big also set. */
function PlacePolaroids({ moment, locale }: { moment: StoryMoment; locale: "en" | "it" }) {
  const extras = moment.also ?? [];
  const many = extras.length > 3;
  const centered = Boolean(moment.fit) || many;
  const prints = many
    ? [{ m: moment as Pick<StoryMoment, "photo" | "focus" | "caption">, k: -1 }, ...extras.map((extra, k) => ({ m: extra, k }))]
    : [...extras.map((extra, k) => ({ m: extra, k })), { m: moment as Pick<StoryMoment, "photo" | "focus" | "caption">, k: -1 }];

  return (
    <div
      className={
        centered
          ? "pointer-events-none absolute left-1/2 top-[28%] z-20 -translate-x-1/2 -translate-y-1/2"
          : "pointer-events-none absolute left-0 top-0 z-20 will-change-transform"
      }
      style={
        centered
          ? undefined
          : { transform: "translate(calc(var(--pin-x, -999px) - 50%), calc(var(--pin-y, -999px) - 100% - 22px))" }
      }
      aria-hidden="true"
    >
      <div
        className={
          many
            ? "grid w-[92vw] max-w-[520px] grid-cols-4 items-end gap-[2vw] sm:gap-3"
            : "flex items-end justify-center gap-[2vw] sm:gap-3"
        }
      >
        {prints.map(({ m, k }) => {
          const size = many ? "w-full" : extras.length ? (extras.length > 1 ? trioWidth : pairWidth) : soloWidth;
          const tiltClass = !extras.length ? "rotate-2" : k === -1 ? "rotate-2" : k % 2 ? "rotate-1" : "-rotate-3";
          return (
            <div key={m.photo} className={`${tiltClass} ${size} animate-[fade-in-up_320ms_ease-out]`}>
              <Polaroid moment={m} locale={locale} className="w-full" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Date, story text, and optional pager when several moments share one city. */
function PlaceDetail({
  placeId,
  moments,
  index,
  onIndex,
  locale,
}: {
  placeId: PlaceId;
  moments: StoryMoment[];
  index: number;
  onIndex: (i: number) => void;
  locale: "en" | "it";
}) {
  if (!moments.length) return null;
  const moment = moments[Math.min(index, moments.length - 1)]!;
  const label = PLACES[placeId].label;

  return (
    <div className="relative z-10 mx-auto max-w-lg px-5 pb-1 pt-3 text-center sm:pt-4">
      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#F7F4F1]/55">{label}</p>
      <p className={`${pinyonScript.className} mt-1 text-[2.4rem] leading-[1.05] text-[#e9d3a8] sm:text-[3.2rem]`}>
        {moment.date[locale]}
      </p>
      <p className="mt-2 font-serif text-[0.95rem] leading-snug text-[#F7F4F1]/90 sm:text-lg">{moment.text[locale]}</p>
      {moments.length > 1 ? (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            aria-label={locale === "it" ? "Momento precedente" : "Previous moment"}
            onClick={() => onIndex((index - 1 + moments.length) % moments.length)}
            className="px-2 py-1 font-sans text-lg text-[#F7F4F1]/70 transition-colors hover:text-[#E3C78A]"
          >
            ‹
          </button>
          <div className="flex gap-1.5">
            {moments.map((m, i) => (
              <button
                key={m.photo}
                type="button"
                aria-label={`${m.date[locale]}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => onIndex(i)}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-[#E3C78A]" : "w-1.5 bg-[#F7F4F1]/35 hover:bg-[#F7F4F1]/55"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={locale === "it" ? "Momento successivo" : "Next moment"}
            onClick={() => onIndex((index + 1) % moments.length)}
            className="px-2 py-1 font-sans text-lg text-[#F7F4F1]/70 transition-colors hover:text-[#E3C78A]"
          >
            ›
          </button>
        </div>
      ) : null}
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
  const [selected, setSelected] = useState<PlaceId | null>(null);
  const [momentIndex, setMomentIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const selectedMoments = selected ? momentsForPlace(selected) : [];
  const activeMoment =
    selectedMoments.length > 0 ? selectedMoments[Math.min(momentIndex, selectedMoments.length - 1)]! : null;

  useEffect(() => {
    selectedRef.current = selected;
    setMomentIndex(0);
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
      const radius = size * 0.42;
      const projection = geoOrthographic()
        .translate([cx, cy])
        .scale(radius)
        .rotate([-lngRef.current, -TILT_LAT, 0])
        .clipAngle(90);
      let best: PlaceId | null = null;
      let bestDist = 22;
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

    const onPointerDown = (e: PointerEvent) => {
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
      const instantVelocity = dt > 0 ? dx / (size * 0.25) / (dt / 16) : 0;
      velocityRef.current = velocityRef.current * 0.3 + instantVelocity * 0.7;
      // Pointer drag in screen space → longitude (same feel as the singles globe, without WebGL)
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

      // Short press = pin select / deselect; does not drive the reel under the globe
      if (dragTravel < 8) {
        const hit = hitTest(e.clientX, e.clientY);
        setSelected((cur) => (hit ? (cur === hit ? null : hit) : null));
        return;
      }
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
      const radius = size * 0.42;
      const viewLng = lngRef.current;
      const viewLat = TILT_LAT;

      const projection = geoOrthographic()
        .translate([cx, cy])
        .scale(radius)
        .rotate([-viewLng, -viewLat, 0])
        .clipAngle(90)
        .precision(1);
      const path = geoPath(projection, ctx);

      const glow = ctx.createRadialGradient(cx, cy, radius * 0.98, cx, cy, radius * 1.18);
      glow.addColorStop(0, "rgba(197,164,126,0.22)");
      glow.addColorStop(1, "rgba(197,164,126,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      const sea = ctx.createRadialGradient(cx - radius * 0.3, cy - radius * 0.35, radius * 0.1, cx, cy, radius);
      sea.addColorStop(0, "#2a5240");
      sea.addColorStop(1, "#1b3629");
      ctx.fillStyle = sea;
      ctx.beginPath();
      path(SPHERE);
      ctx.fill();

      ctx.lineWidth = 0.6;
      ctx.strokeStyle = "rgba(247,244,241,0.07)";
      ctx.beginPath();
      path(GRATICULE);
      ctx.stroke();

      const countries = fine ?? coarse;
      const farthest = Math.max(Math.hypot(cx, cy), Math.hypot(W - cx, cy), Math.hypot(cx, H - cy), Math.hypot(W - cx, H - cy));
      const seen = farthest >= radius ? Math.PI / 2 : Math.asin(farthest / radius);
      ctx.fillStyle = "#F1ECE4";
      ctx.strokeStyle = "rgba(120,100,70,0.35)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (const c of countries) {
        if (geoDistance([c.lng, c.lat], [viewLng, viewLat]) - c.radius < seen + 0.02) path(c.shape);
      }
      ctx.fill();
      ctx.stroke();

      const centre: [number, number] = [viewLng, viewLat];
      const sel = selectedRef.current;
      let pinX = "-999px";
      let pinY = "-999px";
      PINS.forEach((pin) => {
        if (geoDistance([pin.lng, pin.lat], centre) > Math.PI / 2 - 0.03) return;
        const xy = projection([pin.lng, pin.lat]);
        if (!xy) return;
        const isNow = sel === pin.id;
        if (isNow) {
          pinX = `${xy[0]}px`;
          pinY = `${xy[1]}px`;
          ctx.fillStyle = "rgba(197,164,126,0.35)";
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], 13, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = GOLD;
        ctx.strokeStyle = "#F7F4F1";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(xy[0], xy[1], isNow ? 7 : 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (isNow) {
          ctx.font = "600 12px Inter, system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.lineWidth = 4;
          ctx.strokeStyle = "rgba(241,236,228,0.95)";
          ctx.fillStyle = "#1F3A2E";
          ctx.strokeText(pin.label, xy[0], xy[1] + 26);
          ctx.fillText(pin.label, xy[0], xy[1] + 26);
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
        <IntroText locale={locale} eyebrow={t.ourStory.riccardoRosa} title={t.ourStory.ourStory} />
      </section>
    );
  }

  return (
    <section className="relative bg-rr-green pt-20">
      <div className="pointer-events-none relative z-10 px-6 pt-[4svh] text-center sm:pt-[6svh]">
        <IntroText locale={locale} eyebrow={t.ourStory.riccardoRosa} title={t.ourStory.ourStory} />
      </div>

      <div
        ref={stageEl}
        className="relative mx-auto aspect-square w-[min(92vw,520px)] cursor-grab touch-none active:cursor-grabbing sm:w-[min(80vw,560px)]"
        aria-label={locale === "it" ? "Globo interattivo della nostra storia" : "Interactive Our Story globe"}
      >
        <canvas ref={canvasEl} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        {activeMoment ? <PlacePolaroids key={`${selected}-${activeMoment.photo}`} moment={activeMoment} locale={locale} /> : null}
      </div>

      <p className="pt-2 text-center font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#F7F4F1]/55">
        {locale === "it" ? "Trascina · tocca un luogo" : "Drag · tap a place"}
      </p>

      {selected && activeMoment ? (
        <PlaceDetail
          placeId={selected}
          moments={selectedMoments}
          index={momentIndex}
          onIndex={setMomentIndex}
          locale={locale}
        />
      ) : null}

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

function IntroText({ locale, eyebrow, title }: { locale: "en" | "it"; eyebrow: string; title: string }) {
  return (
    <>
      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-[#F7F4F1]/80">{eyebrow}</p>
      <h1 className={`${pinyonScript.className} mt-2 text-[3.8rem] leading-[1.05] text-[#F7F4F1] sm:text-[6rem]`}>{title}</h1>
      <p className="mx-auto mt-3 max-w-md font-serif text-lg text-[#F7F4F1]/85 sm:text-xl">{STORY_COPY.intro[locale]}</p>
    </>
  );
}
