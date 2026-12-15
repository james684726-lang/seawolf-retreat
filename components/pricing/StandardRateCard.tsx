import { Clock, Mail, Sun } from "lucide-react";
import { planMailto } from "@/lib/mailto";
import { formatPrice, type standardRates } from "@/data/pricing";
import { cn } from "@/lib/utils";

type Rate = (typeof standardRates)[number];

export default function StandardRateCard({ rate, dark }: { rate: Rate; dark?: boolean }) {
  const I = rate.id === "full" ? Sun : Clock;
  return (
    <div className={cn("group relative flex h-full flex-col overflow-hidden p-10 transition-transform duration-700 ease-retreat hover:-translate-y-1 md:p-12",
      dark ? "bg-forest text-ivory" : "border border-forest/15 bg-ivory")}>
      <div className="flex items-center justify-between">
        <p className={cn("eyebrow", dark ? "text-gold-soft" : "text-earth")}>{rate.name}</p>
        <I className={cn("h-6 w-6", dark ? "text-gold" : "text-gold")} strokeWidth={1.3} aria-hidden />
      </div>
      <p className={cn("mt-10 flex items-start font-serif leading-none", dark ? "text-ivory" : "text-forest")}>
        <span className="mr-1 mt-3 text-4xl">$</span>
        <span className="text-[6.5rem] leading-[0.9]">{formatPrice(rate.price).slice(1)}</span>
      </p>
      <p className={cn("mt-3 text-sm uppercase tracking-[0.16em]", dark ? "text-cream/60" : "text-ink/55")}>{rate.unit}</p>
      <p className={cn("mt-8 border-t pt-6 leading-relaxed", dark ? "border-ivory/15 text-cream/75" : "border-forest/10 text-ink/70")}>{rate.detail}</p>
      <a
        href={planMailto({ name: `${rate.name} Daycare`, price: rate.price, details: [`${rate.unit}`, rate.detail, "Monday–Friday, 7:30 AM – 6:00 PM"] })}
        className={cn("mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-500",
          dark ? "bg-gold text-woodland hover:bg-gold-soft" : "border border-forest/30 text-forest hover:bg-forest hover:text-ivory")}
      >
        <Mail className="h-4 w-4" strokeWidth={1.6} aria-hidden />
        Request {rate.name.toLowerCase()}
      </a>
    </div>
  );
}
