import { FileText } from "lucide-react";
import type { CopyBlock } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * Renders approved copy, or — while the client's approved text is not yet in /data/content.ts —
 * an unmistakable placeholder. Nothing is invented in the meantime.
 */
export default function PendingCopy({ block, className, tone = "light", dropCap = false }: {
  block: CopyBlock; className?: string; tone?: "light" | "dark"; dropCap?: boolean;
}) {
  const dark = tone === "dark";
  if (!block.pending && block.paragraphs.length) {
    return (
      <div className={cn("space-y-6 text-lg leading-relaxed", dark ? "text-cream/80" : "text-ink/80", className)}>
        {block.paragraphs.map((p, i) => (
          <p key={i} className={cn(i === 0 && dropCap && "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-gold")}>
            {p}
          </p>
        ))}
      </div>
    );
  }
  return (
    <div className={cn(
      "rounded-sm border border-dashed p-7",
      dark ? "border-gold/40 bg-white/[0.03] text-cream/70" : "border-forest/25 bg-cream/60 text-ink/60",
      className,
    )}>
      <div className="flex items-start gap-4">
        <FileText className="mt-1 h-5 w-5 shrink-0 text-gold" strokeWidth={1.5} aria-hidden />
        <div>
          <p className="eyebrow text-gold">Approved copy pending</p>
          <p className="mt-2 text-sm leading-relaxed">
            This section will feature the client-approved text for <strong className="font-semibold">“{block.source}”</strong>.
          </p>
          <div className="mt-5 space-y-2.5" aria-hidden>
            {[100, 94, 97, 62].map((w, i) => (
              <span key={i} className={cn("block h-2 rounded-full", dark ? "bg-white/10" : "bg-forest/10")} style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
