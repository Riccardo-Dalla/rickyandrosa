// 28Nov2026 - Used Claude Code to keep the RSVPify form loaded in the root layout so /rsvp opens instantly
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * The page RSVPify's embed script loads. We render the iframe ourselves instead of
 * running that script: the script added duplicate iframes, wrapped them in its own
 * sized container, and forced them visible, all of which fought this component.
 */
const RSVPIFY_FORM_URL = "https://rickyandrosa.rsvpify.com/?embed=1";
const RSVP_PATH = "/rsvp";
/** Pages with their own experience where the form is never needed. */
const SKIP_PRELOAD = ["/save-the-date", "/singles"];
/** Wait after page load before warming the form, so it never competes with the page itself. */
const PRELOAD_DELAY_MS = 2000;

/**
 * Lives in the root layout so the RSVPify iframe survives client-side navigation.
 * On other pages it loads hidden in the background; on /rsvp it is shown. Guests
 * who leave /rsvp mid-form also come back to where they were.
 */
export function RsvpEmbed() {
  const pathname = usePathname();
  const isRsvp = pathname === RSVP_PATH;
  const skip = SKIP_PRELOAD.some((p) => pathname?.startsWith(p));
  const [preloaded, setPreloaded] = useState(false);
  const shouldLoad = isRsvp || preloaded;

  // Off /rsvp, start loading shortly after the page settles.
  useEffect(() => {
    if (shouldLoad || skip) return;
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
  }, [shouldLoad, skip]);

  return (
    // top-[72px] clears the fixed nav. The iframe stays in a centered column because
    // RSVPify scales its header image to the iframe width. The green matches the
    // RSVPify theme (its language screen is set to it via Custom CSS in RSVPify).
    <div
      aria-hidden={!isRsvp}
      inert={!isRsvp}
      className={`fixed inset-x-0 bottom-0 top-[72px] bg-[#1f3a2e] ${
        isRsvp ? "z-30" : "-z-10 invisible opacity-0 pointer-events-none"
      }`}
    >
      {shouldLoad && (
        <iframe
          src={RSVPIFY_FORM_URL}
          title="RSVP"
          allow="payment"
          className="mx-auto block h-full w-full max-w-3xl border-0"
        />
      )}
    </div>
  );
}
