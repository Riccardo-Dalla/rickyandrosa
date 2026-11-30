// 28Nov2026 - Used Claude Code to keep the RSVPify form loaded in the root layout so /rsvp opens instantly
// 30Nov2026 - Used Claude Code to add an always-visible "open the form directly" fallback link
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

/**
 * RSVPify sits behind Cloudflare. When Cloudflare decides to check a visitor, its check page
 * refuses to load inside another site's frame, and phone browsers (all of iOS) block the
 * "verified" cookie in embeds, so the embedded form often shows a blank "refused to connect"
 * frame on phones. Every device gets a link that opens RSVPify directly as a fallback.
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
  // Embed everywhere when on /rsvp. Background preloading only on desktop (saves phone data).
  const canPreload = isTouch === false;
  const shouldLoad = isRsvp || (canPreload && preloaded);

  // On /rsvp: probe the RSVPify host; if this browser is being challenged, open the form directly.
  useEffect(() => {
    if (!isRsvp || !AUTO_REDIRECT_WHEN_BLOCKED) return;
    let done = false;
    const img = new Image();
    const timer = setTimeout(() => (done = true), PROBE_TIMEOUT_MS);
    img.onload = () => {
      done = true;
      clearTimeout(timer);
    };
    img.onerror = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      window.location.assign(RSVPIFY_DIRECT_URL);
    };
    img.src = `${BLOCK_PROBE_URL}?probe=${Date.now()}`;
    return () => {
      done = true;
      clearTimeout(timer);
    };
  }, [isRsvp]);

  // Off /rsvp, start loading shortly after the page settles (desktop only).
  useEffect(() => {
    if (!canPreload || shouldLoad || skip) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const schedule = () => {
      timer = setTimeout(() => setPreloaded(true), PRELOAD_DELAY_MS);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
    };
  }, [canPreload, shouldLoad, skip]);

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
            className={`mx-auto block min-h-0 w-full max-w-3xl flex-1 border-0 ${isTouch ? "order-last" : ""}`}
          />
          {/* Always-available way out if the embed is blocked (blank "refused to connect" frame).
              Phones: a clear bar on top. Desktop: a small pill in the corner. */}
          <a
            href={RSVPIFY_DIRECT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={
              isTouch
                ? "flex shrink-0 items-center justify-center gap-2 bg-rr-gold px-4 py-2.5 font-sans text-[12px] font-semibold text-rr-green"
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
