// 01Dec2026 - Used Claude Code to stop route changes sliding up from mid-page (data-scroll-behavior)
// 28Nov2026 - Used Claude Code to preconnect to RSVPify, mount the persistent RSVP embed, and remove the site footer
// 22Oct2026 - Used Composer via Cursor to wire Quasar Velour CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire Xyric Nocturne CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire Allura CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire Italianno CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire parameterized heroTitleFont on root layout
// 22Oct2026 - Used Composer via Cursor to wire Playfair Display CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire Montserrat CSS variable on root layout
// 22Oct2026 - Used Composer via Cursor to wire Forum CSS variable on root layout
// 16Dec2026 - Used Composer via Cursor to wire Bodoni Moda for hero invite caps
import type { Metadata, Viewport } from "next";
import "./globals.css";
import {
  spectral,
  inter,
  greatVibes,
  forum,
  bodoniModa,
  pinyonScript,
  parisienne,
  italianno,
  allura,
  playfairDisplay,
} from "@/lib/fonts";
import { I18nProvider } from "@/lib/i18n/context";
import { Navigation } from "@/components/Navigation";
import { RsvpEmbed } from "@/components/RsvpEmbed";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const OG_IMAGE = "https://rickyandrosa.com/og-home.png?v=2";

export const metadata: Metadata = {
  metadataBase: new URL("https://rickyandrosa.com"),
  title: "R&R Wedding",
  description: "",
  openGraph: {
    title: "R&R Wedding",
    description: "",
    type: "website",
    url: "https://rickyandrosa.com",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Rosa & Riccardo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "R&R Wedding",
    description: "",
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: "/favicon-32x32.png?v=5", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=5", sizes: "16x16", type: "image/png" },
      { url: "/icon.png?v=5", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png?v=5",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <meta name="robots" content="noindex, nofollow" />
        <meta name="theme-color" content="#1A1614" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        {/* Warm up RSVPify (form embed on /rsvp) */}
        <link rel="preconnect" href="https://rickyandrosa.rsvpify.com" />
        <link rel="preconnect" href="https://cdn.rsvpify.com" />
        <link rel="preconnect" href="https://assets.rsvpify.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${spectral.variable} ${inter.variable} ${greatVibes.variable} ${forum.variable} ${bodoniModa.variable} ${pinyonScript.variable} ${parisienne.variable} ${italianno.variable} ${allura.variable} ${playfairDisplay.variable} antialiased`}
      >
        <script
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener("beforeinstallprompt",function(e){e.preventDefault()});if("serviceWorker"in navigator){navigator.serviceWorker.register("/sw.js")}`,
          }}
        />
        <I18nProvider>
          <Navigation />
          <main className="bg-ivory">{children}</main>
          <RsvpEmbed />
        </I18nProvider>
      </body>
    </html>
  );
}
