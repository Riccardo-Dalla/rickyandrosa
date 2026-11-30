// 29Nov2026 - Used Claude Code to add a per-event Add to calendar menu (Google + .ics)
"use client";

import { useEffect, useRef, useState } from "react";
import { googleCalendarUrl, icsFile, type WeddingEvent } from "@/lib/events";

export function AddToCalendar({
  event,
  title,
  label,
  googleLabel,
  icsLabel,
  className,
}: {
  event: WeddingEvent;
  title: string;
  label: string;
  googleLabel: string;
  icsLabel: string;
  className: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const downloadIcs = () => {
    const blob = new Blob([icsFile(event, title)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `rosa-riccardo-${event.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    setOpen(false);
  };

  const item =
    "block w-full px-4 py-2.5 text-left font-sans text-xs font-medium text-rr-green transition-colors hover:bg-rr-gold/15";

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((o) => !o)} className={className}>
        {label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-3 w-3" aria-hidden="true">
          <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div role="menu" className="absolute bottom-full left-0 z-20 mb-2 w-48 overflow-hidden rounded-xl bg-rr-cream shadow-xl">
          <a
            role="menuitem"
            href={googleCalendarUrl(event, title)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={item}
          >
            {googleLabel}
          </a>
          <button role="menuitem" type="button" onClick={downloadIcs} className={item}>
            {icsLabel}
          </button>
        </div>
      )}
    </div>
  );
}
