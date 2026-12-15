import { daycareChapters } from "@/data/daycare";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import AmenityNote from "@/components/shared/AmenityNote";
import { MossDivider } from "@/components/shared/Botanical";
import StoryChapter from "@/components/daycare/StoryChapter";
import ButtonLink from "@/components/ui/ButtonLink";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Daycare Experience",
  description: "Natural, supervised dog daycare near St. Augustine, FL: compatibility-based groups, enrichment, climate-controlled rest, water play and individual attention for medium and large dogs.",
  path: "/daycare",
});

export default function DaycarePage() {
  return (
    <>
      <PageHero eyebrow="The daycare experience" image={images.meadowOpen}
        title={<>Not a kennel. <em className="text-gold-soft">A retreat.</em></>}
        intro="A day at Sea Wolf is shaped by open grass, good company, curiosity and calm — in that order, and at each dog's own pace.">
        <ButtonLink href="/rates" variant="gold">View rates</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light">Enroll your dog</ButtonLink>
      </PageHero>

      <section className="bg-ivory pt-24 md:pt-32">
        <div className="container max-w-8xl">
          <SectionHeading align="center" eyebrow="What makes us different"
            title={<>Designed for <em className="text-moss">medium & large dogs.</em></>}
            intro={<>Many daycares are built around indoor rooms and rubber floors. Sea Wolf Retreat is built around natural grass, mature shade trees, smaller compatibility-based groups and genuine individual attention. <span className="block pt-3 font-serif text-xl italic text-earth">{site.secondaryTagline}</span></>} />
          <MossDivider className="mt-16" />
          <div className="divide-y divide-forest/10">
            {daycareChapters.map((c, i) => <StoryChapter key={c.number} chapter={c} index={i} />)}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container max-w-4xl">
          <Reveal>
            <h2 className="font-serif text-3xl">A note on every dog’s day</h2>
            <AmenityNote className="mt-6 text-base" />
            <p className="mt-6 text-base leading-relaxed text-ink/65">
              Group placement and activities are guided by safety and by what each dog enjoys. Some dogs love water play; others prefer shade and a good sniff. We follow their lead.
            </p>
          </Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
