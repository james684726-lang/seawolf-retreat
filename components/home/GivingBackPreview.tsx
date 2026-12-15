import Image from "next/image";
import { HeartHandshake } from "lucide-react";
import { givingBack } from "@/data/content";
import { images } from "@/data/images";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import ButtonLink from "@/components/ui/ButtonLink";

export default function GivingBackPreview() {
  return (
    <section className="relative isolate overflow-hidden bg-woodland text-ivory">
      <div className="grid lg:grid-cols-2">
        <div className="relative min-h-[26rem] lg:min-h-[40rem]">
          <Image src={images.meadowThroughGate.src} alt={images.meadowThroughGate.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-woodland/60 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-woodland/40" />
        </div>
        <div className="section-y flex items-center px-6 md:px-14 xl:px-24">
          <div className="max-w-xl">
            <Reveal><Eyebrow tone="light" className="mb-6">Giving back</Eyebrow></Reveal>
            <Reveal delay={0.05}><h2 className="text-display-md text-ivory">{givingBack.headline}</h2></Reveal>
            <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-cream/80">{givingBack.goal}</p></Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 flex items-start gap-3 rounded-sm border border-gold/25 bg-white/[0.03] p-5 text-sm leading-relaxed text-cream/65">
                <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-gold" strokeWidth={1.4} aria-hidden />
                {givingBack.status}
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10"><ButtonLink href="/giving-back" variant="gold">Our commitment</ButtonLink></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
