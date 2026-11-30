// 28Nov2026 - Used Claude Code to keep the RSVPify form loaded in the root layout so /rsvp opens instantly
// 30Nov2026 - Used Claude Code to add an always-visible "open the form directly" fallback link
// 30Nov2026 - Used Claude Code to preload the form on phones too (after the block check, skipped on data saver / slow connections)
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n/context";

/**
 * The page RSVPify's embed script loads. We render the iframe ourselves instead of
 * running that script: the script added duplicate iframes, wrapped them in its own
 * sized container, and forced them visible, all of which fought this component.
 */
const RSVPIFY_FORM_URL = "https://rickyandrosa.rsvpify.com/?embed=1";
/** The same form opened directly (top-level), where Cloudflare's browser check works. */
const RSVPIFY_DIRECT_URL = "https://rickyandrosa.rsvpify.com/";
const RSVP_PATH = "/rsvp";
/**
 * Block detection: Cloudflare challenges every path on the RSVPify host for a blocked visitor,
 * images included, under the same cookie rules as the iframe. So if this tiny image fails to load
 * from the guest's browser, the embed would show a blank "refused to connect" frame; send them to
 * the form directly instead. Only safe if the favicon exists for unblocked visitors.
 */
const BLOCK_PROBE_URL = "https://rickyandrosa.rsvpify.com/favicon.ico";
/** On: https://rickyandrosa.rsvpify.com/favicon.ico confirmed to load for an unblocked browser (30 Nov 2026). */
const AUTO_REDIRECT_WHEN_BLOCKED = true;
const PROBE_TIMEOUT_MS = 6000;
/** Pages with their own experience where the form is never needed. */
const SKIP_PRELOAD = ["/save-the-date", "/singles"];
/** Wait after page load before warming the form, so it never competes with the page itself. */
const PRELOAD_DELAY_MS = 2000;
/** Phones wait longer: the form is ~5.5 MB and the hero videos come first. */
const PRELOAD_DELAY_TOUCH_MS = 4000;

/** Data saver on, or a 2G/3G connection (Chrome/Android only; iPhones don't report this). */
function prefersLessData(): boolean {
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  return !!conn && (conn.saveData === true || /(^|-)2g$|^3g$/.test(conn.effectiveType ?? ""));
}

/**
 * RSVPify sits behind Cloudflare. When Cloudflare decides to check a visitor, its check page
 * refuses to load inside another site's frame, and phone browsers (all of iOS) block the
 * "verified" cookie in embeds, so the embedded form often shows a blank "refused to connect"
 * frame on phones. Every device gets a link that opens RSVPify directly as a fallback.
 * Before the form loads, a tiny image from RSVPify checks for this: blocked guests on /rsvp are
 * sent to the form directly, and phones skip the background preload.
 */
