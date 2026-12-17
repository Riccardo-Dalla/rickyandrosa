// 17Dec2026 - Used Composer via Cursor to embed published Notion Sardinia guide on /sardinia
// 17Dec2026 - Used Composer via Cursor to set /sardinia page background white
// 17Dec2026 - Used Composer via Cursor to fill viewport white behind Notion iframe (override ivory)
// 17Dec2026 - Used Composer via Cursor to crop Notion embed top bar (Get Notion free chrome)
// 17Dec2026 - Used Composer via Cursor to deepen Notion top-bar crop on /sardinia
// 17Dec2026 - Used Composer via Cursor to rename Notion embed route /sardinia → /sardegna
// 17Dec2026 - Used Composer via Cursor to tuck Notion embed under green nav (kill white gap)
// 17Dec2026 - Used Composer via Cursor to restore dark Notion embed + ease top crop on /sardegna
import type { Metadata } from "next";

/** Published Notion Site embed — always shows the current published doc on load/refresh. */
const NOTION_EMBED_SRC =
  "https://dusty-fridge-3ee.notion.site/ebd//3fc40aeef3db80a9842ff84ae30fa08b";

/** Notion embed chrome only — keep low so cover image isn’t eaten. */
const NOTION_TOPBAR_PX = 45;

export const metadata: Metadata = {
  title: "Sardegna",
  description: "Post-wedding Sardinia adventure details",
  robots: { index: false, follow: false },
};

export default function SardegnaPage() {
  // Match measured sticky nav (~65px); 4.5rem left a white/dark gap under green.
  const navPad = "max(4.05rem, calc(3.05rem + env(safe-area-inset-top, 0px)))";

  return (
    <main className="min-h-dvh bg-[#191919]" style={{ paddingTop: navPad }}>
      <div
        className="overflow-hidden bg-[#191919]"
        style={{ height: `calc(100dvh - ${navPad})` }}
      >
        <iframe
          title="Sardegna post-wedding adventure"
          src={NOTION_EMBED_SRC}
          className="block w-full border-0 bg-[#191919] [color-scheme:only_dark]"
          style={{
            width: "100%",
            height: `calc(100% + ${NOTION_TOPBAR_PX}px)`,
            marginTop: `-${NOTION_TOPBAR_PX}px`,
            colorScheme: "only dark",
          }}
          allowFullScreen
        />
      </div>
    </main>
  );
}
