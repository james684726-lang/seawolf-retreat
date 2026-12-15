import { formatPrice, packages, standardRates } from "@/data/pricing";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import ButtonLink from "@/components/ui/ButtonLink";

export default function RatesPreview() {
  return (
    <section className="section-y bg-ivory" aria-labelledby="rates-heading">
      <div className="container max-w-8xl">
        <SectionHeading align="center" eyebrow="Rates & packages"
          title={<span id="rates-heading">Simple, <em className="text-moss">honest</em> pricing.</span>}
          intro="Per dog, Monday through Friday. Prepaid packages bring the daily rate down — with treat credits included." />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          {standardRates.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.08} className="lg:col-span-1">
              <div className="flex h-full flex-col justify-between border border-forest/15 bg-cream p-8">
                <p className="eyebrow text-earth">{r.name}</p>
                <p className="mt-6 font-serif text-7xl leading-none text-forest">{formatPrice(r.price)}</p>
                <p className="mt-3 text-sm text-ink/60">{r.unit}{r.id === "half" && " · up to five hours"}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.16} className="lg:col-span-3">
            <div className="relative h-full overflow-hidden bg-woodland p-8 text-ivory">
              <p className="eyebrow text-gold-soft">Prepaid packages</p>
              <ul className="mt-6 divide-y divide-ivory/10">
                {packages.map((p) => (
                  <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                    <span className="font-serif text-3xl">{p.days} days</span>
                    <span className="text-sm text-cream/60">{formatPrice(p.perDay)}/day · {p.treatCredits} treat credit{p.treatCredits > 1 && "s"}</span>
                    <span className="flex items-baseline gap-4">
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold-soft">Save {formatPrice(p.savings)}</span>
                      <span className="font-serif text-3xl text-gold-soft">{formatPrice(p.price)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <Reveal className="mt-12 text-center"><ButtonLink href="/rates" variant="forest">Explore all rates</ButtonLink></Reveal>
      </div>
    </section>
  );
}
