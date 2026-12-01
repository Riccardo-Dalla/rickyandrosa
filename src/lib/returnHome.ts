// 30Nov2026 - Used Claude Code to return from inner pages straight to a home section (no scroll animation)
const KEY = "rr-return-section";

/** Remember which home section to land on; the home page jumps there on load. */
export function rememberReturnSection(sectionId: string | null) {
  try {
    if (sectionId) sessionStorage.setItem(KEY, sectionId);
    else sessionStorage.removeItem(KEY);
  } catch {
    /* private mode: fall back to the top of the page */
  }
}

/** Read and clear the remembered section. */
export function takeReturnSection(): string | null {
  try {
    const id = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return id;
  } catch {
    return null;
  }
}
