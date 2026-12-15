import Image from "next/image";
import { User } from "lucide-react";
import { founder } from "@/data/content";
import { cn } from "@/lib/utils";
import { OrganicBlob } from "@/components/shared/Botanical";

/** Arched founder portrait. Shows a tasteful placeholder until an authentic portrait is supplied. */
export default function FounderPortrait({ className }: { className?: string }) {
  return (
    <figure className={cn("relative mx-auto w-full max-w-md", className)}>
      <OrganicBlob className="absolute -left-10 -top-8 -z-0 w-[115%] text-cream" />
      <div className="relative mask-arch aspect-[4/5] overflow-hidden bg-forest">
        {founder.portrait ? (
          <Image src={founder.portrait} alt={`Portrait of ${founder.name ?? "the founder"} of Sea Wolf Retreat`} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 text-gold-soft" role="img" aria-label="Founder portrait placeholder">
            <svg className="absolute inset-0 h-full w-full opacity-10" aria-hidden><defs><pattern id="fp" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 14h28" stroke="currentColor" /></pattern></defs><rect width="100%" height="100%" fill="url(#fp)" /></svg>
            <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/40"><User className="h-10 w-10" strokeWidth={1} aria-hidden /></span>
            <span className="relative text-[0.65rem] font-semibold uppercase tracking-[0.24em] text-cream/60">Founder portrait to come</span>
          </div>
        )}
      </div>
      <figcaption className="relative mt-6 text-center">
        <span className="block font-serif text-2xl text-forest">{founder.name ?? "Founder name to be confirmed"}</span>
        <span className="eyebrow mt-1 block text-earth">{founder.role}</span>
      </figcaption>
    </figure>
  );
}