function useIsTouchDevice() {
  const [touch, setTouch] = useState<boolean | null>(null);
  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const update = () => setTouch(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return touch;
}

/**
 * Lives in the root layout so the RSVPify iframe survives client-side navigation.
 * On other pages it loads hidden in the background; on /rsvp it is shown. Guests
 * who leave /rsvp mid-form also come back to where they were.
 */
export function RsvpEmbed() {
  const { t } = useI18n();
  const r = t.rsvpPage;
  const pathname = usePathname();
  const isRsvp = pathname === RSVP_PATH;
  const skip = SKIP_PRELOAD.some((p) => pathname?.startsWith(p));
  const isTouch = useIsTouchDevice();
  const [preloaded, setPreloaded] = useState(false);
  // Only read in effects and after the delayed preload, so server and first client render match.
  const [lessData] = useState(() => typeof navigator !== "undefined" && prefersLessData());
  // Background preloading off /rsvp: desktop and phones, except on data saver / slow connections.
  const canPreload = isTouch !== null && !lessData;

  // Probe the RSVPify host once the form starts loading (also during desktop preloading), so the
  // result is ready by the time the guest reaches /rsvp. "pending" keeps the iframe hidden, so a
  // blocked guest never sees the blank "refused to connect" frame before being redirected.
  const [probe, setProbe] = useState<"pending" | "ok" | "blocked" | "timeout">("pending");
  const wantForm = isRsvp || (canPreload && preloaded);
  // Phones only start the ~5.5 MB form in the background once the check passes, so a guest who
  // would be blocked downloads nothing. Desktop loads it alongside the check, as before.
  const shouldLoad = isRsvp || (wantForm && (!isTouch || probe === "ok" || !AUTO_REDIRECT_WHEN_BLOCKED));
  useEffect(() => {
    if (!wantForm || !AUTO_REDIRECT_WHEN_BLOCKED || probe !== "pending") return;
    let settled = false;
    const img = new Image();
    const timer = setTimeout(() => {
      settled = true;
      setProbe("timeout");
    }, PROBE_TIMEOUT_MS);
    img.onload = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      setProbe("ok");
    };
    img.onerror = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      setProbe("blocked");
    };
    img.src = `${BLOCK_PROBE_URL}?probe=${Date.now()}`;
    return () => {
      settled = true;
      clearTimeout(timer);
    };
  }, [wantForm, probe]);

  // Blocked and on /rsvp: open the form directly (replace, so Back returns to the previous page).
  useEffect(() => {
    if (isRsvp && probe === "blocked") window.location.replace(RSVPIFY_DIRECT_URL);
  }, [isRsvp, probe]);

  const showForm = !AUTO_REDIRECT_WHEN_BLOCKED || probe === "ok" || probe === "timeout";

  // Off /rsvp, start loading shortly after the page settles.
  useEffect(() => {
    if (!canPreload || preloaded || isRsvp || skip) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => setPreloaded(true), isTouch ? PRELOAD_DELAY_TOUCH_MS : PRELOAD_DELAY_MS);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
    };
  }, [canPreload, preloaded, isRsvp, skip, isTouch]);

  return (
    // top-[72px] clears the fixed nav. The iframe stays in a centered column because
    // RSVPify scales its header image to the iframe width. The green matches the
    // RSVPify theme.
    <div
      aria-hidden={!isRsvp}
      inert={!isRsvp}
      className={`fixed inset-x-0 bottom-0 top-[72px] flex flex-col bg-[#1f3a2e] ${
        isRsvp ? "z-30" : "-z-10 invisible opacity-0 pointer-events-none"
      }`}
    >
      {shouldLoad && (
        <>
          <iframe
            src={RSVPIFY_FORM_URL}
            title="RSVP"
            allow="payment"
            className={`mx-auto block min-h-0 w-full max-w-3xl flex-1 border-0 transition-opacity duration-500 ${
              isTouch ? "order-last" : ""
            } ${showForm ? "opacity-100" : "invisible opacity-0"}`}
          />
          {!showForm && (
            <div className="absolute inset-0 flex items-center justify-center" aria-live="polite">
              <span className="h-8 w-8 animate-spin rounded-full border-2 border-rr-gold/30 border-t-rr-gold" />
            </div>
          )}
          {/* Always-available way out if the embed is blocked (blank "refused to connect" frame).
              Phones: a quiet line under the menu. Desktop: a small pill in the corner. */}
          <a
            href={RSVPIFY_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isTouch
                ? "flex shrink-0 items-center justify-center gap-1.5 px-4 py-1.5 font-sans text-[11px] text-rr-cream/60 underline decoration-rr-cream/30 underline-offset-2"
                : "absolute bottom-4 left-4 rounded-full bg-rr-green/90 px-4 py-2 font-sans text-[11px] text-rr-cream/80 shadow-lg ring-1 ring-rr-cream/15 backdrop-blur transition-colors hover:text-rr-gold"
            }
          >
            {r.fallback} ↗
          </a>
        </>
      )}
    </div>
  );
}
