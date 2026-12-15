import Image from "next/image";
import type { daycareChapters } from "@/data/daycare";
import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import Icon from "@/components/shared/Icon";
import PhotoLabel from "@/components/shared/PhotoLabel";
import StatusBadge from "@/components/shared/StatusBadge";

type Chapter = (typeof daycareChapters)[number];

/** A numbered chapter in the daycare story. Chapters without photography become typographic panels. */
export default function StoryChapter({ chapter, index }: { chapter: Chapter; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
      <div className={cn("lg:col-span-6", flip && "lg:order-2")}>
        {chapter.image ? (
          <ImageReveal className={cn("rounded-sm", chapter.image.height > chapter.image.width ? "mx-auto aspect-[4/5] max-w-md mask-arch" : "aspect-[4/3]")}>
            <Image src={chapter.image.src} alt={chapter.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <PhotoLabel kind={chapter.image.kind} className="absolute bottom-4 left-1/2 -translate-x-1/2" />
          </ImageReveal>
        ) : (
          <Reveal>
            <div className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden rounded-sm bg-forest p-10 text-ivory grain">
              <span className="font-serif text-[10rem] leading-none text-gold/20" aria-hidden>{chapter.number}</span>
              <div className="flex items-end justify-between">
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/40 text-gold-soft">
                  <Icon name={chapter.icon} className="h-9 w-9" />
                </span>
                <p className="max-w-[14rem] text-right font-serif text-2xl italic text-cream/80">{chapter.kicker}</p>
              </div>
            </div>
          </Reveal>
        )}
      </div>
      <div className={cn("lg:col-span-5", flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8")}>
        <Reveal>
          <p className="flex items-center gap-4 font-serif text-xl italic text-gold">
            <span>{chapter.number}</span><span className="h-px w-12 bg-gold/60" aria-hidden />
            <span className="eyebrow not-italic text-earth">{chapter.kicker}</span>
          </p>
          <h2 className="mt-5 text-display-md">{chapter.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{chapter.text}</p>
          {chapter.note && <StatusBadge className="mt-6">{chapter.note}</StatusBadge>}
        </Reveal>
      </div>
    </article>
  );
}
