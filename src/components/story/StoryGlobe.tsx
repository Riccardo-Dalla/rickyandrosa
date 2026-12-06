// 03Dec2026 - Used Claude Code to let a story moment zoom out to a whole region with its polaroids in the middle of the screen
// 01Dec2026 - Used Claude Code to draw the Our Story globe on a plain canvas (country outlines from a bundled file): no WebGL, no map tiles, no network
// 01Dec2026 - Used Claude Code to build the Our Story globe: scrolling flies a turning globe from place to place and drops each photo in as a polaroid
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { geoCentroid, geoDistance, geoGraticule10, geoOrthographic, geoPath, type GeoPermissibleObjects } from "d3-geo";
import { feature } from "topojson-client";
import type { GeometryCollection, Topology } from "topojson-specification";
import world110 from "world-atlas/countries-110m.json";
import { FilmReel } from "@/components/story/FilmReel";
import { Polaroid } from "@/components/story/Polaroid";
import { StoryIntro } from "@/components/story/StoryIntro";
import { useI18n } from "@/lib/i18n/context";
import { pinyonScript } from "@/lib/fonts";
import { PLACES, STORY_COPY, TIMELINE, type StoryMoment } from "@/lib/ourStoryTimeline";

const N = TIMELINE.length;
/** Extra scroll after the last moment (in moments' worth) */
const HOLD = 1.4;
const GOLD = "#C5A47E";

type View = { lng: number; lat: number; zoom: number; bearing: number };

/* ─── Camera path ─── */

// Places we come back to (Boston) get a different angle and distance each time, so the camera still drifts.
const BEARINGS = [0, -20, 16, -10, 22, -14];
const ZOOM_NUDGE = [0, 0.5, -0.4, 0.3, -0.2, 0.6];
function buildStops(): View[] {
  const seen: Record<string, number> = {};
  return TIMELINE.map((m) => {
    const place = PLACES[m.place];
    // A zoomed-out region view doesn't count as a visit, so the next close-up of the place gets the same angle it always did
    if (m.fit) return { lng: m.fit.lng, lat: m.fit.lat, zoom: 4, bearing: 0 }; // zoom is set to fit the screen when it's measured
    const n = (seen[m.place] = (seen[m.place] ?? -1) + 1);
    return { lng: place.lng, lat: place.lat, zoom: place.zoom + (n ? ZOOM_NUDGE[n % 6] : 0), bearing: n ? BEARINGS[n % 6] : 0 };
  });
}

const rad = Math.PI / 180;
function distanceKm(a: View, b: View) {
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.min(1, Math.sqrt(h)));
}
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The camera between two stops: it pulls back over long hops (the globe shows) and dives into the next place. */
function between(a: View, b: View, t: number): View & { pitch: number } {
  const e = ease(t);
  const dist = distanceKm(a, b);
  const dLng = ((b.lng - a.lng + 540) % 360) - 180;
  const dBearing = ((b.bearing - a.bearing + 540) % 360) - 180;
  const base = lerp(a.zoom, b.zoom, e);
  const far = clamp(12.5 - 1.1 * Math.log2(dist + 1), 2.2, Math.min(a.zoom, b.zoom));
  const dip = dist < 25 ? 0 : Math.max(0, (a.zoom + b.zoom) / 2 - far) * Math.sin(Math.PI * t);
  const zoom = base - dip;
  return {
    lng: a.lng + dLng * e,
    lat: lerp(a.lat, b.lat, e),
    zoom,
    bearing: a.bearing + dBearing * e,
    // Tilt only when close, so the globe stays a clean ball
    pitch: clamp((zoom - 6.5) * 9, 0, 46),
  };
}

/* ─── The route line (great-circle legs, drawn progressively) ─── */

function greatCircle(a: View, b: View, steps: number): [number, number][] {
  const toV = (p: View) => [Math.cos(p.lat * rad) * Math.cos(p.lng * rad), Math.cos(p.lat * rad) * Math.sin(p.lng * rad), Math.sin(p.lat * rad)];
  const va = toV(a);
  const vb = toV(b);
  const dot = clamp(va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2], -1, 1);
  const omega = Math.acos(dot);
  const out: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s = omega < 1e-6 ? 0 : Math.sin(omega);
    const ka = omega < 1e-6 ? 1 - t : Math.sin((1 - t) * omega) / s;
    const kb = omega < 1e-6 ? t : Math.sin(t * omega) / s;
    const x = ka * va[0] + kb * vb[0];
    const y = ka * va[1] + kb * vb[1];
    const z = ka * va[2] + kb * vb[2];
    out.push([Math.atan2(y, x) / rad, Math.atan2(z, Math.hypot(x, y)) / rad]);
  }
  return out;
}

