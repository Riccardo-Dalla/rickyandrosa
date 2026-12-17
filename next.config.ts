// 30Nov2026 - Used Claude Code to redirect the old section pages to the single-page home
// 28Nov2026 - Used Claude Code to unhide Events, Bologna Guide, Our Story, and Singles
// 17Dec2026 - Used Composer via Cursor to redirect /sardinia → /sardegna
import type { NextConfig } from "next";

const showAllPages = process.env.NEXT_PUBLIC_SHOW_ALL_PAGES === "true";

const hiddenPageRedirects = [
  { source: "/reverse-registry", destination: "/", permanent: false },
  { source: "/reverse-registry/:path*", destination: "/", permanent: false },
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.rickyandrosa.com",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async redirects() {
    // The old standalone pages are now sections of the single-page home (calendar entries link to /events).
    const sectionRedirects = [
      { source: "/events", destination: "/#events", permanent: false },
      { source: "/hotels", destination: "/#hotels", permanent: false },
      { source: "/bologna-guide", destination: "/#bologna-guide", permanent: false },
      { source: "/faq", destination: "/#faq", permanent: false },
      { source: "/sardinia", destination: "/sardegna", permanent: true },
    ];
    if (showAllPages) return sectionRedirects;
    return [...sectionRedirects, ...hiddenPageRedirects];
  },
};

export default nextConfig;
