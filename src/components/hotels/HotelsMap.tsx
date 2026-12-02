// 01Dec2026 - Used Claude Code to turn the recommended-area map into the photo of the "Pick your own" hotel card
// 01Dec2026 - Used Claude Code to replace the live hotels map with a picture drawn from OpenStreetMap data (no map widget, no attribution clutter on the map)
/**
 * The recommended area (Centro Storico) as a picture: shaded in gold on a quiet street map.
 * public/hotels/recommended-area-map.jpg is drawn from OpenStreetMap data, not a live map. Fills its parent.
 */
export function HotelsMap({ label, centroLabel }: { label: string; centroLabel: string }) {
  return (
    <div className="absolute inset-0" role="img" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element -- local picture */}
      <img src="/hotels/recommended-area-map.jpg" alt="" draggable={false} className="h-full w-full object-cover" />
      <p className="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/85 px-2.5 py-1 font-sans text-[8px] font-medium uppercase tracking-[0.18em] text-rr-green md:text-[9px]">
        <span className="h-2 w-2 shrink-0 rounded-sm border border-[#B08B5B] bg-[#C5A47E]/50" />
        {centroLabel}
      </p>
      {/* Required credit for the map data, kept very small */}
      <p className="pointer-events-none absolute bottom-1 right-1.5 font-sans text-[6px] leading-none text-rr-green/45">© OpenStreetMap contributors · © OpenMapTiles</p>
    </div>
  );
}
