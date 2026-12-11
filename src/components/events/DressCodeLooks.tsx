// 11Dec2026 - Used Composer via Cursor to replace overlapping collage with clean Summer formal cutout rows
// 11Dec2026 - Used Composer via Cursor to drop white outline filter that made cutouts look glossy
"use client";

/**
 * Neat horizontal cutout rows for the ceremony dress-code card back.
 * Upright figures, no overlap — lookbook strip, not a mood board.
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
      className={`flex flex-wrap items-end justify-center gap-x-1 gap-y-2 sm:gap-x-1.5 ${className}`}
      aria-hidden="true"
    >
      {looks.map((src) => (
        <div key={src} className="flex h-[88px] w-[42px] shrink-0 items-end justify-center sm:h-[100px] sm:w-[48px]">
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
