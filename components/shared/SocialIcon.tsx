import type { SocialId } from "@/data/site";

/** Minimal brand glyphs (Lucide no longer ships brand logos). Stroke style matches Lucide. */
export default function SocialIcon({ id, className = "h-4 w-4" }: { id: SocialId; className?: string }) {
  const common = { className, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, viewBox: "0 0 24 24", "aria-hidden": true };
  if (id === "instagram")
    return (<svg {...common}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>);
  if (id === "facebook")
    return (<svg {...common}><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15Z" /></svg>);
  return (<svg {...common}><rect x="2.5" y="5" width="19" height="14" rx="4" /><path d="m10 9 5 3-5 3Z" fill="currentColor" /></svg>);
}
