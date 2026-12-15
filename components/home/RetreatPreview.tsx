import { retreatAreas } from "@/data/retreat";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import RetreatCard from "@/components/explore/RetreatCard";
import ButtonLink from "@/components/ui/ButtonLink";

/** Asymmetric bento layout: spans are tuned for 8 areas on a 6-col grid. */
const spans = [
  "md:col-span-4 md:row-span-2", // Meadow — hero tile
  "md:col-span-2 md:row-span-2", // Grove
  "md:col-span-2", "md:col-span-2", "md:col-span-2",
  "md:col-span-2", "md:col-span-2", "md:col-span-2",
];

export default function RetreatPreview() {
  return (
    <section className="section-y bg-cream" aria-labelledby="explore-heading">
      <div className="container max-w-8xl">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Explore the retreat"
            title={<span id="explore-heading">Eight spaces. <em className="text-moss">One unhurried day.</em></span>}
            intro="From open grass to shaded oaks and a cool indoor den, every corner of the property is designed around how dogs actually like to spend their time."
          />
          <Reveal className="shrink-0"><ButtonLink href="/explore" variant="outline-dark">View the full retreat</ButtonLink></Reveal>
        </div>
        <div className="grid auto-rows-[22rem] gap-4 md:grid-cols-6">
          {retreatAreas.map((a, i) => (
            <Reveal key={a.slug} delay={(i % 3) * 0.08} className={spans[i]}>
              <RetreatCard area={a} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
