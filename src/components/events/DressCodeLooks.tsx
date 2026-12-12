// 11Dec2026 - Used Composer via Cursor to replace overlapping collage with clean Summer formal cutout rows
// 11Dec2026 - Used Composer via Cursor to drop white outline filter that made cutouts look glossy
// 11Dec2026 - Used Composer via Cursor to keep each look group on one horizontal row
"use client";

/**
 * Neat horizontal cutout rows for the ceremony dress-code card back.
 * Upright figures, no overlap — lookbook strip, not a mood board.
 * One nowrap row per group: images shrink to fit; scroll sideways only if still too tight.
 */
const CUTOUT_FILTER =
  "drop-shadow(0 5px 10px rgba(0,0,0,0.16)) drop-shadow(0 1px 2px rgba(0,0,0,0.1))";

export function DressCodeLooks({
  looks,
  className = "",
}: {
  looks: readonly string[];
  className?: string;
}) {
  return (
    <div
      className={`flex flex-nowrap items-end justify-center gap-x-0.5 overflow-x-auto overscroll-x-contain [scrollbar-width:thin] sm:gap-x-1 ${className}`}
      aria-hidden="true"
    >
      {looks.map((src) => (
        <div
          key={src}
          className="flex h-[72px] min-w-[22px] max-w-[44px] flex-1 basis-0 items-end justify-center sm:h-[88px] sm:min-w-[26px] sm:max-w-[48px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- transparent cutouts need object-contain, not next/image crop */}
          <img
            src={src}
            alt=""
            loading="lazy"
            decoding="async"
            className="max-h-full max-w-full object-contain object-bottom"
            style={{ filter: CUTOUT_FILTER }}
          />
        </div>
      ))}
    </div>
  );
}
