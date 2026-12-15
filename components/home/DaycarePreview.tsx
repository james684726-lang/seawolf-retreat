import Image from "next/image";
import { daycareIncludes } from "@/data/daycare";
import { images } from "@/data/images";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import Icon from "@/components/shared/Icon";
import AmenityNote from "@/components/shared/AmenityNote";
import PhotoLabel from "@/components/shared/PhotoLabel";
import ButtonLink from "@/components/ui/ButtonLink";

export default function DaycarePreview() {
  return (
    <section className="section-y relative overflow-hidden bg-forest text-ivory grain">
      <div className="container relative max-w-8xl">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading tone="dark" eyebrow="The daycare experience"
                title={<>A day shaped by <em className="text-gold-soft">nature</em>, not a kennel.</>}
                intro="Supervised recreation, smaller compatibility-based groups and plenty of time to simply be a dog." />
              <ImageReveal className="mt-12 aspect-[4/3] rounded-sm">
                <Image src={images.meadowGate.src} alt={images.meadowGate.alt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
                <PhotoLabel kind="photo" className="absolute bottom-4 left-4" />
              </ImageReveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="grid gap-px overflow-hidden rounded-sm bg-ivory/10 sm:grid-cols-2">
              {daycareIncludes.map((f, i) => (
                <li key={f.title} className="group bg-forest p-8 transition-colors duration-500 hover:bg-moss/60">
                  <Reveal delay={(i % 2) * 0.08}>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/35 text-gold-soft transition-all duration-500 group-hover:scale-110 group-hover:border-gold">
                        <Icon name={f.icon} className="h-5 w-5" />
                      </span>
                      <span className="font-serif text-sm italic text-cream/40">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h3 className="mt-6 font-serif text-2xl text-ivory">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream/70">{f.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal className="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <AmenityNote tone="dark" className="max-w-md" />
              <ButtonLink href="/daycare" variant="gold" className="shrink-0">The Daycare Experience</ButtonLink>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
