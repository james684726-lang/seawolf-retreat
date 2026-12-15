import Image from "next/image";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

/** The official Darcy crest. Never substitute alternate marks. */
export default function Crest({ size = 64, className, priority, small }: { size?: number; className?: string; priority?: boolean; small?: boolean }) {
  return (
    <Image
      src={small ? site.logo.small : site.logo.src}
      alt={site.logo.alt}
      width={size}
      height={size}
      priority={priority}
      className={cn("h-auto select-none", className)}
      style={{ width: size }}
    />
  );
}
