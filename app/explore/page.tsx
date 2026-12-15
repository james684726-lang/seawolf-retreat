import { retreatAreas } from "@/data/retreat";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import AmenityNote from "@/components/shared/AmenityNote";
import RetreatExplorer from "@/components/explore/RetreatExplorer";
import AreaChapter from "@/components/explore/AreaChapter";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Explore the Retreat",
  description: "Walk through Sea Wolf Retreat in Hastings, FL — The Meadow, The Grove, The Zen Garden, The Veranda, The Den, The Retreat Kitchen, The Cove and The Lookout.",
  path: "/explore",
});

export default function ExplorePage() {
  return (
    <>
      <PageHero eyebrow="Explore the retreat" image={images.meadowThroughGate}
        title={<>Room to roam, <em className="text-gold-soft">shade to rest.</em></>}
        intro="Natural grass, mature live oaks and thoughtfully designed spaces — each with its own rhythm." />

      <section className="section-y bg-ivory">
        <div className="container max-w-8xl">
          <SectionHeading eyebrow="The property" title="Eight spaces, one retreat." className="mb-14"
            intro="Hover to preview each space, or select one to read its chapter." />
          <RetreatExplorer />
        </div>
      </section>

      {retreatAreas.map((a, i) => <AreaChapter key={a.slug} area={a} index={i} />)}

      <section className="bg-woodland py-16 text-cream/70">
        <div className="container grid max-w-8xl gap-8 md:grid-cols-2">
          <AmenityNote tone="dark" />
          <p className="text-sm leading-relaxed">
            <strong className="font-semibold text-ivory">About our imagery.</strong> Images labelled “On the property” are authentic photographs of Sea Wolf Retreat.
            Any concept illustrations, including the illustrated retreat map, are artistic renderings of plans — not a record of completed facilities.
            The Cove’s enhanced splash area and The Lookout are future additions.
          </p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
