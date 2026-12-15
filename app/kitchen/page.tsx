import { ShieldCheck } from "lucide-react";
import { bringHome, flavors, kitchenIntro, kitchenNotes } from "@/data/kitchen";
import { formatPrice } from "@/data/pricing";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import StatusBadge from "@/components/shared/StatusBadge";
import Image from "next/image";
import { images } from "@/data/images";
import PhotoLabel from "@/components/shared/PhotoLabel";
import { MossDivider } from "@/components/shared/Botanical";
import FlavorFeature from "@/components/kitchen/FlavorFeature";
import ButtonLink from "@/components/ui/ButtonLink";

export const metadata = buildMetadata({
  title: "The Retreat Kitchen",
  description: "Small-batch frozen dog treats at Sea Wolf Retreat: Peanut Butter Pumpkin Spice, Strawberry Basil Goat's Milk and Blackberry Mint Goat's Milk — 3 fl oz servings, offered with owner dietary approval.",
  path: "/kitchen",
});

export default function KitchenPage() {
  return (
    <>
      <PageHero eyebrow="The Retreat Kitchen" align="center"
        title={<>Thoughtfully Crafted.<br /><em className="text-gold-soft">Naturally Delicious.</em></>}
        intro={kitchenIntro.intro} />

      <section className="bg-ivory pt-24">
        <div className="container max-w-6xl">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="font-serif text-2xl italic text-earth">Three signature flavors · {kitchenIntro.serving}</p>
            <MossDivider className="mt-6 w-full" />
          </Reveal>
          <div className="divide-y divide-forest/10">
            {flavors.map((f, i) => <FlavorFeature key={f.id} flavor={f} index={i} />)}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container grid max-w-6xl gap-10 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-sm">
              <Image src={images.illusKitchen.src} alt={images.illusKitchen.alt} fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
              <PhotoLabel kind="illustration" className="absolute left-4 top-4" />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-center md:col-span-3">
            <ShieldCheck className="h-8 w-8 text-gold" strokeWidth={1.3} aria-hidden />
            <h2 className="mt-5 text-display-sm">Dietary approval comes first.</h2>
            <ul className="mt-6 space-y-4 text-ink/70">
              {kitchenNotes.map((n) => (
                <li key={n} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{n}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-woodland text-ivory">
        <div className="container max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading tone="dark" eyebrow="Bring the Retreat Home" title={<>A little Sea Wolf, <em className="text-gold-soft">for later.</em></>}
              intro="We're planning take-home collections of our frozen treats." />
            <StatusBadge>{bringHome.status}</StatusBadge>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {bringHome.collections.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.1}>
                <div className="relative flex items-end justify-between border border-dashed border-gold/35 p-10">
                  <div>
                    <p className="eyebrow text-gold-soft">Planned collection</p>
                    <p className="mt-3 font-serif text-4xl">{c.name}</p>
                    <p className="mt-1 text-sm text-cream/55">{c.count} frozen treats</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-5xl text-gold-soft">{formatPrice(c.price)}</p>
                    <p className="text-xs uppercase tracking-[0.16em] text-cream/45">Planned price</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-cream/55">These collections and prices are planned and are not yet available for ordering. Final recipes, portions and ingredient declarations remain subject to confirmation.</p>
          <div className="mt-10"><ButtonLink href="/contact" variant="outline-light">Ask to be notified</ButtonLink></div>
        </div>
      </section>
    </>
  );
}
