// 30Nov2026 - Used Claude Code to land back on the section a guest left from (instantly, not with a long smooth scroll)
"use client";

import { useLayoutEffect } from "react";
import { takeReturnSection } from "@/lib/returnHome";

export function ReturnToSection() {
  useLayoutEffect(() => {
    const id = takeReturnSection();
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
  }, []);
  return null;
}
