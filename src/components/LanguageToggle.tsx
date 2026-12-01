// 30Nov2026 - Used Claude Code to stop the knob flying across the screen on page changes
"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useI18n();
  const isIT = locale === "it";

  return (
    <button
      onClick={() => setLocale(isIT ? "en" : "it")}
      className={`relative inline-flex h-7 w-[52px] items-center rounded-full bg-current/10 p-0.5 transition-colors duration-300 hover:bg-current/15 ${className}`}
      role="switch"
      aria-checked={isIT}
      aria-label={isIT ? "Switch to English" : "Passa all'Italiano"}
    >
      {/* Slides only when the language changes (a layout animation also fired on page changes) */}
      <motion.div
        initial={false}
        animate={{ x: isIT ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
        className="absolute left-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gold shadow-sm"
      />
      <span
        className={`relative z-10 w-6 text-center font-sans text-[9px] font-light tracking-wider transition-colors duration-200 ${
          !isIT ? "text-white" : "text-current/40"
        }`}
      >
        EN
      </span>
      <span
        className={`relative z-10 w-6 text-center font-sans text-[9px] font-light tracking-wider transition-colors duration-200 ${
          isIT ? "text-white" : "text-current/40"
        }`}
      >
        IT
      </span>
    </button>
  );
}
