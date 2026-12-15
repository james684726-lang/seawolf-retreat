import Image from "next/image";
import { founder } from "@/data/content";
import { images } from "@/data/images";
import PhotoLabel from "@/components/shared/PhotoLabel";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import PendingCopy from "@/components/shared/PendingCopy";
import { MossDivider, OakSprig } from "@/components/shared/Botanical";
import FounderPortrait from "@/components/story/FounderPortrait";
import ButtonLink from "@/components/ui/ButtonLink";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Meet the Founder",
  description: "Meet the founder of Sea Wolf Retreat and read why they created a nature-inspired canine retreat in Hastings, Florida.",
  path: "/founder",
});

export default function FounderPage() {
  return (
    <>
      <PageHero eyebrow="Meet the founder" compact
        title={<>The person behind <em className="text-gold-soft">the retreat.</em></>} />

      <section className="section-y bg-ivory">
        <div className="container max-w-8xl">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5"><div className="lg:sticky lg:top-28"><FounderPortrait withDog={false} /></div></div>
            <div className="lg:col-span-6 lg:col-start-7">
              <Reveal><Eyebrow className="mb-6">Meet the founder</Eyebrow></Reveal>
              <Reveal delay={0.05}><h2 className="text-display-md">{founder.name ? `Hello, I'm ${founder.name}.` : "A retreat built from a love of dogs."}</h2></Reveal>
              <Reveal delay={0.1} className="mt-10"><PendingCopy block={founder.bio} dropCap /></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="why" className="relative scroll-mt-24 overflow-hidden bg-forest py-24 text-ivory md:py-36">
        <OakSprig className="pointer-events-none absolute -left-16 top-10 w-[30rem] opacity-15" />
        <div className="container relative max-w-3xl">
          <Reveal><Eyebrow tone="light" className="justify-center">In the founder’s words</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="mt-6 text-center text-display-lg text-ivory">Why I Created <em className="text-gold-soft">Sea Wolf Retreat</em></h2></Reveal>
          <MossDivider tone="light" className="my-12" />
          <Reveal className="mb-14">
            <figure className="relative mx-auto max-w-xl">
              <div className="relative aspect-[500/342] overflow-hidden rounded-sm ring-1 ring-gold/30 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.6)]">
                <Image src={images.founderWithDog.src} alt={images.founderWithDog.alt} fill sizes="(min-width:768px) 36rem, 100vw" className="object-cover" />
              </div>
              <PhotoLabel kind="founder" className="absolute left-4 top-4" />
            </figure>
          </Reveal>
          <Reveal delay={0.1}><PendingCopy block={founder.why} tone="dark" /></Reveal>
          <Reveal className="mt-14 flex justify-center"><ButtonLink href="/our-story" variant="outline-light">The story behind our name</ButtonLink></Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
