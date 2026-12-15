import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { RetreatArea } from "@/data/retreat";
import { cn } from "@/lib/utils";
import { GhostNumber, OakSprig } from "@/components/shared/Botanical";
import PhotoLabel from "@/components/shared/PhotoLabel";
import StatusBadge from "@/components/shared/StatusBadge";
import Icon from "@/components/shared/Icon";

export default function RetreatCard({ area, className, tall }: { area: RetreatArea; className?: string; tall?: boolean }) {
  const future = area.status === "coming-soon";
  return (
    <Link
      href={`/explore#${area.slug}`}
      className={cn("group relative block h-full overflow-hidden bg-forest text-ivory", tall ? "min-h-[30rem]" : "min-h-[22rem]", className)}
      aria-label={`${area.name}${area.statusNote ? ` — ${area.statusNote}` : ""}. Discover more`}
    >
      <div className="absolute inset-0 transition-transform duration-[1.4s] ease-retreat group-hover:scale-[1.06]">
        {area.image ? (
          <Image src={area.image.src} alt={area.image.alt} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover" />
        ) : (
          <div className={cn("absolute inset-0", future ? "bg-gradient-to-br from-woodland to-forest/80" : "bg-gradient-to-br from-forest to-moss/90")}>
            <OakSprig className="absolute -right-8 top-10 w-[120%] rotate-[-18deg] opacity-[0.13]" />
            <GhostNumber n={area.number} className="absolute -bottom-6 right-4 text-[9rem]" />
          </div>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-woodland via-woodland/40 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />

      <div className="relative flex h-full flex-col justify-between p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="font-serif text-lg italic text-gold-soft">{area.number}</span>
          {area.statusNote && <StatusBadge tone={area.status === "partial" ? "dark" : "gold"}>{area.status === "partial" ? "Splash area · Coming Soon" : "Coming Soon"}</StatusBadge>}
        </div>
        <div>
          {area.image && area.image.kind !== "photo" && <PhotoLabel kind={area.image.kind} className="mb-4" />}
          <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold-soft transition-colors duration-500 group-hover:bg-gold group-hover:text-woodland">
            <Icon name={area.icon} className="h-5 w-5" />
          </span>
          <h3 className="font-serif text-3xl text-ivory md:text-[2.2rem]">{area.name}</h3>
          <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-soft/90">{area.epithet}</p>
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-retreat md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr]">
            <p className="overflow-hidden text-sm leading-relaxed text-cream/80">
              <span className="block pt-3">{area.summary}</span>
            </p>
          </div>
          <span className="mt-5 inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-ivory">
            <span className="link-underline">Discover more</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
          </span>
        </div>
      </div>
    </Link>
  );
}
