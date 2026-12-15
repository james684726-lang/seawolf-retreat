import { Check, Gift } from "lucide-react";
import { formatPrice, type Package } from "@/data/pricing";
import { cn } from "@/lib/utils";
import { packageMailto } from "@/lib/mailto";
import { Mail } from "lucide-react";

const FULL_DAY = 45;

export default function PackageCard({ pkg }: { pkg: Package }) {
  const featured = pkg.featured;
  const pct = Math.round((pkg.perDay / FULL_DAY) * 100);
  return (
    <div className={cn("relative flex h-full flex-col p-9 transition-all duration-700 ease-retreat hover:-translate-y-1.5",
      featured ? "bg-woodland text-ivory shadow-[0_40px_80px_-40px_rgba(16,42,32,0.8)] lg:-my-6 lg:py-14" : "border border-forest/15 bg-ivory text-ink")}>
      {featured && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gold px-4 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-woodland">
          A favourite rhythm
        </span>
      )}
      <p className={cn("font-serif text-2xl italic", featured ? "text-gold-soft" : "text-earth")}>{pkg.days}-Day Package</p>
      <p className={cn("mt-6 font-serif text-7xl leading-none", featured ? "text-ivory" : "text-forest")}>{formatPrice(pkg.price)}</p>
      <p className={cn("mt-3 text-sm", featured ? "text-cream/60" : "text-ink/55")}>{formatPrice(pkg.perDay)} per day · prepaid</p>

      <div className="mt-8">
        <div className="flex items-baseline justify-between">
          <span className={cn("eyebrow", featured ? "text-gold-soft" : "text-forest")}>You save</span>
          <span className={cn("font-serif text-4xl", featured ? "text-gold-soft" : "text-moss")}>{formatPrice(pkg.savings)}</span>
        </div>
        <div className={cn("mt-3 h-1.5 overflow-hidden rounded-full", featured ? "bg-ivory/10" : "bg-forest/10")} aria-hidden>
          <div className="h-full rounded-full bg-gold" style={{ width: `${pct}%` }} />
        </div>
        <p className={cn("mt-2 text-xs", featured ? "text-cream/50" : "text-ink/45")}>Daily rate vs. {formatPrice(FULL_DAY)} standard full day</p>
      </div>

      <ul className={cn("mt-8 space-y-3 border-t pt-6 text-sm", featured ? "border-ivory/15 text-cream/80" : "border-forest/10 text-ink/70")}>
        <li className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-gold" aria-hidden />{pkg.days} full days of daycare</li>
        <li className="flex gap-3"><Gift className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} aria-hidden />{pkg.treatCredits} treat credit{pkg.treatCredits > 1 ? "s" : ""} per package</li>
        <li className="flex gap-3"><Check className="h-4 w-4 shrink-0 text-gold" aria-hidden />No automatic renewal</li>
      </ul>

      <a href={packageMailto(pkg)}
        className={cn("mt-auto inline-flex w-full items-center justify-center rounded-full py-4 pt-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500",
          "mt-10", featured ? "bg-gold text-woodland hover:bg-gold-soft" : "border border-forest/30 text-forest hover:bg-forest hover:text-ivory")}>
        <Mail className="mr-2 h-4 w-4" strokeWidth={1.6} aria-hidden />
        Request this package
      </a>
    </div>
  );
}
