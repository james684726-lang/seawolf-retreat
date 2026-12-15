import { cn } from "@/lib/utils";

/** Hand-drawn style live-oak sprig — decorative only. */
export function OakSprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 80" fill="none" aria-hidden="true" className={cn("text-gold", className)}>
      <path d="M4 58 C 50 52, 95 40, 140 30 S 200 16, 216 12" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {[
        [30, 54, -28], [52, 49, 24], [74, 44, -30], [96, 38, 22], [118, 34, -26], [140, 29, 20], [162, 24, -24], [184, 19, 18],
      ].map(([x, y, r], i) => (
        <path
          key={i}
          d="M0 0 C 6 -6, 16 -7, 22 -2 C 16 3, 6 4, 0 0 Z"
          transform={`translate(${x} ${y}) rotate(${r}) ${i % 2 ? "scale(1 -1)" : ""}`}
          stroke="currentColor" strokeWidth="0.9" strokeLinejoin="round"
        />
      ))}
      <circle cx="206" cy="14" r="2.2" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}

/** Section divider: a gentle horizon line with hanging Spanish-moss strands. */
export function MossDivider({ className, tone = "gold" }: { className?: string; tone?: "gold" | "sage" | "light" }) {
  const color = { gold: "text-gold/70", sage: "text-sage/70", light: "text-cream/40" }[tone];
  return (
    <div className={cn("flex items-center justify-center gap-6", color, className)} aria-hidden="true">
      <span className="h-px flex-1 max-w-[12rem] bg-current" />
      <svg viewBox="0 0 64 28" className="h-7 w-16" fill="none">
        <path d="M2 6 Q 32 -2 62 6" stroke="currentColor" strokeWidth="1" />
        {[10, 18, 26, 34, 42, 50].map((x, i) => (
          <path key={x} d={`M${x} ${4 + (i % 3)} q ${i % 2 ? 2 : -2} ${8 + (i % 3) * 3} 0 ${14 + (i % 3) * 4}`} stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
        ))}
      </svg>
      <span className="h-px flex-1 max-w-[12rem] bg-current" />
    </div>
  );
}

/** Large ghosted numeral for numbered editorial sections. */
export function GhostNumber({ n, className }: { n: string; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("pointer-events-none select-none font-serif leading-none text-transparent [-webkit-text-stroke:1px_rgb(var(--c-gold)/0.45)]", className)}>
      {n}
    </span>
  );
}

/** Organic blob used behind images. */
export function OrganicBlob({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M318 76c40 38 62 98 46 152s-70 104-128 118-120-8-156-52S24 186 44 132 118 44 176 32s102 6 142 44Z" />
    </svg>
  );
}
