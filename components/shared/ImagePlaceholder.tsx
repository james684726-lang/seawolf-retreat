import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import Icon, { type IconKey } from "./Icon";
import { OakSprig } from "./Botanical";

/**
 * Elegant stand-in for imagery the client has not supplied yet.
 * Deliberately reads as "image to come" — never as a fake photograph.
 */
export default function ImagePlaceholder({ label, icon, className, tone = "forest" }: {
  label?: string; icon?: IconKey; className?: string; tone?: "forest" | "cream";
}) {
  const dark = tone === "forest";
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center gap-4 overflow-hidden",
        dark ? "bg-forest text-gold-soft" : "bg-cream text-forest",
        className,
      )}
      role="img"
      aria-label={label ? `Image placeholder: ${label}` : "Image placeholder"}
    >
      <svg className="absolute inset-0 h-full w-full opacity-[0.14]" aria-hidden="true">
        <defs>
          <pattern id={`ph-${tone}`} width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <path d="M0 17 h34" stroke="currentColor" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#ph-${tone})`} />
      </svg>
      <OakSprig className={cn("absolute -right-10 bottom-6 w-[70%] max-w-md rotate-[-12deg]", dark ? "opacity-20" : "opacity-40")} />
      <div className={cn("relative flex h-16 w-16 items-center justify-center rounded-full border", dark ? "border-gold/40" : "border-forest/25")}>
        {icon ? <Icon name={icon} className="h-7 w-7" /> : <ImageIcon className="h-7 w-7" strokeWidth={1.3} aria-hidden />}
      </div>
      {label && (
        <p className={cn("relative px-6 text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em]", dark ? "text-cream/60" : "text-forest/60")}>
          Image to come · {label}
        </p>
      )}
    </div>
  );
}
