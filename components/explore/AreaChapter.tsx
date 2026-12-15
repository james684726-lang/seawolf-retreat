import Image from "next/image";
import type { RetreatArea } from "@/data/retreat";
import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import StatusBadge from "@/components/shared/StatusBadge";
import PhotoLabel from "@/components/shared/PhotoLabel";
import Icon from "@/components/shared/Icon";
import { GhostNumber } from "@/components/shared/Botanical";

export default function AreaChapter({ area, index }: { area: RetreatArea; index: number }) {
  const flip = index % 2 === 1;
  const future = area.status === "coming-soon";
  return (
    <section id={area.slug} className={cn("scroll-mt-24 py-20 md:py-28", index % 2 ? "bg-cream" : "bg-ivory")} aria-labelledby={`${area.slug}-title`}>
      <div className="container max-w-8xl">
        <div className={cn("grid items-center gap-12 lg:grid-cols-12 lg:gap-16", flip && "lg:[&>*:first-child]:order-2")}>
          <div className="lg:col-span-7">
            <ImageReveal className={cn("aspect-[4/3] rounded-sm", future && "outline-dashed outline-1 outline-offset-4 outline-gold/50")}>
              {area.image ? (
                <>
                  <Image src={area.image.src} alt={area.image.alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
                  <PhotoLabel kind={area.image.kind} className="absolute left-4 top-4" />
                </>
              ) : (
                <ImagePlaceholder icon={area.icon} label={area.imageNeeded} tone={future ? "cream" : "forest"} />
              )}
              {area.statusNote && <StatusBadge className="absolute right-4 top-4">{area.statusNote}</StatusBadge>}
            </ImageReveal>
            {area.gallery && (
              <div className="mt-4 grid grid-cols-3 gap-4">
                {area.gallery.map((g, i) => (
                  <Reveal key={g.src} delay={i * 0.08}>
                    <div className="group relative aspect-[4/3] overflow-hidden rounded-sm">
                      <Image src={g.src} alt={g.alt} fill sizes="20vw" className="object-cover transition-transform duration-1000 ease-retreat group-hover:scale-105" />
                    </div>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
          <div className="relative lg:col-span-5">
            <GhostNumber n={area.number} className="absolute -top-16 right-0 text-[9rem] md:text-[12rem]" />
            <Reveal>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold">
                <Icon name={area.icon} className="h-5 w-5" />
              </span>
              <p className="eyebrow mt-8 text-earth">{area.epithet}</p>
              <h2 id={`${area.slug}-title`} className="mt-3 text-display-md">{area.name}</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/75">{area.description}</p>
              {area.status !== "open" && (
                <p className="mt-8 border-l-2 border-gold pl-4 text-sm text-ink/60">
                  {area.status === "partial"
                    ? "The permanent enhanced splash area is a future addition and is not yet built. Water play today is weather-permitting and depends on each dog's suitability."
                    : "This space is planned for the future and is not currently part of the daycare experience."}
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
