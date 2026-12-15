import Image from "next/image";
import { HeartHandshake } from "lucide-react";
import { givingBack } from "@/data/content";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import PendingCopy from "@/components/shared/PendingCopy";
import PhotoLabel from "@/components/shared/PhotoLabel";
import StatusBadge from "@/components/shared/StatusBadge";
import { GhostNumber } from "@/components/shared/Botanical";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Giving Back",
  description: "Sea Wolf Retreat's commitment to animal welfare and our goal of welcoming eligible shelter dogs for a complimentary day of recreation, enrichment and companionship.",
  path: "/giving-back",
});

export default function GivingBackPage() {
  return (
    <>
      <PageHero eyebrow="Giving back" image={images.meadowSunrise} imagePosition="60% center"
        title={<>Every dog deserves <em className="text-gold-soft">a day like this.</em></>} intro={givingBack.intro} />

      <section className="section-y bg-ivory">
        <div className="container grid max-w-8xl items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our goal" title={<>A complimentary day for <em className="text-moss">a shelter dog.</em></>} size="md" />
            <Reveal delay={0.1}><p className="mt-8 text-lg leading-relaxed text-ink/75">{givingBack.goal}</p></Reveal>
            <Reveal delay={0.15}>
              <div className="mt-10 border border-gold/40 bg-cream p-7">
                <div className="flex items-center gap-3">
                  <HeartHandshake className="h-6 w-6 text-gold" strokeWidth={1.4} aria-hidden />
                  <StatusBadge>A goal — not yet active</StatusBadge>
                </div>
                <p className="mt-4 leading-relaxed text-ink/70">{givingBack.status}</p>
              </div>
            </Reveal>
          </div>
          <ImageReveal className="aspect-[4/5] mask-arch">
            <Image src={images.meadowGate.src} alt={images.meadowGate.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <PhotoLabel kind="photo" className="absolute bottom-6 left-1/2 -translate-x-1/2" />
          </ImageReveal>
        </div>
      </section>

      <section className="section-y bg-forest text-ivory">
        <div className="container max-w-8xl">
          <SectionHeading tone="dark" align="center" eyebrow="What a day could offer" title="Recreation. Enrichment. Companionship." />
          <ol className="mt-16 grid gap-10 md:grid-cols-3">
            {givingBack.values.map((v, i) => (
              <li key={v.title} className="text-center">
                <Reveal delay={i * 0.1}>
                  <GhostNumber n={String(i + 1).padStart(2, "0")} className="text-8xl" />
                  <h3 className="mt-2 font-serif text-3xl text-ivory">{v.title}</h3>
                  <p className="mt-3 text-cream/70">{v.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container max-w-3xl"><PendingCopy block={givingBack.copy} /></div>
      </section>
      <FinalCTA />
    </>
  );
}
