import type { Flavor } from "@/data/kitchen";
import { formatPrice } from "@/data/pricing";
import { cn } from "@/lib/utils";
import Reveal from "@/components/shared/Reveal";
import FlavorArt from "./FlavorArt";

export default function FlavorFeature({ flavor, index }: { flavor: Flavor; index: number }) {
  const flip = index % 2 === 1;
  return (
    <article className="grid items-center gap-12 py-16 md:grid-cols-2 md:gap-20 md:py-24">
      <Reveal className={cn("relative mx-auto w-full max-w-sm", flip && "md:order-2")}>
        <div className="absolute inset-[8%] rounded-full blur-3xl" style={{ background: flavor.palette.from, opacity: 0.45 }} aria-hidden />
        <div className="relative text-earth"><FlavorArt flavor={flavor} /></div>
        <p className="mt-4 text-center text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-ink/40">Illustration · photography to come</p>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="flex items-center gap-4">
          <span className="font-serif text-xl italic text-gold">No. {index + 1}</span>
          <span className="h-px w-10 bg-gold/60" aria-hidden />
          <span className="eyebrow text-earth">{flavor.base}</span>
        </p>
        <h3 className="mt-5 text-display-md">{flavor.name}</h3>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Flavor notes">
          {flavor.notes.map((n) => (
            <li key={n} className="rounded-full border border-forest/20 px-3 py-1 text-xs tracking-wide text-forest">{n}</li>
          ))}
        </ul>
        {flavor.description ? (
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{flavor.description}</p>
        ) : (
          <p className="mt-6 border-l-2 border-dashed border-gold/60 pl-4 text-sm italic text-ink/50">
            Approved flavor description to be added from the client document.
          </p>
        )}
        <p className="mt-8 flex items-baseline gap-3">
          <span className="font-serif text-5xl text-forest">{formatPrice(flavor.price)}</span>
          <span className="text-sm text-ink/55">3 fl oz serving</span>
        </p>
      </Reveal>
    </article>
  );
}
