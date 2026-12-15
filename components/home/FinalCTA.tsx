import Image from "next/image";
import { Phone } from "lucide-react";
import { images } from "@/data/images";
import { site } from "@/data/site";
import Reveal from "@/components/shared/Reveal";
import Crest from "@/components/shared/Crest";
import ButtonLink from "@/components/ui/ButtonLink";

export default function FinalCTA({ title = "Your Dog's Next Adventure Begins Here." }: { title?: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-woodland py-32 text-ivory md:py-44">
      <Image src={images.grove.src} alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-woodland/75" />
      <div className="container max-w-4xl text-center">
        <Reveal className="flex justify-center"><Crest small size={84} /></Reveal>
        <Reveal delay={0.05}><h2 className="mt-8 text-display-lg text-ivory">{title}</h2></Reveal>
        <Reveal delay={0.1}><p className="mx-auto mt-6 max-w-xl text-lg text-cream/80">{site.secondaryTagline}</p></Reveal>
        <Reveal delay={0.15} className="mt-12 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/contact" variant="gold">Contact Us</ButtonLink>
          <ButtonLink href="/rates" variant="outline-light">Explore Rates</ButtonLink>
        </Reveal>
        <Reveal delay={0.2}>
          <a href={site.phone.href} className="mt-10 inline-flex items-center gap-2 text-sm tracking-wide text-cream/70 hover:text-gold-soft">
            <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden /> Or call {site.phone.display}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
