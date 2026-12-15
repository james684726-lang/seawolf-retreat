import Image from "next/image";
import { User } from "lucide-react";
import { founder } from "@/data/content";
import { images } from "@/data/images";
import { cn } from "@/lib/utils";
import { OakSprig, OrganicBlob } from "@/components/shared/Botanical";
import PhotoLabel from "@/components/shared/PhotoLabel";

/**
 * Arched founder portrait. The client-supplied cut-out portrait sits on a deep-forest
 * gradient with a soft gold glow; optionally pairs with the founder-and-dog photograph.
 */
export default function FounderPortrait({ className, withDog = true }: { className?: string; withDog?: boolean }) {
  return (
    <figure className={cn("relative isolate mx-auto w-full max-w-md", className)}>
      <OrganicBlob className="absolute -left-10 -top-8 -z-10 w-[115%] text-cream" />
      <div className="relative mask-arch aspect-[4/5] overflow-hidden bg-gradient-to-b from-moss via-forest to-woodland">
        <div className="absolute left-1/2 top-[18%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-gold/25 blur-3xl" aria-hidden />
        <OakSprig className="absolute -right-12 top-16 w-[85%] rotate-[-14deg] opacity-25" />
        {founder.portrait ? (
          <Image
            src={founder.portrait}
            alt={images.founderPortrait.alt}
            fill
            sizes="(min-width:1024px) 28rem, 90vw"
            className="object-contain object-bottom pt-10"
            priority={false}
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-5 text-gold-soft" role="img" aria-label="Founder portrait placeholder">
            <span className="relative flex h-24 w-24 items-center justify-center rounded-full border border-gold/40"><User className="h-10 w-10" strokeWidth={1} aria-hidden /></span>
          </div>
        )}
      </div>

      {withDog && founder.withDog && (
        <div className="absolute -bottom-10 -right-4 w-[52%] rotate-[3deg] bg-ivory p-2.5 pb-9 shadow-[0_30px_60px_-25px_rgba(16,42,32,0.6)] transition-transform duration-700 ease-retreat hover:rotate-0 md:-right-12">
          <div className="relative aspect-[500/342] overflow-hidden">
            <Image src={founder.withDog} alt={images.founderWithDog.alt} fill sizes="(min-width:1024px) 15rem, 50vw" className="object-cover" />
          </div>
          <p className="absolute inset-x-0 bottom-2 text-center font-serif text-sm italic text-earth">At home with his dog</p>
        </div>
      )}

      <figcaption className={cn("relative text-left", withDog ? "mt-16 pr-[45%] md:pr-[40%]" : "mt-6 text-center")}>
        <span className="block font-serif text-2xl text-forest">{founder.name ?? "Our Founder"}</span>
        <span className="eyebrow mt-1 block text-earth">{founder.role}</span>
        <PhotoLabel kind="founder" className="mt-3 !bg-forest/80" />
      </figcaption>
    </figure>
  );
}
