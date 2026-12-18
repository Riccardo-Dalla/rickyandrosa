// 01Dec2026 - Used Claude Code to fade the bottom of the hero into the green section below, growing as you scroll (none at the top)
// 30Nov2026 - Used Claude Code to fit the hero into the single-page home: dots in the top bar, left/right swipe, scroll-down arrow, pause off-screen
// 30Nov2026 - Used Claude Code to show a still of each hero clip when the browser blocks autoplay (e.g. iPhone Low Power Mode)
// 29Nov2026 - Used Claude Code to add hero clip dots, swipe up/down and mouse-wheel between clips, and the IMG_2659 clip
// 28Nov2026 - Used Claude Code to add Dubai hero videos and drop the Utah car, Utah bushes and second Dolomites clips; shuffle all hero clips
// 28Nov2026 - Used Claude Code to make hero RSVP a prefetched client-side link
// 28Nov2026 - Used Claude Code to point hero RSVP to the on-site /rsvp page
// 22Oct2026 - Used Composer via Cursor to restyle homepage hero to match E2 bright-middle outline RSVP mocks
// 22Oct2026 - Used Composer via Cursor to add muted Everywhere track with sound toggle by place name
// 22Oct2026 - Used Composer via Cursor to wait for canplaythrough before hero advances + cache-bust reencoded clips
// 22Oct2026 - Used Composer via Cursor to polish homepage hero amp, CTA layout, breathing room, sound hint
// 22Oct2026 - Used Composer via Cursor to center homepage hero title, wedding line, and RSVP stack
// 22Oct2026 - Used Composer via Cursor to even homepage hero stack gaps with a single flex gap
// 22Oct2026 - Used Composer via Cursor to drop hero overlay bottom green fade
// 22Oct2026 - Used Composer via Cursor to match homepage RSVP to save-the-date calendar outline pill
// 22Oct2026 - Used Composer via Cursor to tighten hero title→wedding optical gap for Great Vibes line-box
// 22Oct2026 - Used Composer via Cursor to fix mobile sound toggle swallowed by hero touch preventDefault
// 22Oct2026 - Used Composer via Cursor to dim hero video with uniform 20% black overlay
// 02Dec2026 - Used Claude Code to move the clip dots above the scroll arrow and stop the bottom items jumping up when the phone's bottom bar hides (no safe-area padding)
// 22Oct2026 - Used Composer via Cursor to stop mobile RSVP jump (opacity-only entrance + title min-height)
// 22Oct2026 - Used Composer via Cursor to use cropped logo ampersand image in homepage hero title
// 22Oct2026 - Used Composer via Cursor to swap hero names to gold script PNGs on one line
// 22Oct2026 - Used Composer via Cursor to cache-bust hero amp CDN URL after R2 upload
// 22Oct2026 - Used Composer via Cursor to swap Gemini gold scripts + amp and cache-bust CDN URLs
// 22Oct2026 - Used Composer via Cursor to drop hero video dim and rely on gold title glow
// 22Oct2026 - Used Composer via Cursor to swap Rosa PNG, drop gold glow for shadow, tighten title gap
// 22Oct2026 - Used Composer via Cursor to bust hero PNG cache, grow names 50%, match capital-R heights
// 22Oct2026 - Used Composer via Cursor to replace hero name PNGs with Pinyon Script text (logo match)
// 22Oct2026 - Used Composer via Cursor to set hero names in white Quasar Velour Script
// 22Oct2026 - Used Composer via Cursor to mix Great Vibes capital R with Quasar Velour hero names
// 22Oct2026 - Used Composer via Cursor to flip hero fonts: Quasar R + Great Vibes remainder
// 22Oct2026 - Used Composer via Cursor to set hero title entirely in Xyric Nocturne
// 22Oct2026 - Used Composer via Cursor to swap homepage hero title font to Allura
// 22Oct2026 - Used Composer via Cursor to swap homepage hero title font to Italianno
// 22Oct2026 - Used Composer via Cursor to harden home music stop on navigate away
// 22Oct2026 - Used Composer via Cursor to wire heroTitleFont on homepage hero h1
// 22Oct2026 - Used Composer via Cursor to apply Montserrat on hero wedding line + RSVP
// 22Oct2026 - Used Composer via Cursor to apply Forum on hero wedding line + RSVP
// 22Oct2026 - Used Composer via Cursor to grow hero title/wedding/RSVP sizes 50%
// 22Oct2026 - Used Composer via Cursor to strengthen hero title shadow, bold wedding line, tighten title gap
// 22Oct2026 - Used Composer via Cursor to fluid-scale hero title/wedding/RSVP on mobile
// 22Oct2026 - Used Composer via Cursor to add light center hero-scrim under title stack
// 22Oct2026 - Used Composer via Cursor to swap hero opening videos 1 and 2 (Dolomites before Zion)
// 22Oct2026 - Used Composer via Cursor to fade hero video plane ~25% via black overlay
// 22Oct2026 - Used Composer via Cursor to set hero-video-fade to 20% and remove hero-scrim
// 16Dec2026 - Used Composer via Cursor to drop hero RSVP; thicken + speed scroll arrow
// 16Dec2026 - Used Composer via Cursor to cache-bust Daymaniyat hero clip after rock-lettering blur
// 16Dec2026 - Used Composer via Cursor to cache-bust after milder (0.2×) rock-lettering blur
// 16Dec2026 - Used Composer via Cursor to cache-bust after right-side rocks-only milder blur
// 16Dec2026 - Used Composer via Cursor to match hero typography to save-the-date invite
// 16Dec2026 - Used Composer via Cursor to restore thinner hero scroll arrow stroke/size
// 16Dec2026 - Used Composer via Cursor to keep Daymaniyat and El Nido hero clips out of first three shuffle slots
// 16Dec2026 - Used Composer via Cursor to cache-bust after last-R-and-A-only rock blur
// 18Dec2026 - Used Composer via Cursor to serve cleaned Daymaniyat hero clips (landscape + vertical) from R2
// 18Dec2026 - Used Composer via Cursor to drop Daymaniyat from deferred openers (El Nido only)
// 18Dec2026 - Used Composer via Cursor to defer El Nido, Tortuguero, and Kawasan from first three slots
// 16Dec2026 - Used Composer via Cursor to restore Pinyon Script for Rosa & Riccardo names
// 16Dec2026 - Used Composer via Cursor to style hero & alone in Great Vibes (flourished glyph)
// 16Dec2026 - Used Composer via Cursor to restore Rosa & Riccardo title amp/tracking from before Great Vibes pass
// 16Dec2026 - Used Composer via Cursor to restore Rosa & Riccardo names markup/CSS from 567bbcf (~1 week ago)
// 16Dec2026 - Used Composer via Cursor to add Finland lake boat hero clip from 2s
"use client";

