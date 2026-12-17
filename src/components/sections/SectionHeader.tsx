// 30Nov2026 - Used Claude Code to add a shared header for the single-page home sections
// 30Nov2026 - Used Claude Code to alternate section backgrounds between the brand green and cream
// 16Dec2026 - Used Composer via Cursor to allow per-section content padding overrides
// 17Dec2026 - Used Composer via Cursor to style title & with hero Playfair italic amp
// 17Dec2026 - Used Composer via Cursor to space title & like hero flex gap
"use client";

import { Fragment } from "react";
import { motion } from "framer-motion";
import { pinyonScript } from "@/lib/fonts";

/** Section background: the brand green, or the warm off-white from the design guide (green ink on it). */
export type SectionTone = "green" | "cream";

/**
 * Render title with `&` in the same Playfair italic amp as the hero (`.hero-amp`).
 * Flex + gap matches `.hero-title-row` so the amp breathes (trim alone left it cramped).
 */
function TitleWithAmp({ title }: { title: string }) {
  const parts = title.split("&");
  if (parts.length === 1) return <>{title}</>;
  return (
    <span className="inline-flex flex-wrap items-baseline justify-center gap-[0.12em]">
      {parts.map((part, i) => (
        <Fragment key={i}>
          {i > 0 && <span className="hero-amp">&amp;</span>}
          <span>{part.trim()}</span>
        </Fragment>
      ))}
    </span>
  );
}

/** Small spaced label above a gold script title, faded in as the section scrolls into view. */
export function SectionHeader({
  eyebrow,
  title,
  className = "",
  tone = "green",
}: {
  eyebrow?: string;
  title: string;
  className?: string;
  tone?: SectionTone;
}) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`mb-8 lg:mb-10 ${className}`}
    >
      {eyebrow && (
        <p className={`font-sans text-[10px] font-medium uppercase tracking-[0.35em] ${tone === "cream" ? "text-rr-green/70" : "text-rr-blush"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`${pinyonScript.className} text-[3.5rem] leading-[1.05] sm:text-[4.5rem] ${tone === "cream" ? "text-rr-green" : "text-rr-gold"}`}
      >
        <TitleWithAmp title={title} />
      </h2>
    </motion.header>
  );
}

const TONE_HEX: Record<SectionTone, string> = { green: "#1F3A2E", cream: "#F7F4F1" };

/**
 * Curved edge between two sections with a thin gold line along it (like the invitation's photo edge).
 * The previous section's colour fills above the curve; this section's colour shows below.
 */
function WaveEdge({ from, flip }: { from: SectionTone; flip?: boolean }) {
  const curve = "M1440,8 C1180,150 820,-30 420,72 C250,112 110,104 0,92";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-14 w-full sm:h-20 lg:h-32 ${flip ? "-scale-x-100" : ""}`}
    >
      <path d={`M0,0 H1440 V8 ${curve.slice(curve.indexOf("C"))} Z`} fill={TONE_HEX[from]} />
      <path d={curve} fill="none" stroke="#C5A47E" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** Page-width wrapper shared by every home section; the id is the scroll target. */
export function HomeSection({
  id,
  children,
  className = "",
  contentClassName = "",
  tone = "green",
  waveFrom,
  flipWave,
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  /** Extra classes on the padded content wrapper (e.g. tighter pb/pt). Prefer `!` overrides. */
  contentClassName?: string;
  tone?: SectionTone;
  /** Colour of the section above, to draw the curved gold-lined edge between them. */
  waveFrom?: SectionTone;
  flipWave?: boolean;
}) {
  return (
    <section id={id} className={`scroll-mt-16 ${tone === "cream" ? "bg-rr-cream" : "bg-rr-green"} ${className}`}>
      {waveFrom && <WaveEdge from={waveFrom} flip={flipWave} />}
      <div
        className={`mx-auto max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24 ${waveFrom ? "pt-8 lg:pt-12" : "pt-16 lg:pt-24"} ${contentClassName}`}
      >
        {children}
      </div>
    </section>
  );
}
