import { experiences, experiencesNote } from "@/data/experiences";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import AmenityNote from "@/components/shared/AmenityNote";
import ExperienceCard from "@/components/experiences/ExperienceCard";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Premium Experiences",
  description: "Add-on experiences at Sea Wolf Retreat: frozen treats, Gourmet Stuffed KONG, Specialty Lick Mat, The Sniffari, Private Adventure and Retreat Portrait Session.",
  path: "/experiences",
});

const groups = [
  { title: "From the Kitchen", ids: ["signature-treat", "premium-treat"] },
  { title: "Enrichment", ids: ["kong", "lick-mat"] },
  { title: "Adventures & keepsakes", ids: ["sniffari", "private-adventure", "portrait"] },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero eyebrow="Premium experiences" image={images.meadowSunrise} imagePosition="60% center"
        title={<>Moments made <em className="text-gold-soft">just for them.</em></>}
        intro="Optional add-ons that bring a little extra enrichment, indulgence or one-on-one time to your dog’s day." />

      {groups.map((g, gi) => {
        const items = experiences.filter((e) => g.ids.includes(e.id));
        return (
          <section key={g.title} className={gi % 2 ? "bg-cream py-20 md:py-28" : "bg-ivory py-20 md:py-28"}>
            <div className="container max-w-8xl">
              <SectionHeading eyebrow={`0${gi + 1} · ${g.title}`} title={g.title} size="md" className="mb-12" />
              <div className={items.length === 3 ? "grid gap-6 lg:grid-cols-3" : "grid gap-6 md:grid-cols-2"}>
                {items.map((e, i) => (
                  <Reveal key={e.id} delay={i * 0.08} className="h-full">
                    <ExperienceCard exp={e} index={experiences.indexOf(e)} />
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="bg-woodland py-16">
        <div className="container grid max-w-8xl gap-8 md:grid-cols-2">
          <AmenityNote tone="dark" text={experiencesNote} />
          <AmenityNote tone="dark" text="Interested in an experience for your dog? Ask us about it when you get in touch." />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