/* ─── The page ─── */

const pairWidth = "w-[min(38vw,165px)] sm:w-[min(29vw,210px)] lg:w-[min(17vw,270px)]";
const trioWidth = "w-[min(29vw,125px)] sm:w-[min(22vw,170px)] lg:w-[min(13vw,215px)]";

function Card({ i, p, exit, moment, locale }: { i: number; p: MotionValue<number>; exit: MotionValue<number>; moment: StoryMoment; locale: "en" | "it" }) {
  // The words arrive with the camera; the polaroid lands a beat after the camera has settled.
  const textBase = useTransform(p, [i - 0.4, i - 0.12, i + 0.3, i + 0.55], [0, 1, 1, 0]);
  const textOpacity = useTransform([textBase, exit], ([a, b]) => (a as number) * (1 - clamp((b as number) / 0.5, 0, 1)));
  const rise = useTransform(p, [i - 0.4, i - 0.12, i + 0.3, i + 0.55], [40, 0, 0, -30]);
  const photoBase = useTransform(p, [i - 0.08, i + 0.1, i + 0.3, i + 0.55], [0, 1, 1, 0]);
  const photoOpacity = useTransform([photoBase, exit], ([a, b]) => (a as number) * (1 - clamp((b as number) / 0.5, 0, 1)));
  const drop = useTransform(p, [i - 0.08, i + 0.1, i + 0.3, i + 0.55], [110, 0, 0, -50]);
  const tilt = useTransform(p, [i - 0.08, i + 0.1, i + 0.55], [i % 2 ? 9 : -9, i % 2 ? -3 : 3, i % 2 ? -5 : 5]);
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Words */}
      <motion.div
        className="absolute inset-x-0 bottom-0 bg-[#14281F]/90 px-5 pb-7 pt-5 backdrop-blur-md lg:inset-x-auto lg:bottom-[9vh] lg:left-[4vw] lg:w-[min(31rem,34vw)] lg:rounded-2xl lg:bg-[#F7F4F1]/92 lg:p-8 lg:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"
        style={{ y: rise, opacity: textOpacity }}
      >
        <p className={`${pinyonScript.className} text-[2rem] leading-[1.05] text-[#e9d3a8] sm:text-5xl lg:text-[3.6rem] lg:text-rr-green`}>{moment.date[locale]}</p>
        <p className="mt-2 font-serif text-[0.88rem] leading-snug text-[#f3ece0]/90 sm:text-lg lg:mt-3 lg:text-[1.25rem] lg:leading-[1.35] lg:text-rr-green/90">{moment.text[locale]}</p>
      </motion.div>
      {/* Polaroid: sits on the place itself, just above its pin (the globe writes the pin's screen position into --x-/--y- variables) */}
      <div
        className={moment.fit ? `absolute left-1/2 top-[30%] -translate-x-1/2 -translate-y-1/2 ${(moment.also?.length ?? 0) > 3 ? "lg:left-[31%] lg:top-[38%]" : "lg:left-[62%] lg:top-[42%]"}` : "absolute left-0 top-0 will-change-transform"}
        style={moment.fit ? undefined : { transform: `translate(calc(var(--x-${moment.place}, -999px) - 50%), calc(var(--y-${moment.place}, -999px) - 100% - 22px))` }}
      >
        <motion.div
          className={(moment.also?.length ?? 0) > 3 ? "grid w-[92vw] grid-cols-4 items-end gap-[2.5vw] lg:w-[46vw] lg:gap-[1.2vw]" : "flex items-end justify-center gap-[2vw] lg:gap-4"}
          style={{ y: drop, rotate: tilt, opacity: photoOpacity }}
        >
          {/* Extra prints on the same place sit side by side with the main one, narrower so they all stay on screen */}
          {(() => {
            const extras = (moment.also ?? []).map((extra, k) => ({ m: extra as Pick<StoryMoment, "photo" | "focus" | "caption">, k }));
            // A big set starts with the moment's own photo; a pair or trio ends with it, in front
            return extras.length > 3 ? [{ m: moment, k: -1 }, ...extras] : [...extras, { m: moment, k: -1 }];
          })().map(({ m, k }) => {
            const many = (moment.also?.length ?? 0) > 3;
            const size = many ? "w-full" : moment.also?.length ? (moment.also.length > 1 ? trioWidth : pairWidth) : "w-[min(40vw,170px)] sm:w-[min(32vw,230px)] lg:w-[min(22vw,330px)]";
            const tiltClass = !moment.also?.length ? "" : k === -1 ? "rotate-2" : k % 2 ? "rotate-1" : "-rotate-3";
            return (
              <div key={m.photo} className={`${tiltClass} ${size}`}>
                <Polaroid moment={m} locale={locale} className="w-full" />
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}

type Country = { name: string; shape: GeoPermissibleObjects; lng: number; lat: number; radius: number };
/** One shape per country with its centre and angular size, so the globe only draws the ones in view. */
function toCountries(topo: Topology): Country[] {
  const fc = feature(topo, topo.objects.countries as GeometryCollection) as unknown as { features: { properties?: { name?: string }; geometry: { type: string; coordinates: unknown } }[] };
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

/** How big the globe is for a camera zoom: the whole ball when far out, close to a region at a stop. */
const zoomFactor = (zoom: number) => clamp(2 ** ((zoom - 1) * 0.4), 1, 20);

export function StoryGlobe() {
  const { locale } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const canvasEl = useRef<HTMLCanvasElement>(null);
  const [plain, setPlain] = useState(false);
  const { scrollYProgress: rawProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // One smoothing layer, kept light: the camera follows the finger a beat behind. (The snap glide bypasses it, see below.)
  const scrollYProgress = useSpring(rawProgress, { stiffness: 100, damping: 26, restDelta: 0.00005 });
  // After the last moment there is a hold: it plays out in full, then the curved edge rises over the globe
  const q2 = useTransform(scrollYProgress, (v) => v * (N + HOLD));
  const q = useTransform(q2, (v) => Math.min(N + 0.3, v)); // 0 = globe, 1 = first moment, N = last (a little past it so its polaroid is fully in)
  const exit = useTransform(q2, (v) => clamp((v - N - 0.6) / (HOLD - 0.6), 0, 1));
  const waveY = useTransform(exit, (v) => `${(1 - v) * 106}%`);
  const p = useTransform(q, (v) => v - 1); // p = moment index
  const barWidth = useTransform(q, (v) => `${Math.min(1, v / N) * 100}%`);
  const introOpacity = useTransform(q, [0, 0.45], [1, 0]);
  const introY = useTransform(q, [0, 0.45], [0, -40]);
  const introEl = useRef<HTMLDivElement>(null);
  const stageEl = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(0); // the moment on screen: only it and its neighbours are mounted
  const nearPlaces = useRef<Set<string>>(new Set([TIMELINE[0].place, TIMELINE[1].place]));
  const latest = useRef(0);
  const apply = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasEl.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      setPlain(true);
      return;
    }
    let cancelled = false;
    let raf = 0;
    let spin = 0;
    let last = performance.now();
    const coarse = toCountries(world110 as unknown as Topology);
    let fine: Country[] | null = null;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const stops = buildStops();
    const firstIndex: Record<string, number> = {};
    TIMELINE.forEach((t, i) => {
      [t.place, ...(t.morePlaces ?? [])].forEach((p) => {
        if (firstIndex[p] === undefined) firstIndex[p] = i;
      });
    });
    const pins = Object.entries(firstIndex).map(([id, first]) => ({ id: id as keyof typeof PLACES, first, ...PLACES[id as keyof typeof PLACES] }));
    const overviewBase: View = { lng: -45, lat: 26, zoom: 1, bearing: 0 };
    // Sizes are measured when they change (not every frame), so drawing never forces a layout
    let W = 0;
    let H = 0;
    let introBottom = 300;
    const measure = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      introBottom = introEl.current ? introEl.current.offsetTop + introEl.current.offsetHeight : 300;
      // Moments that show a whole region: zoom so its width fills about 80% of the screen
      TIMELINE.forEach((m, k) => {
        if (!m.fit || !W || !H) return;
        const wideNow = W >= 1024;
        const base = (Math.min(wideNow ? W * 0.3 : W, wideNow ? H - 100 : H * 0.6 - 70) / 2) * 0.92;
        const target = (0.8 * W) / (2 * Math.sin((m.fit.spanDeg * rad) / 2));
        stops[k].zoom = clamp(1 + Math.log2(target / base) / 0.4, 2, 9);
      });
    };
    measure();

    // Sharper country outlines load a moment after the first picture
    import("world-atlas/countries-50m.json")
      .then((m) => {
        if (!cancelled) {
          fine = toCountries((m.default ?? m) as unknown as Topology);
          render();
        }
      })
      .catch(() => {
        // The coarse outlines already on screen are enough
      });

    function render() {
      if (cancelled || !canvas || !ctx) return;
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      const w = W;
      const h = H;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      // Where the camera is
      const qv = latest.current;
      let view: View;
      let leg: { from: View; to: View; t: number } | null = null;
      let current = -1;
      const overview: View = { ...overviewBase, lng: overviewBase.lng + spin };
      if (qv <= 1) {
        view = between(overview, stops[0], clamp((qv - 0.1) / 0.8, 0, 1));
        current = qv > 0.9 ? 0 : -1;
      } else {
        const pv = qv - 1;
        const i = Math.min(N - 2, Math.floor(pv));
        const t = clamp((pv - i - 0.3) / 0.5, 0, 1);
        view = between(stops[i], stops[i + 1], t);
        if (t > 0 && t < 1) leg = { from: stops[i], to: stops[i + 1], t };
        current = t > 0.5 ? i + 1 : i;
        if (pv >= N - 1) {
          view = between(stops[N - 1], stops[N - 1], 0);
          current = N - 1;
        }
      }

      // Where the globe sits on screen: centred under the title at first, then in the gap between the card and the polaroid
      const intro = 1 - clamp(qv / 0.6, 0, 1);
      const wide = w >= 1024;
      const left = wide ? lerp(w * 0.36, 0, intro) : 0;
      const right = wide ? lerp(w * 0.66, w, intro) : w;
      const top = lerp(70, introBottom + 36, intro);
      const bottom = wide ? h - 30 : lerp(h * 0.6, h - 20, intro);
      const cx = (left + right) / 2;
      const cy = lerp(top + (bottom - top) * (wide ? 0.66 : 0.7), (top + bottom) / 2, intro);
      const radius = (Math.min(right - left, bottom - top) / 2) * 0.92 * zoomFactor(view.zoom);

      const projection = geoOrthographic()
        .translate([cx, cy])
        .scale(radius)
        .rotate([-view.lng, -view.lat, view.bearing])
        .clipAngle(90)
        .precision(1);
      const path = geoPath(projection, ctx);

      // Soft glow, then the sea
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

      // Land: only the countries that can be on screen, with sharper outlines once we're zoomed in
      const zoomIn = radius / Math.max(1, Math.min(right - left, bottom - top) / 2);
      const countries = zoomIn > 3 && fine ? fine : coarse;
      const farthest = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy));
      const seen = farthest >= radius ? Math.PI / 2 : Math.asin(farthest / radius);
      ctx.fillStyle = "#F1ECE4";
      ctx.strokeStyle = "rgba(120,100,70,0.35)";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      for (const c of countries) {
        if (geoDistance([c.lng, c.lat], [view.lng, view.lat]) - c.radius < seen + 0.02) path(c.shape);
      }
      ctx.fill();
      ctx.stroke();

      // Countries a moment lights up (Italy and Finland for the summer trips)
      const hl = current >= 0 ? TIMELINE[current]?.highlight : undefined;
      if (hl?.length) {
        ctx.fillStyle = "#DDBE8F";
        ctx.strokeStyle = "rgba(120,90,50,0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const c of countries) if (hl.includes(c.name)) path(c.shape);
        ctx.fill();
        ctx.stroke();
      }

      // The line between cities only shows while the camera is travelling: it draws from the last place towards the next, then fades on arrival
      if (leg && distanceKm(leg.from, leg.to) > 25) {
        const arc = greatCircle(leg.from, leg.to, Math.max(12, Math.round(distanceKm(leg.from, leg.to) / 80)));
        const upto = ease(leg.t) * (arc.length - 1);
        const whole = Math.floor(upto);
        const part = arc.slice(0, whole + 1);
        if (whole < arc.length - 1) {
          const [x0, y0] = arc[whole];
          const [x1, y1] = arc[whole + 1];
          part.push([lerp(x0, x1, upto - whole), lerp(y0, y1, upto - whole)]);
        }
        if (part.length > 1) {
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.lineWidth = Math.max(2.5, Math.min(4.5, radius / 90));
          ctx.strokeStyle = `rgba(197,164,126,${1 - clamp((leg.t - 0.8) / 0.2, 0, 1)})`;
          ctx.beginPath();
          path({ type: "LineString", coordinates: part } as GeoJSON.LineString);
          ctx.stroke();
        }
      }

      // Tell the polaroids where each place is on screen
      const stage = stageEl.current;
      if (stage) {
        pins.forEach((pin) => {
          if (!nearPlaces.current.has(pin.id)) return;
          const xy = geoDistance([pin.lng, pin.lat], [view.lng, view.lat]) > Math.PI / 2 - 0.03 ? null : projection([pin.lng, pin.lat]);
          stage.style.setProperty(`--x-${pin.id}`, xy ? `${xy[0]}px` : "-999px");
          stage.style.setProperty(`--y-${pin.id}`, xy ? `${xy[1]}px` : "-999px");
        });
      }

      // Pins on the near side of the globe; the place we're at gets a ring and its name
      const centre: [number, number] = [view.lng, view.lat];
      const nowIds: string[] = current >= 0 ? [TIMELINE[current].place, ...(TIMELINE[current].morePlaces ?? [])] : [];
      pins.forEach((pin) => {
        if (geoDistance([pin.lng, pin.lat], centre) > Math.PI / 2 - 0.03) return;
        const xy = projection([pin.lng, pin.lat]);
        if (!xy) return;
        const lit = current >= pin.first;
        const isNow = nowIds.includes(pin.id);
        if (isNow) {
          ctx.fillStyle = "rgba(197,164,126,0.35)";
          ctx.beginPath();
          ctx.arc(xy[0], xy[1], 13, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = lit ? GOLD : "#F7F4F1";
        ctx.strokeStyle = lit ? "#F7F4F1" : GOLD;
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
    }

    apply.current = () => {
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          render();
        });
      }
    };
    // The globe turns slowly until the visitor starts scrolling
    const tick = (now: number) => {
      if (cancelled) return;
      if (latest.current < 0.02 && !reduce) {
        spin += ((now - last) / 1000) * 3;
        render();
      }
      last = now;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    render();
    const ro = new ResizeObserver(() => {
      measure();
      apply.current();
    });
    ro.observe(canvas);
    if (introEl.current) ro.observe(introEl.current);
    return () => {
      cancelled = true;
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      apply.current = () => {};
    };
  }, []);

  // Let go and the page glides on to the next resting place (the globe, a moment fully shown, or the finished ending), in the
  // direction you were scrolling, so the story never stays stuck halfway through a flight. A small nudge (under about a fifth of
  // a stop) just settles back where you were, so one mouse-wheel click or a brushed screen doesn't throw you a whole stop.
  const smooth = useRef(scrollYProgress);
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const rests = [0, ...TIMELINE.map((_, i) => i + 1.2), N + HOLD];
    const NUDGE = 0.2; // in stops
    let timer: ReturnType<typeof setTimeout> | undefined;
    let glide = 0;
    let gliding = false;
    let lastY = window.scrollY;
    let startY: number | null = null; // where this scroll began
    let dir = 1; // 1 = scrolling down, -1 = up (the last way the page moved)
    const settle = () => {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const range = el.offsetHeight - window.innerHeight;
      const y = window.scrollY - top;
      const began = startY === null ? y : startY - top;
      startY = null;
      if (range <= 0 || y < -2 || y > range + 2) return; // outside the story (the opening of the page or the RSVP section): leave it alone
      const q2now = (y / range) * (N + HOLD);
      const q2began = (began / range) * (N + HOLD);
      const nearest = (v: number) => rests.reduce((best, r) => (Math.abs(r - v) < Math.abs(best - v) ? r : best), rests[0]);
      const slack = 0.05; // already (almost) at a resting place: stay
      const target =
        Math.abs(q2now - q2began) < NUDGE
          ? nearest(q2began)
          : dir > 0
            ? (rests.find((r) => r >= q2now - slack) ?? rests[rests.length - 1])
            : ([...rests].reverse().find((r) => r <= q2now + slack) ?? rests[0]);
      const to = top + (target / (N + HOLD)) * range;
      if (Math.abs(to - window.scrollY) < 3) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        window.scrollTo({ top: to, behavior: "instant" });
        return;
      }
      // A slow, eased glide of our own (the browser's built-in smooth scroll is much quicker). The camera's spring is told
      // exactly where the page is on every frame, so the glide isn't smoothed a second time.
      cancelAnimationFrame(glide);
      gliding = true;
      const from = window.scrollY;
      const distance = to - from;
      const duration = clamp(1100 + (Math.abs(distance) / window.innerHeight) * 650, 1400, 2800);
      const t0 = performance.now();
      const step = (now: number) => {
        const k = clamp((now - t0) / duration, 0, 1);
        const eased = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; // ease in and out
        const next = from + distance * eased;
        window.scrollTo({ top: next, behavior: "instant" });
        smooth.current.jump(clamp((next - top) / range, 0, 1));
        if (k < 1) {
          glide = requestAnimationFrame(step);
        } else {
          gliding = false;
          lastY = window.scrollY;
        }
      };
      glide = requestAnimationFrame(step);
    };
    // Any touch, wheel or key from the visitor takes over from the glide
    const stopGlide = () => {
      cancelAnimationFrame(glide);
      gliding = false;
    };
    const onScroll = () => {
      if (gliding) return; // our own glide moving the page
      const dy = window.scrollY - lastY;
      if (startY === null) startY = lastY;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      lastY = window.scrollY;
      clearTimeout(timer);
      timer = setTimeout(settle, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", stopGlide, { passive: true });
    window.addEventListener("touchstart", stopGlide, { passive: true });
    window.addEventListener("keydown", stopGlide);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(glide);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", stopGlide);
      window.removeEventListener("touchstart", stopGlide);
      window.removeEventListener("keydown", stopGlide);
    };
  }, [plain]);

  useMotionValueEvent(q, "change", (v) => {
    latest.current = v;
    apply.current();
  });
  useMotionValueEvent(p, "change", (v) => {
    const i = clamp(Math.round(v), 0, N - 1);
    if (i === near) return;
    nearPlaces.current = new Set([i - 1, i, i + 1].filter((k) => k >= 0 && k < N).map((k) => TIMELINE[k].place));
    setNear(i);
  });

  if (plain) {
    return (
      <>
        <StoryIntro />
        <FilmReel />
      </>
    );
  }

  return (
    <div ref={track} style={{ height: `${(N + HOLD) * 170 + 100}svh` }} className="relative bg-rr-green">
      <div ref={stageEl} className="sticky top-0 h-svh overflow-hidden [@supports(height:100dvh)]:h-dvh">
        <canvas ref={canvasEl} className="absolute inset-0 h-full w-full" aria-hidden="true" />

        {/* Opening, over the turning globe */}
        <motion.div ref={introEl} className="pointer-events-none absolute inset-x-0 top-[12svh] z-10 px-6 text-center" style={{ opacity: introOpacity, y: introY }}>
          <IntroText locale={locale} />
        </motion.div>

        {/* Where we are in the story */}
        <div className="absolute inset-x-0 top-[64px] z-20 h-[2px] bg-white/10">
          <motion.div className="h-full bg-[#C5A47E]" style={{ width: barWidth }} />
        </div>
        {/* Curved gold edge that rises over the bottom of the globe at the very end; the page's cream continues straight on from it */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-[15] block h-14 w-full sm:h-20 lg:h-32"
          style={{ y: waveY }}
        >
          <path d="M0,92 C110,104 250,112 420,72 C820,-30 1180,150 1440,8 V121 H0 Z" fill="#F7F4F1" />
          <path d="M0,92 C110,104 250,112 420,72 C820,-30 1180,150 1440,8" fill="none" stroke="#C5A47E" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        </motion.svg>
        <div className="absolute inset-0 z-20">
          {TIMELINE.map((moment, i) =>
            Math.abs(i - near) <= 1 ? <Card key={moment.photo} i={i} p={p} exit={exit} moment={moment} locale={locale} /> : null,
          )}
        </div>
      </div>
    </div>
  );
}

function IntroText({ locale }: { locale: "en" | "it" }) {
  const { t } = useI18n();
  return (
    <>
      <p className="font-sans text-[10px] font-medium uppercase tracking-[0.35em] text-[#F7F4F1]/80">{t.ourStory.riccardoRosa}</p>
      <h1 className={`${pinyonScript.className} mt-2 text-[3.8rem] leading-[1.05] text-[#F7F4F1] sm:text-[6rem]`}>{t.ourStory.ourStory}</h1>
      <p className="mx-auto mt-3 max-w-md font-serif text-lg text-[#F7F4F1]/85 sm:text-xl">{STORY_COPY.intro[locale]}</p>
      <span aria-hidden="true" className="mx-auto mt-6 block h-10 w-px bg-gradient-to-b from-[#F7F4F1]/70 to-transparent" />
    </>
  );
}
