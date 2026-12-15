import Image from "next/image";
import { brandIntro } from "@/data/content";
import { images } from "@/data/images";
import { site } from "@/data/site";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import Eyebrow from "@/components/shared/Eyebrow";
import { OakSprig } from "@/components/shared/Botanical";
import PhotoLabel from "@/components/shared/PhotoLabel";
import ButtonLink from "@/components/ui/ButtonLink";

const philosophy = ["Explore", "Socialize", "Exercise instinct", "Make choices", "Relax"];

export default function BrandIntro() {
  return (
    <section id="intro" className="section-y relative overflow-hidden bg-ivory">
      <OakSprig className="pointer-events-none absolute -left-20 top-24 w-[30rem] opacity-25" />
      <div className="container max-w-8xl">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 lg:pt-10">
            <Reveal><Eyebrow className="mb-6">The Sea Wolf philosophy</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="text-display-lg">
                More Than Daycare.<br /><em className="text-moss">A Retreat Designed Around Dogs.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mt-10 max-w-prose space-y-5 text-lg leading-relaxed text-ink/75">
              {brandIntro.paragraphs.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            <Reveal delay={0.15}>
              <ul className="mt-10 flex flex-wrap gap-x-2 gap-y-3" aria-label="What every dog is given the chance to do">
                {philosophy.map((w, i) => (
                  <li key={w} className="flex items-center gap-2 font-serif text-2xl italic text-forest">
                    {w}{i < philosophy.length - 1 && <span className="text-base not-italic text-gold" aria-hidden>✦</span>}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2} className="mt-12">
              <ButtonLink href="/about" variant="outline-dark">Our Story</ButtonLink>
            </Reveal>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative ml-auto w-[78%]">
              <ImageReveal className="mask-arch aspect-[3/4] shadow-[0_40px_80px_-40px_rgba(16,42,32,0.55)]">
                <Image src={images.dogsMeeting.src} alt={images.dogsMeeting.alt} fill sizes="(min-width:1024px) 38vw, 78vw" className="object-cover" />
                <PhotoLabel kind="photo" className="absolute right-5 top-[22%]" />
              </ImageReveal>
            </div>
            <Reveal delay={0.25} y={50} className="absolute -bottom-12 left-0 w-[48%] md:-bottom-16">
              <div className="relative aspect-square overflow-hidden border-[10px] border-ivory shadow-[0_30px_60px_-30px_rgba(16,42,32,0.6)]">
                <Image src={images.grove.src} alt={images.grove.alt} fill sizes="(min-width:1024px) 22vw, 48vw" className="object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.35} className="absolute -top-6 left-[6%] hidden max-w-[12rem] md:block">
              <p className="font-serif text-xl italic leading-snug text-earth">“{site.secondaryTagline}”</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
