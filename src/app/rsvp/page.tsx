// 28Nov2026 - Used Claude Code to embed the RSVPify form on a hidden /rsvp page
// 28Nov2026 - Used Claude Code to move the embed into the root layout (RsvpEmbed) so it preloads

/**
 * The RSVPify form itself is rendered by <RsvpEmbed /> in the root layout, which
 * keeps it loaded across pages and shows it here. This page only fills the
 * viewport with the matching green behind it.
 */
export default function Rsvp() {
  return <section className="h-[100dvh] bg-[#1f3a2e]" />;
}