import { useState, useEffect, useRef, useCallback, type SyntheticEvent } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { heroTitleFont, heroDisplaySerif } from "@/lib/fonts";

let homeHasAnimated = false;

const MEDIA_BASE = "https://media.rickyandrosa.com";
/** Bumps when hero MP4s change so browsers drop old immutable caches. */
const HERO_CACHE_BUST = "v=20261218a";
/** Fleetwood Mac — “I want to be with you everywhere”. Upload via `npm run upload-media`. */
const HOME_MUSIC = `${MEDIA_BASE}/everywhere.mp3`;

interface HeroVideo {
  src: string;
  /** Optional vertical crop for phones / portrait; landscape `src` stays the desktop default. */
  srcPortrait?: string;
  objectPosition?: string;
  location: string;
}

function heroSrc(file: string) {
  return `${MEDIA_BASE}/hero-videos/${file}?${HERO_CACHE_BUST}`;
}

/** Bumps when the poster JPGs change. */
const HERO_POSTER_CACHE_BUST = "p=20261218a";

/** Still of the clip (hero-videos/posters/<name>.jpg), shown only when autoplay is blocked. */
function heroPoster(videoSrc: string) {
  // Portrait files are `*_vertical.mp4`; poster always uses the landscape basename.
  const file = videoSrc
    .split("/")
    .pop()!
    .split("?")[0]
    .replace(/_vertical\.mp4$/, ".mp4")
    .replace(/\.mp4$/, ".jpg");
  return `${MEDIA_BASE}/hero-videos/posters/${file}?${HERO_POSTER_CACHE_BUST}`;
}

