import { TrendingUp } from "lucide-react";
import { contributionMargin, revenueDisclaimer, revenueDrivers, revenueRows } from "@/data/revenue";
import { formatPrice } from "@/data/pricing";
import Reveal from "@/components/shared/Reveal";
import SectionHeading from "@/components/shared/SectionHeading";
import AmenityNote from "@/components/shared/AmenityNote";

/** "Additional Revenue from Add-on Services" — client-supplied estimates with a clear disclaimer. */
export default function RevenueSection() {
  const max = Math.max(...revenueRows.map((r) => r.revenue));
  return (
    <section className="section-y bg-ivory" aria-labelledby="revenue-heading">
      <div className="container max-w-8xl">
        <SectionHeading eyebrow="Business planning · estimates"
          title={<span id="revenue-heading">Additional Revenue from <em className="text-moss">Add-on Services</em></span>}
          intro={<>Optional add-on services — premium experiences, frozen treats, one-on-one playtime and personalized enrichment — can generate revenue beyond standard daycare. With direct costs estimated at 30%, add-ons carry an estimated <strong className="font-semibold text-forest">{Math.round(contributionMargin * 100)}% contribution margin</strong>: roughly 70 cents of every add-on dollar remains after direct costs.</>} />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          {/* Comparison visualisation */}
          <Reveal className="lg:col-span-5">
            <div className="h-full bg-forest p-8 text-ivory md:p-10">
              <p className="eyebrow text-gold-soft">Monthly add-on revenue vs. profit</p>
              <ul className="mt-10 space-y-9">
                {revenueRows.map((r) => (
                  <li key={r.dogs}>
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif text-2xl">{r.dogs} dogs / day</span>
                      <span className="text-sm text-cream/60">{formatPrice(r.annualProfit)} / yr profit</span>
                    </div>
                    <div className="relative mt-3 h-8 overflow-hidden rounded-sm bg-white/5" role="img"
                      aria-label={`Revenue ${formatPrice(r.revenue)}, direct costs ${formatPrice(r.costs)}, profit ${formatPrice(r.monthlyProfit)} per month`}>
                      <div className="absolute inset-y-0 left-0 flex" style={{ width: `${(r.revenue / max) * 100}%` }}>
                        <div className="h-full bg-gold" style={{ width: `${(r.monthlyProfit / r.revenue) * 100}%` }} />
                        <div className="h-full flex-1 bg-earth/80" />
                      </div>
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-cream/55">
                      <span>Profit {formatPrice(r.monthlyProfit)}</span><span>Costs {formatPrice(r.costs)}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex gap-6 text-xs text-cream/60">
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-gold" />Add-on profit</span>
                <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-earth/80" />Direct costs (30%)</span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal className="overflow-x-auto">
              <table className="w-full min-w-[40rem] border-collapse text-left">
                <caption className="sr-only">Estimated add-on revenue and profit by average dogs per day</caption>
                <thead>
                  <tr className="border-b-2 border-forest text-[0.66rem] uppercase tracking-[0.16em] text-earth">
                    {["Dogs per day", "Monthly add-on revenue", "Direct costs (30%)", "Monthly add-on profit", "Annual add-on profit"].map((h, i) => (
                      <th key={h} scope="col" className={i ? "py-4 pl-4 text-right font-semibold" : "py-4 font-semibold"}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="font-serif text-xl">
                  {revenueRows.map((r) => (
                    <tr key={r.dogs} className="border-b border-forest/10 transition-colors hover:bg-cream">
                      <th scope="row" className="py-5 font-normal text-forest">{r.dogs}</th>
                      <td className="py-5 pl-4 text-right">{formatPrice(r.revenue)}</td>
                      <td className="py-5 pl-4 text-right text-ink/55">{formatPrice(r.costs)}</td>
                      <td className="py-5 pl-4 text-right text-moss">{formatPrice(r.monthlyProfit)}</td>
                      <td className="py-5 pl-4 text-right font-semibold text-forest">{formatPrice(r.annualProfit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
            <Reveal delay={0.1} className="mt-12">
              <p className="eyebrow text-earth">Where add-on revenue comes from</p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {revenueDrivers.map((d) => (
                  <li key={d} className="flex items-center gap-3 bg-cream px-4 py-3 text-sm text-ink/75">
                    <TrendingUp className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />{d}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15} className="mt-10"><AmenityNote text={revenueDisclaimer} /></Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
