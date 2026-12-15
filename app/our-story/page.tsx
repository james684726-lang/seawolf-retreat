import { nameStory } from "@/data/content";
import { site } from "@/data/site";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import PendingCopy from "@/components/shared/PendingCopy";
import Crest from "@/components/shared/Crest";
import { MossDivider } from "@/components/shared/Botanical";
import ButtonLink from "@/components/ui/ButtonLink";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "The Story Behind Our Name",
  description: "Where the name Sea Wolf Retreat comes from — and what it means to discover your dog's inner Sea Wolf.",
  path: "/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <PageHero eyebrow="The story behind our name" align="center" compact
        title={<>Why <em className="text-gold-soft">“Sea Wolf”?</em></>} intro={site.secondaryTagline} />
      <section className="section-y bg-ivory">
        <div className="container max-w-5xl">
          <div className="grid items-start gap-16 md:grid-cols-5">
            <Reveal className="md:col-span-2">
              <figure className="sticky top-28">
                <Crest size={360} className="mx-auto" />
                <figcaption className="mt-6 text-center text-xs uppercase tracking-[0.2em] text-ink/50">The official Sea Wolf Retreat crest</figcaption>
              </figure>
            </Reveal>
            <div className="md:col-span-3">
              <Reveal><p className="font-serif text-3xl leading-snug text-forest md:text-4xl">Every name has a story. <em className="text-moss">Here is ours.</em></p></Reveal>
              <MossDivider className="my-10 !justify-start" />
              <Reveal delay={0.1}><PendingCopy block={nameStory} dropCap /></Reveal>
              <Reveal className="mt-12 flex flex-wrap gap-4">
                <ButtonLink href="/founder" variant="forest">Meet the Founder</ButtonLink>
                <ButtonLink href="/explore" variant="outline-dark">Explore the Retreat</ButtonLink>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