const HERO_VIDEOS: HeroVideo[] = [
  { src: heroSrc("GH010038_1732759039324.mp4"), location: "La Fortuna, Costa Rica" },
  { src: heroSrc("GH010071_1732989066470.mp4"), location: "Tortuguero, Costa Rica" },
  { src: heroSrc("GH010152_1773561192800.mp4"), location: "El Nido, Philippines" },
  { src: heroSrc("GH010273_1773562971855.mp4"), location: "Kawasan Falls, Philippines" },
  { src: heroSrc("GH010312_1773563884273.mp4"), objectPosition: "50% 50%", location: "Cebu, Philippines" },
  { src: heroSrc("Norway00001890.mp4"), objectPosition: "15% 70%", location: "Senja, Norway" },
  { src: heroSrc("Norway00010415.mp4"), location: "Senja, Norway" },
  { src: heroSrc("Norway00010920.mp4"), objectPosition: "30% 65%", location: "Blåisvatnet, Norway" },
  { src: heroSrc("Zion00007503.mp4"), objectPosition: "40% 55%", location: "Utah" },
  { src: heroSrc("Zion00008579.mp4"), objectPosition: "40% 60%", location: "Utah" },
  { src: heroSrc("CostaRica00023976.mp4"), objectPosition: "50% 70%", location: "Playa Cocles, Costa Rica" },
  { src: heroSrc("Dolomites00003000.mp4"), location: "Dolomites, Italy" },
  { src: heroSrc("Dubai00000000.mp4"), location: "Dubai, UAE" },
  { src: heroSrc("DubaiDesert00000360.mp4"), objectPosition: "45% 50%", location: "Arabian Desert" },
  { src: heroSrc("DubaiDunes00000000.mp4"), location: "Arabian Desert" },
  {
    src: heroSrc("IMG2659_00000300.mp4"),
    srcPortrait: heroSrc("IMG2659_00000300_vertical.mp4"),
    location: "Daymaniyat Islands, Oman",
  },
  { src: heroSrc("Finland00002000.mp4"), location: "Pyhäjärvi, Finland" },
];

function shuffleArray<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Never open the hero on these clips — keep them at index ≥ 3 after shuffle.
 * Daymaniyat is intentionally not deferred.
 */
const DEFERRED_OPENER_FILES = new Set([
  "GH010152_1773561192800.mp4", // El Nido, Philippines
  "GH010071_1732989066470.mp4", // Tortuguero, Costa Rica
  "GH010273_1773562971855.mp4", // Kawasan Falls, Philippines
]);
const DEFERRED_OPENER_MIN_INDEX = 3;

function heroFileName(video: HeroVideo): string {
  return video.src.split("/").pop()!.split("?")[0];
}

function isDeferredOpener(video: HeroVideo): boolean {
  return DEFERRED_OPENER_FILES.has(heroFileName(video));
}

/** After Fisher–Yates, swap deferred clips out of slots 0–2 into later free slots. */
function enforceDeferredOpeners(queue: HeroVideo[]): HeroVideo[] {
  const out = [...queue];
  for (let i = 0; i < DEFERRED_OPENER_MIN_INDEX && i < out.length; i++) {
    if (!isDeferredOpener(out[i])) continue;
    const swapWith = out.findIndex(
      (v, j) => j >= DEFERRED_OPENER_MIN_INDEX && !isDeferredOpener(v),
    );
    if (swapWith === -1) break;
    [out[i], out[swapWith]] = [out[swapWith], out[i]];
  }
  return out;
}

/** Fully random order; later cycles reshuffle without repeating the clip just shown. */
function buildOpeningQueue(): HeroVideo[] {
  return enforceDeferredOpeners(shuffleArray(HERO_VIDEOS));
}

