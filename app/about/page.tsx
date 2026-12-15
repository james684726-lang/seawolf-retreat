import Image from "next/image";
import { aboutCopy, aboutPillars, brandIntro } from "@/data/content";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import ImageReveal from "@/components/shared/ImageReveal";
import PendingCopy from "@/components/shared/PendingCopy";
import PhotoLabel from "@/components/shared/PhotoLabel";
import Crest from "@/components/shared/Crest";
import { GhostNumber } from "@/components/shared/Botanical";
import ButtonLink from "@/components/ui/ButtonLink";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "About Sea Wolf Retreat",
  description: "Sea Wolf Retreat is a boutique, nature-inspired canine daycare in Hastings, Florida, serving medium and large dogs in the greater St. Augustine area.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Sea Wolf Retreat" image={images.grove}
        title={<>A little closer to nature. <em className="text-gold-soft">A little further from ordinary.</em></>} />

      <section className="section-y bg-ivory">
        <div className="container max-w-8xl">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal className="flex justify-center lg:justify-start"><Crest size={260} /></Reveal>
              <Reveal delay={0.1}><p className="mt-8 text-center font-serif text-2xl italic text-earth lg:text-left">{site.secondaryTagline}</p></Reveal>
            </div>
            <div className="lg:col-span-7">
              <SectionHeading eyebrow="Who we are" title={brandIntro.headline} size="md" />
              <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">
                {brandIntro.paragraphs.map((p) => <p key={p}>{p}</p>)}
              </Reveal>
              <Reveal delay={0.15} className="mt-10"><PendingCopy block={aboutCopy} /></Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-forest text-ivory">
        <div className="container max-w-8xl">
          <SectionHeading tone="dark" eyebrow="What we focus on" title={<>Six things we <em className="text-gold-soft">never compromise.</em></>} />
          <ol className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {aboutPillars.map((p, i) => (
              <li key={p.title} className="relative">
                <Reveal delay={(i % 3) * 0.08}>
                  <GhostNumber n={String(i + 1).padStart(2, "0")} className="text-7xl" />
                  <h3 className="mt-4 font-serif text-3xl text-ivory">{p.title}</h3>
                  <p className="mt-3 text-cream/70">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container grid max-w-8xl items-center gap-14 lg:grid-cols-2">
          <ImageReveal className="aspect-[4/3] rounded-sm">
            <Image src={images.meadowSunrise.src} alt={images.meadowSunrise.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            <PhotoLabel kind="photo" className="absolute bottom-4 left-4" />
          </ImageReveal>
          <div>
            <SectionHeading eyebrow="Where we are" title={<>Hastings, Florida — <em className="text-moss">near St. Augustine.</em></>} size="md"
              intro={`Located in ${site.location.locality}, ${site.location.county}, Sea Wolf Retreat serves medium and large dogs throughout the greater St. Augustine area.`} />
            <Reveal className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/founder" variant="forest">Meet the Founder</ButtonLink>
              <ButtonLink href="/our-story" variant="outline-dark">The story behind our name</ButtonLink>
            </Reveal>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
