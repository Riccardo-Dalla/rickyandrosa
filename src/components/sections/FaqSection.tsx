// 30Nov2026 - Used Claude Code to add the FAQ page with expandable questions
// 30Nov2026 - Used Claude Code to turn the FAQ page into a section of the single-page home
"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { HomeSection, SectionHeader } from "@/components/sections/SectionHeader";
import type { FaqItem } from "@/lib/i18n/en";


function Question({ item, open, onToggle }: { item: FaqItem; open: boolean; onToggle: () => void }) {
  const id = useId();
  return (
    <li className="border-b border-rr-gold/25">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
        >
          <span
            className={`font-serif text-lg leading-snug transition-colors sm:text-xl ${
              open ? "text-rr-gold" : "text-rr-cream group-hover:text-rr-gold"
            }`}
          >
            {item.q}
          </span>
          {/* Plus that turns into a minus */}
          <span
            aria-hidden="true"
            className="relative h-4 w-4 shrink-0 text-rr-gold"
          >
            <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
            <span
              className={`absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                open ? "scale-y-0" : ""
              }`}
            />
          </span>
        </button>
      </h2>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="max-w-2xl space-y-3 pb-6 pr-10 font-serif text-[16px] leading-relaxed text-rr-cream/80">
              {item.a.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {item.link && (
                <Link
                  href={item.link.href}
                  className="inline-flex items-center gap-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-rr-gold underline decoration-rr-gold/40 underline-offset-4 transition-colors hover:decoration-rr-gold"
                >
                  {item.link.label} →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function FaqSection() {
  const { t } = useI18n();
  const f = t.faq;
  const [open, setOpen] = useState<Record<number, boolean>>({});

  return (
    <HomeSection id="faq" waveFrom="cream" flipWave>
        <SectionHeader eyebrow={f.eyebrow} title={f.title} className="text-center" />

        <motion.ul
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl border-t border-rr-gold/25"
        >
          {f.items.map((item, i) => (
            <Question key={item.q} item={item} open={!!open[i]} onToggle={() => setOpen((o) => ({ ...o, [i]: !o[i] }))} />
          ))}
        </motion.ul>
    </HomeSection>
  );
}
