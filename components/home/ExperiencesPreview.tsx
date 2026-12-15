import Link from "next/link";
import { experiences, experiencesNote } from "@/data/experiences";
import { formatPrice } from "@/data/pricing";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import Icon from "@/components/shared/Icon";
import { MossDivider } from "@/components/shared/Botanical";
import ButtonLink from "@/components/ui/ButtonLink";

/** Styled like a hand-set menu card — dotted leaders, serif prices. */
export default function ExperiencesPreview() {
  return (
    <section className="section-y relative bg-cream" aria-labelledby="exp-heading">
      <div className="container max-w-8xl">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Premium experiences"
              title={<span id="exp-heading">Little luxuries, <em className="text-moss">added à la carte.</em></span>}
              intro="Optional moments of enrichment, indulgence and one-on-one time — added to any daycare day." />
            <Reveal className="mt-10"><ButtonLink href="/experiences" variant="outline-dark">See every experience</ButtonLink></Reveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="relative border border-gold/40 bg-ivory p-3 shadow-[0_40px_80px_-50px_rgba(16,42,32,0.5)]">
              <div className="border border-gold/25 px-6 py-12 md:px-14">
                <p className="text-center font-serif text-sm uppercase tracking-[0.4em] text-earth">The Experience Menu</p>
                <MossDivider className="mt-4" />
                <ul className="mt-10 space-y-7">
                  {experiences.map((e) => (
                    <li key={e.id}>
                      <Link href={`/experiences#${e.id}`} className="group flex items-start gap-5">
                        <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest transition-colors duration-500 group-hover:bg-forest group-hover:text-gold-soft">
                          <Icon name={e.icon} className="h-[18px] w-[18px]" />
                        </span>
                        <span className="flex-1">
                          <span className="flex items-baseline gap-3">
                            <span className="font-serif text-2xl text-forest transition-colors group-hover:text-moss">{e.name}</span>
                            <span className="mb-1.5 flex-1 border-b border-dotted border-forest/30" aria-hidden />
                            <span className="font-serif text-2xl text-earth">{formatPrice(e.price)}</span>
                          </span>
                          <span className="mt-1 block text-sm leading-relaxed text-ink/60">{e.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="mt-10 text-center text-xs italic text-ink/50">{experiencesNote}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