function reshuffleAfter(last: HeroVideo | undefined): HeroVideo[] {
  // Deferred openers out of 0–2 first; then avoid repeating `last` at the new head.
  const queue = enforceDeferredOpeners(shuffleArray(HERO_VIDEOS));
  if (last && queue.length > 1 && queue[0].src === last.src) {
    const swapWith = queue.findIndex(
      (v, j) => j >= 1 && !isDeferredOpener(v) && v.src !== last.src,
    );
    if (swapWith !== -1) {
      [queue[0], queue[swapWith]] = [queue[swapWith], queue[0]];
    }
  }
  return queue;
}

function useRotatingVideo(intervalMs = 8000) {
  const queueRef = useRef<HeroVideo[]>([]);
  const posRef = useRef(0);
  const [current, setCurrent] = useState<HeroVideo | null>(null);
  const [next, setNext] = useState<HeroVideo | null>(null);
  const [tick, setTick] = useState(0);
  const [position, setPosition] = useState(0);
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const preloadRef = useRef<HTMLVideoElement | null>(null);
  const nextReadyRef = useRef(false);
  const pendingAdvanceRef = useRef(false);
  /**
   * The browser refused to autoplay (iPhone Low Power Mode, some data savers). Then each clip
   * shows its still instead, and the rotation runs as a slideshow without waiting for videos to
   * buffer (they may never load). A tap starts playback, which clears this.
   */
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const autoplayBlockedRef = useRef(false);
  useEffect(() => {
    autoplayBlockedRef.current = autoplayBlocked;
  }, [autoplayBlocked]);

  /** Show queue position `pos` now (cross-fades via AnimatePresence) and restart the 8s timer. */
  const goTo = useCallback((pos: number) => {
    const queue = queueRef.current;
    if (queue.length === 0) return;
    pendingAdvanceRef.current = false;
    nextReadyRef.current = false;
    posRef.current = pos;
    setPosition(pos);
    setCurrent(queue[pos]);
    setNext(queue[(pos + 1) % queue.length]);
    setTick((t) => t + 1);
  }, []);

  const commitAdvance = useCallback(() => {
    let pos = posRef.current + 1;
    if (pos >= queueRef.current.length) {
      queueRef.current = reshuffleAfter(queueRef.current[queueRef.current.length - 1]);
      pos = 0;
    }
    goTo(pos);
  }, [goTo]);

  /** Swipe down: previous clip in this shuffle (wraps to the last one). */
  const goBack = useCallback(() => {
    const len = queueRef.current.length;
    if (len === 0) return;
    goTo((posRef.current - 1 + len) % len);
  }, [goTo]);

  const requestAdvance = useCallback(() => {
    if (nextReadyRef.current || autoplayBlockedRef.current) {
      commitAdvance();
      return;
    }
    pendingAdvanceRef.current = true;
    // Nudge preload in case the browser deferred it
    preloadRef.current?.load();
  }, [commitAdvance]);

  useEffect(() => {
    const queue = buildOpeningQueue();
    queueRef.current = queue;
    posRef.current = 0;
    setCount(queue.length);
    setCurrent(queue[0]);
    setNext(queue[1]);
  }, []);

  useEffect(() => {
    nextReadyRef.current = false;
  }, [next?.src]);

  const onNextReady = useCallback(() => {
    nextReadyRef.current = true;
    if (pendingAdvanceRef.current) commitAdvance();
  }, [commitAdvance]);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(requestAdvance, intervalMs);
    return () => clearTimeout(id);
  }, [tick, requestAdvance, intervalMs, paused]);

  const pause = useCallback(() => {
    setPaused(true);
    videoRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    setPaused(false);
    // Runs inside the tap, so it also starts playback where autoplay was blocked.
    videoRef.current?.play().catch(() => {});
  }, []);

  // Each new clip: try to play it; NotAllowedError means autoplay is blocked.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !current) return;
    el.play().catch((err: unknown) => {
      if (err instanceof DOMException && err.name === "NotAllowedError") setAutoplayBlocked(true);
    });
  }, [current]);

  const onPlaying = useCallback(() => setAutoplayBlocked(false), []);

  return {
    current,
    next,
    nextSrc: next?.src ?? null,
    advance: requestAdvance,
    skipForward: commitAdvance,
    skipBack: goBack,
    goTo,
    position,
    count,
    pause,
    resume,
    videoRef,
    preloadRef,
    onNextReady,
    autoplayBlocked,
    onPlaying,
  };
}

