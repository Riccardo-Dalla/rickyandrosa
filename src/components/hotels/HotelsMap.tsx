// 01Dec2026 - Used Claude Code to replace the live hotels map with a picture drawn from OpenStreetMap data (no map widget, no attribution clutter on the map)
// 01Dec2026 - Used Claude Code to flatten the hotels map: no frame or shadow, edges fade into the page
// 01Dec2026 - Used Claude Code to add the small hotels map with the recommended area highlighted (static, no zoom buttons)

/** Edges fade into the page (no frame, no shadow), so the map reads as part of the background. */
const FEATHER = "linear-gradient(to right, transparent, #000 5%, #000 95%, transparent), linear-gradient(to bottom, transparent, #000 5%, #000 95%, transparent)";

/**
 * Small square map: the recommended area shaded in gold, the hotels as dots (the wedding hotel is larger).
 * It is a picture (public/hotels/recommended-area-map.jpg, drawn from OpenStreetMap data), not a live map.
 */
export function HotelsMap({
  label,
  centroLabel,
  size,
  className = "",
}: {
  label: string;
  centroLabel: string;
  /** Side of the square in px */
  size: number;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-rr-cream ${className}`}
      style={{ width: size, height: size, WebkitMaskImage: FEATHER, maskImage: FEATHER, WebkitMaskComposite: "source-in", maskComposite: "intersect" }}
      role="img"
      aria-label={label}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small local picture */}
      <img src="/hotels/recommended-area-map.jpg" alt="" draggable={false} className="h-full w-full object-cover" />
      <p className="pointer-events-none absolute left-1.5 top-1.5 flex items-center gap-1 whitespace-nowrap rounded-full bg-white/80 px-1.5 py-0.5 font-sans text-[7px] font-medium uppercase tracking-[0.1em] text-rr-green md:bottom-2 md:left-2 md:top-auto md:gap-1.5 md:px-2.5 md:py-1 md:text-[9px] md:tracking-[0.18em]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-sm border border-[#B08B5B] bg-[#C5A47E]/50 md:h-2 md:w-2" />
        {centroLabel}
      </p>
      {/* Required credit for the map data, kept very small */}
      <p className="pointer-events-none absolute bottom-0.5 right-1 font-sans text-[5px] leading-none text-rr-green/45 md:text-[6px]">© OpenStreetMap contributors · © OpenMapTiles</p>
    </div>
  );
}
