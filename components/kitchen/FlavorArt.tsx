import type { Flavor } from "@/data/kitchen";
import { cn } from "@/lib/utils";

/**
 * Abstract illustrated flavor medallion — used until the client's individual flavor
 * photographs are added. Deliberately illustrative so it can't be mistaken for product photography.
 */
export default function FlavorArt({ flavor, className }: { flavor: Flavor; className?: string }) {
  const { from, to, accent } = flavor.palette;
  const id = `fa-${flavor.id}`;
  return (
    <svg viewBox="0 0 240 240" className={cn("h-full w-full", className)} role="img" aria-label={`Illustration evoking ${flavor.name}`}>
      <defs>
        <radialGradient id={`${id}-g`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.9" />
          <stop offset="35%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </radialGradient>
      </defs>
      <circle cx="120" cy="120" r="112" fill="none" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="2 6" />
      <circle cx="120" cy="120" r="92" fill={`url(#${id}-g)`} />
      <path d="M50 128 C 80 98, 110 150, 140 118 S 186 102, 196 124" fill="none" stroke="#FFFDF7" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" />
      <path d="M60 150 C 92 130, 118 170, 150 146 S 180 140, 186 150" fill="none" stroke={to} strokeOpacity="0.6" strokeWidth="3" strokeLinecap="round" />
      {/* sprig of leaves */}
      <g transform="translate(150 56) rotate(28)">
        <path d="M0 0 v44" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        {[8, 20, 32].map((y, i) => (
          <g key={y}>
            <path d={`M0 ${y} c -10 -6 -18 -2 -20 6 c 8 2 16 0 20 -6Z`} fill={accent} opacity={0.85 - i * 0.1} />
            <path d={`M0 ${y + 4} c 10 -6 18 -2 20 6 c -8 2 -16 0 -20 -6Z`} fill={accent} opacity={0.75 - i * 0.1} />
          </g>
        ))}
      </g>
      {[[78, 80, 5], [96, 66, 3], [170, 168, 4], [70, 170, 3]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? to : accent} opacity="0.7" />
      ))}
    </svg>
  );
}
