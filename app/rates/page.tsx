import { Info } from "lucide-react";
import { formatPrice, packageNotes, packages, standardRates } from "@/data/pricing";
import { images } from "@/data/images";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import StandardRateCard from "@/components/pricing/StandardRateCard";
import PackageCard from "@/components/pricing/PackageCard";
import HoursCard from "@/components/pricing/HoursCard";
import ButtonLink from "@/components/ui/ButtonLink";
import FinalCTA from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Rates & Packages",
  description: "Dog daycare rates in Hastings, FL: $45 full day, $32 half day (up to five hours), plus 5, 10 and 20-day prepaid packages with savings and treat credits.",
  path: "/rates",
});

export default function RatesPage() {
  return (
    <>
      <PageHero eyebrow="Rates & packages" image={images.meadowGate} compact
        title={<>Clear rates. <em className="text-gold-soft">No surprises.</em></>}
        intro="Every rate is per dog. Prepaid packages lower the daily rate and include treat credits." />

      <section className="section-y bg-cream">
        <div className="container max-w-8xl">
          <SectionHeading eyebrow="Standard daycare" title="Day by day." className="mb-14" />
          <div className="grid gap-6 md:grid-cols-2">
            {standardRates.map((r, i) => (
              <Reveal key={r.id} delay={i * 0.1}><StandardRateCard rate={r} dark={r.id === "full"} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-ivory">
        <div className="container max-w-8xl">
          <SectionHeading align="center" eyebrow="Prepaid packages" title={<>Commit to the rhythm, <em className="text-moss">save along the way.</em></>}
            intro="Prepay for full days and enjoy a lower daily rate, plus complimentary treat credits." />
          <div className="mt-20 grid items-stretch gap-6 lg:grid-cols-3">
            {packages.map((p, i) => <Reveal key={p.id} delay={i * 0.1} className="h-full"><PackageCard pkg={p} /></Reveal>)}
          </div>

          {/* Comparison table */}
          <Reveal className="mt-24 overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <caption className="mb-6 text-left font-serif text-3xl text-forest">Package comparison</caption>
              <thead>
                <tr className="border-b-2 border-forest text-[0.68rem] uppercase tracking-[0.18em] text-earth">
                  <th scope="col" className="py-4 pr-4 font-semibold">Package</th>
                  <th scope="col" className="py-4 pr-4 text-right font-semibold">Price</th>
                  <th scope="col" className="py-4 pr-4 text-right font-semibold">Per day</th>
                  <th scope="col" className="py-4 pr-4 text-right font-semibold">Savings</th>
                  <th scope="col" className="py-4 text-right font-semibold">Treat credits</th>
                </tr>
              </thead>
              <tbody className="font-serif text-xl">
                <tr className="border-b border-forest/10 text-ink/55">
                  <th scope="row" className="py-5 pr-4 font-normal">Single full day</th>
                  <td className="py-5 pr-4 text-right">{formatPrice(45)}</td>
                  <td className="py-5 pr-4 text-right">{formatPrice(45)}</td>
                  <td className="py-5 pr-4 text-right">—</td>
                  <td className="py-5 text-right">—</td>
                </tr>
                {packages.map((p) => (
                  <tr key={p.id} className="border-b border-forest/10 transition-colors hover:bg-cream">
                    <th scope="row" className="py-5 pr-4 font-normal text-forest">{p.days} days</th>
                    <td className="py-5 pr-4 text-right">{formatPrice(p.price)}</td>
                    <td className="py-5 pr-4 text-right">{formatPrice(p.perDay)}</td>
                    <td className="py-5 pr-4 text-right"><span className="rounded-full bg-gold/20 px-3 py-0.5 text-base text-moss">{formatPrice(p.savings)}</span></td>
                    <td className="py-5 text-right">{p.treatCredits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal className="mt-12 grid gap-4 md:grid-cols-3">
            {packageNotes.map((n) => (
              <p key={n} className="flex items-start gap-3 bg-cream p-5 text-sm leading-relaxed text-ink/70">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />{n}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="section-y bg-cream">
        <div className="container max-w-8xl">
          <SectionHeading eyebrow="Hours & pickup" title="When we’re open." className="mb-12" />
          <Reveal><HoursCard /></Reveal>
          <Reveal className="mt-12 flex flex-wrap gap-4">
            <ButtonLink href="/contact" variant="forest">Start an enrollment inquiry</ButtonLink>
            <ButtonLink href="/experiences" variant="outline-dark">Add premium experiences</ButtonLink>
          </Reveal>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
