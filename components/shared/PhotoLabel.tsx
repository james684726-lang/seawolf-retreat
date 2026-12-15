import { cn } from "@/lib/utils";

/** Small caption chip that discloses what an image is (real photo vs concept). */
const labels = { photo: "On the property", concept: "Concept illustration", illustration: "Illustration", founder: "Our founder", illustrative: "Illustrative image — not the retreat" } as const;

export default function PhotoLabel({ kind, className }: { kind: keyof typeof labels; className?: string }) {
  return (
    <span className={cn(
      "inline-flex items-center rounded-full bg-woodland/70 px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-cream/90 backdrop-blur",
      className,
    )}>
      {labels[kind]}
    </span>
  );
}
