import { flavors, kitchenIntro } from "@/data/kitchen";
import { formatPrice } from "@/data/pricing";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import FlavorArt from "@/components/kitchen/FlavorArt";
import ButtonLink from "@/components/ui/ButtonLink";

export default function KitchenPreview() {
  return (
    <section className="section-y relative overflow-hidden bg-woodland text-ivory">
      <div className="container max-w-8xl">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal><Eyebrow tone="light" className="justify-center">The Retreat Kitchen</Eyebrow></Reveal>
          <Reveal delay={0.05}><h2 className="mt-6 text-display-lg text-ivory">Thoughtfully Crafted. <em className="text-gold-soft">Naturally Delicious.</em></h2></Reveal>
          <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-cream/75">{kitchenIntro.intro}</p></Reveal>
        </div>
        <ul className="mt-20 grid gap-14 md:grid-cols-3 md:gap-8">
          {flavors.map((f, i) => (
            <li key={f.id}>
              <Reveal delay={i * 0.12} className="group flex flex-col items-center text-center">
                <div className="relative aspect-square w-60 text-gold-soft transition-transform duration-700 ease-retreat group-hover:-translate-y-2 group-hover:rotate-[4deg]">
                  <FlavorArt flavor={f} />
                </div>
                <p className="mt-8 eyebrow text-gold-soft/80">{f.base}</p>
                <h3 className="mt-3 max-w-[16rem] font-serif text-3xl text-ivory">{f.name}</h3>
                <p className="mt-3 font-serif text-2xl text-gold-soft">{formatPrice(f.price)}</p>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="text-sm text-cream/55">{kitchenIntro.serving} Offered only with your dietary approval. Illustrations shown.</p>
          <ButtonLink href="/kitchen" variant="outline-light">Visit the Retreat Kitchen</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
