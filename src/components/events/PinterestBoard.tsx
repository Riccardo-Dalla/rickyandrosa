// 29Nov2026 - Used Claude Code to embed a Pinterest board with Pinterest's official widget
"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    PinUtils?: { build: (el?: HTMLElement) => void };
  }
}

let pinitPromise: Promise<void> | null = null;

function loadPinit(): Promise<void> {
  if (window.PinUtils) return Promise.resolve();
  if (pinitPromise) return pinitPromise;
  pinitPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://assets.pinterest.com/js/pinit.js";
    script.async = true;
    script.dataset.pinBuild = "rrPinBuild";
    script.onload = () => resolve();
    script.onerror = () => {
      pinitPromise = null;
      reject(new Error("pinit.js failed"));
    };
    document.body.appendChild(script);
  });
  return pinitPromise;
}

/** Official Pinterest board widget. Only loads Pinterest's script once the board is shown. */
export function PinterestBoard({ url, width }: { url: string; width: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.innerHTML = "";
    const a = document.createElement("a");
    a.href = url;
    a.dataset.pinDo = "embedBoard";
    a.dataset.pinBoardWidth = String(width);
    a.dataset.pinScaleHeight = "260";
    a.dataset.pinScaleWidth = "90";
    el.appendChild(a);
    loadPinit()
      .then(() => window.PinUtils?.build(el))
      .catch(() => {
        /* the plain link stays as a fallback */
      });
  }, [url, width]);

  return <div ref={ref} className="flex justify-center" />;
}
