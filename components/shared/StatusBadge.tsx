import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StatusBadge({ children = "Coming Soon", className, tone = "gold" }: {
  children?: React.ReactNode; className?: string; tone?: "gold" | "dark";
}) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em]",
      tone === "gold" ? "bg-gold text-woodland" : "bg-woodland/85 text-gold-soft backdrop-blur",
      className,
    )}>
      <Clock className="h-3 w-3" strokeWidth={2} aria-hidden />
      {children}
    </span>
  );
}
