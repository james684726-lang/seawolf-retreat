import { MapPin } from "lucide-react";
import { site } from "@/data/site";

/**
 * Stylised area map (no street address is published). Shows Hastings relative to
 * St. Augustine and Palm Coast — approximate, not to scale.
 */
export default function LocationMap() {
  return (
    <figure className="overflow-hidden border border-forest/10 bg-ivory">
      <svg viewBox="0 0 400 260" className="block h-auto w-full" role="img" aria-label="Illustrative map showing Hastings, Florida, west of St. Augustine and north-west of Palm Coast">
        <rect width="400" height="260" fill="rgb(var(--c-cream))" />
        {/* Atlantic coast */}
        <path d="M318 0 C 326 60, 334 110, 342 160 S 356 240, 362 260 L400 260 L400 0Z" fill="rgb(var(--c-sage) / 0.25)" />
        <text x="372" y="120" fontSize="9" fill="rgb(var(--c-moss))" letterSpacing="3" transform="rotate(80 372 120)" style={{ fontFamily: "var(--font-sans)" }}>ATLANTIC OCEAN</text>
        {/* St. Johns River */}
        <path d="M40 0 C 60 60, 30 120, 70 170 S 120 230, 100 260" fill="none" stroke="rgb(var(--c-sage) / 0.6)" strokeWidth="6" strokeLinecap="round" />
        {/* roads */}
        <path d="M150 140 L 300 78" stroke="rgb(var(--c-earth) / 0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M150 140 L 296 214" stroke="rgb(var(--c-earth) / 0.35)" strokeWidth="1.5" strokeDasharray="4 4" />
        {/* towns */}
        <g fill="rgb(var(--c-forest))" style={{ fontFamily: "var(--font-sans)" }}>
          <circle cx="300" cy="78" r="4" /><text x="252" y="66" fontSize="11">St. Augustine</text>
          <circle cx="296" cy="214" r="4" /><text x="250" y="236" fontSize="11">Palm Coast</text>
        </g>
        <circle cx="150" cy="140" r="26" fill="rgb(var(--c-gold) / 0.18)" />
        <circle cx="150" cy="140" r="7" fill="rgb(var(--c-gold))" stroke="rgb(var(--c-woodland))" strokeWidth="2" />
        <text x="122" y="178" fontSize="14" fill="rgb(var(--c-woodland))" style={{ fontFamily: "var(--font-serif)", fontWeight: 600 }}>Hastings</text>
      </svg>
      <figcaption className="flex items-center gap-2 px-5 py-4 text-xs text-ink/55">
        <MapPin className="h-3.5 w-3.5 text-gold" strokeWidth={1.8} aria-hidden />
        {site.location.locality}, {site.location.regionName} {site.location.postalCode} · Illustrative map, not to scale. Call us for directions.
      </figcaption>
    </figure>
  );
}
