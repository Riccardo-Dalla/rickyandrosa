// 28Nov2026 - Used Claude Code to add hidden /rsvp page metadata
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RSVP — R&R Wedding",
  robots: { index: false, follow: false },
};

export default function RsvpLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