function GoldDot() {
  return (
    <span className="px-1.5 text-[#D4AF63]" aria-hidden="true">
      ·
    </span>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M11 5 6 9H3v6h3l5 4V5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="m16 9 5 5M21 9l-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M11 5 6 9H3v6h3l5 4V5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function useHomeMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [showMusicHint, setShowMusicHint] = useState(true);

  useEffect(() => {
    let cancelled = false;
    const audio = new Audio(HOME_MUSIC);
    audio.loop = true;
    audio.preload = "auto";
    audio.muted = true;
    audio.volume = 1;
    audioRef.current = audio;
    // Muted autoplay is allowed in most browsers; unmute happens via the icon.
    void audio.play().then(() => {
      // Late play() settle after unmount must not keep audio alive.
      if (cancelled) {
        audio.pause();
        audio.src = "";
      }
    }).catch(() => {});
    return () => {
      cancelled = true;
      audio.pause();
      audio.muted = true;
      audio.removeAttribute("src");
      audio.src = "";
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const toggle = useCallback((e: SyntheticEvent) => {
    e.stopPropagation();
    e.preventDefault();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.muted) {
      audio.muted = false;
      setMuted(false);
      setShowMusicHint(false);
      void audio.play().catch(() => {});
    } else {
      audio.muted = true;
      setMuted(true);
    }
  }, []);

  const dismissMusicHint = useCallback(() => setShowMusicHint(false), []);

  return { muted, toggle, showMusicHint, dismissMusicHint };
}

export function HomeHero() {
  const { t } = useI18n();
  const {
    current: currentVideo,
    next: nextVideo,
    nextSrc,
    advance,
    skipForward,
    skipBack,
    goTo,
    position,
    count,
    pause,
    resume,
    videoRef,
    preloadRef,
    onNextReady,
    autoplayBlocked,
    onPlaying,
  } = useRotatingVideo(8000);
  const {
    muted,
    toggle: toggleMusic,
    showMusicHint,
    dismissMusicHint,
  } = useHomeMusic();
  const activeSrcRef = useRef(currentVideo?.src ?? "");
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    homeHasAnimated = true;
  }, []);
  if (currentVideo) activeSrcRef.current = currentVideo.src;

  // Slideshow mode: fetch the next still ahead of time.
  useEffect(() => {
    if (autoplayBlocked && nextSrc) new Image().src = heroPoster(nextSrc);
  }, [autoplayBlocked, nextSrc]);

  // Touch: hold to pause; swipe left for the next clip, right for the previous one.
  // Vertical swipes are left to the browser so the page scrolls (touch-action: pan-y).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let holding = false;
    let startX = 0;
    let startY = 0;
    const SWIPE_PX = 50;
    const onTouchStart = (e: TouchEvent) => {
      const target = e.target;
      if (target instanceof Element && target.closest("a, button")) return;
      holding = true;
      startX = e.touches[0]?.clientX ?? 0;
      startY = e.touches[0]?.clientY ?? 0;
      pause();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!holding) return;
      holding = false;
      const touch = e.changedTouches[0];
      const dx = (touch?.clientX ?? startX) - startX;
      const dy = (touch?.clientY ?? startY) - startY;
      resume();
      if (Math.abs(dx) > SWIPE_PX && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) skipForward();
        else skipBack();
      }
    };
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [pause, resume, skipForward, skipBack]);

  // Trackpad: a sideways two-finger swipe changes clip; vertical scrolling scrolls the page.
  // After a switch, ignore wheel events until the gesture (incl. inertia) goes quiet.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const THRESHOLD = 40;
    const QUIET_MS = 250;
    const MIN_GAP_MS = 600;
    let acc = 0;
    let locked = false;
    let lastSwitch = 0;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); // also stops the browser's swipe-to-go-back
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        locked = false;
        acc = 0;
      }, QUIET_MS);
      if (locked || Date.now() - lastSwitch < MIN_GAP_MS) return;
      acc += e.deltaX;
      if (Math.abs(acc) < THRESHOLD) return;
      if (acc > 0) skipForward();
      else skipBack();
      acc = 0;
      locked = true;
      lastSwitch = Date.now();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(quiet);
    };
  }, [skipForward, skipBack]);

  // Scrolled down to the sections: pause the clip and the rotation; resume when back.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? resume() : pause()),
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pause, resume]);

  // The fade into the green below grows with scrolling: none at the top, full after about a third of a screen of scrolling.
  const { scrollY } = useScroll();
  const fadeIn = useTransform(scrollY, (y) =>
    typeof window === "undefined" ? 0 : Math.min(1, Math.max(0, y / (window.innerHeight * 0.3))),
  );

  const scrollToSections = () =>
    document.getElementById("events")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <section
      ref={sectionRef}
      className="hero-fullbleed relative overflow-hidden bg-[#0F3B2C] select-none"
      style={{ WebkitTouchCallout: "none", touchAction: "pan-y" }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {nextVideo && (
        <video
          key={nextVideo.src}
          ref={(el) => {
            preloadRef.current = el;
          }}
          {...(nextVideo.srcPortrait ? {} : { src: nextVideo.src })}
          preload="auto"
          muted
          playsInline
          className="pointer-events-none absolute h-0 w-0 opacity-0"
          onCanPlayThrough={onNextReady}
          onLoadedData={(e) => {
            // Fallback when canplaythrough never fires (some mobile browsers)
            if (e.currentTarget.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) onNextReady();
          }}
        >
          {nextVideo.srcPortrait ? (
            <>
              <source
                src={nextVideo.srcPortrait}
                media="(max-width: 767px), (orientation: portrait)"
              />
              <source src={nextVideo.src} />
            </>
          ) : null}
        </video>
      )}
      <AnimatePresence mode="popLayout">
        {currentVideo && (
          <motion.video
            key={currentVideo.src}
            ref={(el) => {
              if (el) videoRef.current = el;
            }}
            autoPlay
            muted
            playsInline
            preload="auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: currentVideo.objectPosition }}
            {...(currentVideo.srcPortrait ? {} : { src: currentVideo.src })}
            onPlaying={onPlaying}
            onEnded={(e) => {
              const active = e.currentTarget.currentSrc || e.currentTarget.src;
              if (active.includes(activeSrcRef.current.split("?")[0]) || active.includes("IMG2659_00000300")) {
                advance();
              }
            }}
          >
            {currentVideo.srcPortrait ? (
              <>
                <source
                  src={currentVideo.srcPortrait}
                  media="(max-width: 767px), (orientation: portrait)"
                />
                <source src={currentVideo.src} />
              </>
            ) : null}
          </motion.video>
        )}
      </AnimatePresence>
      {/* Autoplay blocked: a still of each clip in its place (tap anywhere to play) */}
      <AnimatePresence>
        {autoplayBlocked && currentVideo && (
          <motion.img
            key={currentVideo.src}
            src={heroPoster(currentVideo.src)}
            alt=""
            aria-hidden="true"
            draggable={false}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: currentVideo.objectPosition }}
          />
        )}
      </AnimatePresence>

      {/* Clip dots, just above the scroll arrow at the bottom; tap to jump */}
      {count > 1 && (
        <nav
          aria-label="Hero videos"
          className="absolute bottom-[3.4rem] left-1/2 z-20 flex -translate-x-1/2 flex-row items-center sm:bottom-[5.4rem]"
        >
          {Array.from({ length: count }, (_, i) => {
            const on = i === position;
            return (
              <button
                key={i}
                type="button"
                aria-label={`Video ${i + 1} of ${count}`}
                aria-current={on ? "true" : undefined}
                onClick={() => goTo(i)}
                onTouchStart={(e) => e.stopPropagation()}
                className="group flex h-9 w-4 items-center justify-center min-[360px]:w-[18px] sm:w-5"
              >
                <span
                  className={`block h-1 w-1 rounded-full transition-colors duration-500 sm:h-1.5 sm:w-1.5 ${
                    on ? "bg-white shadow-[0_0_6px_rgba(255,255,255,0.7)]" : "bg-white/35 group-hover:bg-white/60"
                  }`}
                />
              </button>
            );
          })}
        </nav>
      )}

      {/* Overall video-plane fade (~20%) — delete this node + .hero-video-fade in globals.css to revert */}
      <div aria-hidden="true" className="hero-video-fade" />

      {/* Light neutral shade at the very top so the logo reads over bright video (no green band) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[2] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.28)_0%,rgba(0,0,0,0.1)_8%,rgba(0,0,0,0)_15%)]"
      />

      {/* Names row from 567bbcf + today’s WEDDING / date-place Bodoni. Opacity-only entrance + title min-height. */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-5 text-center sm:gap-4">
        <motion.h1
          initial={homeHasAnimated ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.5 }}
          className={`hero-title m-0 -mb-[0.2em] w-full max-w-[min(100%,56rem)] text-white ${heroTitleFont.className}`}
        >
          <span className="hero-title-row">
            Rosa
            <span className="hero-amp">&amp;</span>
            Riccardo
          </span>
        </motion.h1>

        <motion.p
          initial={homeHasAnimated ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.85 }}
          className={`hero-wedding-line ${heroDisplaySerif.className}`}
        >
          {t.home.wedding}
        </motion.p>

        <motion.p
          initial={homeHasAnimated ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 1.05 }}
          className={`hero-details-line ${heroDisplaySerif.className}`}
        >
          {t.home.dateShort}
          <GoldDot />
          {t.home.city}
        </motion.p>
      </div>

      {/* Bottom of the hero fades into the green of the section below as you scroll (none at the top) */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: fadeIn, scaleY: fadeIn, transformOrigin: "bottom" }}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[7svh] max-h-14 bg-[linear-gradient(to_bottom,rgba(31,58,46,0)_0%,rgba(31,58,46,0.12)_22%,rgba(31,58,46,0.4)_50%,rgba(31,58,46,0.78)_78%,#1f3a2e_100%)]"
      />

      {/* Scroll down to the sections */}
      <button
        type="button"
        onClick={scrollToSections}
        onTouchStart={(e) => e.stopPropagation()}
        aria-label={t.home.scrollDown}
        className="absolute bottom-1 left-1/2 z-10 -translate-x-1/2 p-2 text-white/85 transition-colors hover:text-[#E3C78A] sm:bottom-8"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.4} className="h-8 w-8 motion-safe:animate-[hero-scroll-hint_1.6s_ease-in-out_infinite]" aria-hidden="true">
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Place name + sound — bottom right (phones: name bottom left, sound bottom right, either side of the arrow) */}
      <div className="pointer-events-none absolute inset-x-5 bottom-3 z-10 flex items-center justify-between gap-2.5 *:pointer-events-auto sm:inset-x-auto sm:bottom-10 sm:right-[4.5rem] sm:justify-end">
        <AnimatePresence mode="wait">
          {currentVideo && (
            <motion.p
              key={currentVideo.location}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="max-w-[calc(50%-2.75rem)] font-sans text-[12px] font-medium leading-snug tracking-[0.14em] text-white sm:max-w-none"
            >
              {currentVideo.location}
            </motion.p>
          )}
        </AnimatePresence>
        <button
          type="button"
          onClick={toggleMusic}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          onAnimationEnd={dismissMusicHint}
          aria-label={muted ? t.home.unmuteMusic : t.home.muteMusic}
          aria-pressed={!muted}
          className={`flex h-8 w-8 shrink-0 items-center justify-center text-white/80 transition-colors hover:text-[#E3C78A] ${
            muted && showMusicHint ? "sound-hint-once" : ""
          }`}
        >
          <SoundIcon muted={muted} />
        </button>
      </div>
    </section>
  );
}
