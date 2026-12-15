import { Info } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export default function AmenityNote({ className, tone = "light", text = site.amenityNote }: {
  className?: string; tone?: "light" | "dark"; text?: string;
}) {
  return (
    <p className={cn(
      "flex items-start gap-3 border-l-2 border-gold pl-4 text-sm leading-relaxed",
      tone === "dark" ? "text-cream/70" : "text-ink/65",
      className,
    )}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />
      <span>{text}</span>
    </p>
  );
}
