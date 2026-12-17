// 17Dec2026 - Used Composer via Cursor to force white html/body shell behind Notion embed
// 17Dec2026 - Used Composer via Cursor to force light color-scheme so Notion iframe isn’t dark
// 17Dec2026 - Used Composer via Cursor to rename Notion embed route /sardinia → /sardegna
// 17Dec2026 - Used Composer via Cursor to restore dark Notion embed shell on /sardegna
"use client";

import { useEffect } from "react";

/**
 * Notion’s published embed follows prefers-color-scheme.
 * Keep this route dark so the iframe matches Notion dark (#191919).
 */
export default function SardegnaLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prev = {
      htmlBg: html.style.backgroundColor,
      bodyBg: body.style.backgroundColor,
      htmlScheme: html.style.colorScheme,
      bodyScheme: body.style.colorScheme,
    };
    html.style.backgroundColor = "#191919";
    body.style.backgroundColor = "#191919";
    html.style.colorScheme = "only dark";
    body.style.colorScheme = "only dark";
    return () => {
      html.style.backgroundColor = prev.htmlBg;
      body.style.backgroundColor = prev.bodyBg;
      html.style.colorScheme = prev.htmlScheme;
      body.style.colorScheme = prev.bodyScheme;
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[#191919] text-rr-cream [color-scheme:only_dark]" data-sardegna-page>
      {children}
    </div>
  );
}
