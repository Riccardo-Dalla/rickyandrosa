// 28Nov2026 - Used Claude Code to add category icons shared by Bologna guide pins and list
import { CATEGORY_STYLE, type GuideCategory } from "@/lib/bolognaGuide";

/** 24×24 stroke icons (Lucide paths, ISC license): utensils, ice-cream cone, landmark. */
const ICON_PATHS: Record<GuideCategory, string[]> = {
  restaurants: [
    "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2",
    "M7 2v20",
    "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7",
  ],
  gelato: [
    "m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11",
    "M17 7A5 5 0 0 0 7 7",
    "M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4",
  ],
  sights: [
    "M3 22h18",
    "M6 18v-7",
    "M10 18v-7",
    "M14 18v-7",
    "M18 18v-7",
    "M12 2 20 7H4z",
  ],
};

export function CategoryIcon({
  category,
  className,
  color = "currentColor",
}: {
  category: GuideCategory;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {ICON_PATHS[category].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

/** Round badge in the category's pin colors, used in the list next to each place. */
export function CategoryBadge({ category, className = "h-10 w-10" }: { category: GuideCategory; className?: string }) {
  const { pin, icon } = CATEGORY_STYLE[category];
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      style={{ backgroundColor: pin }}
    >
      <CategoryIcon category={category} color={icon} className="h-[55%] w-[55%]" />
    </span>
  );
}

/** Teardrop map pin as an SVG string (map markers are plain DOM, not React). */
export function pinSvg(category: GuideCategory): string {
  const { pin, icon } = CATEGORY_STYLE[category];
  const paths = ICON_PATHS[category].map((d) => `<path d="${d}"/>`).join("");
  return `<svg width="34" height="43" viewBox="0 0 40 50" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path d="M20 49c-1.2 0-2-1-2.6-1.9C11.6 38.6 2 29.4 2 19.5 2 9.3 10.1 1.5 20 1.5S38 9.3 38 19.5c0 9.9-9.6 19.1-15.4 27.6C22 48 21.2 49 20 49Z" fill="${pin}" stroke="#F7F4F1" stroke-width="2.5"/>
  <g transform="translate(10.5 10) scale(0.79)" fill="none" stroke="${icon}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</g>
</svg>`;
}
