import type { Experience } from "@/data/experiences";
import { formatPrice } from "@/data/pricing";
import { cn } from "@/lib/utils";
import Icon from "@/components/shared/Icon";

const categoryLabel: Record<Experience["category"], string> = {
  treat: "From the Kitchen", enrichment: "Enrichment", adventure: "Adventure", keepsake: "Keepsake",
};

/** Text-led editorial card — no stock product photography is used. */
export default function ExperienceCard({ exp, index, large }: { exp: Experience; index: number; large?: boolean }) {
  return (
    <article id={exp.id} className={cn(
      "group relative flex h-full scroll-mt-28 flex-col overflow-hidden border border-forest/12 bg-ivory p-8 transition-all duration-700 ease-retreat hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_30px_60px_-40px_rgba(16,42,32,0.6)] md:p-10",
      large && "md:flex-row md:items-end md:gap-12",
    )}>
      <span className="pointer-events-none absolute -right-6 -top-10 font-serif text-[9rem] leading-none text-cream transition-colors duration-700 group-hover:text-gold/15" aria-hidden>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className={cn("relative", large && "md:flex-1")}>
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest text-gold-soft transition-transform duration-700 ease-retreat group-hover:rotate-[-8deg] group-hover:scale-105">
            <Icon name={exp.icon} className="h-6 w-6" />
          </span>
          <span className="eyebrow text-earth">{categoryLabel[exp.category]}</span>
        </div>
        <h3 className={cn("mt-8 font-serif text-forest", large ? "text-5xl" : "text-3xl")}>{exp.name}</h3>
        <p className="mt-4 leading-relaxed text-ink/70">{exp.description}</p>
        {exp.individual && <p className="mt-4 text-xs italic text-ink/50">Subject to staffing, availability and your dog’s suitability.</p>}
      </div>
      <p className={cn("relative mt-8 flex items-baseline gap-2 border-t border-forest/10 pt-6", large && "md:mt-0 md:border-0 md:pt-0")}>
        <span className="font-serif text-5xl text-forest">{formatPrice(exp.price)}</span>
        <span className="text-xs uppercase tracking-[0.16em] text-ink/45">per experience</span>
      </p>
    </article>
  );
}
