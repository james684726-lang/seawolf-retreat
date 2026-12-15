"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { retreatAreas } from "@/data/retreat";
import { cn, motionTokens } from "@/lib/utils";
import ImagePlaceholder from "@/components/shared/ImagePlaceholder";
import StatusBadge from "@/components/shared/StatusBadge";
import PhotoLabel from "@/components/shared/PhotoLabel";

/** Interactive index: hover or focus an area to preview it, click to jump to its chapter. */
export default function RetreatExplorer() {
  const [active, setActive] = useState(0);
  const area = retreatAreas[active];
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <ol className="lg:col-span-5" aria-label="Areas of the retreat">
        {retreatAreas.map((a, i) => (
          <li key={a.slug} className="border-b border-forest/10 first:border-t">
            <a href={`#${a.slug}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group flex items-center gap-5 py-5">
              <span className={cn("w-8 font-serif text-lg italic transition-colors", active === i ? "text-gold" : "text-ink/35")}>{a.number}</span>
              <span className={cn("flex-1 font-serif text-3xl transition-all duration-500 ease-retreat md:text-4xl", active === i ? "translate-x-2 text-forest" : "text-forest/55")}>
                {a.name}
              </span>
              {a.status !== "open" && <span className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-earth sm:inline">Coming soon</span>}
              <ArrowDownRight className={cn("h-5 w-5 transition-all duration-500", active === i ? "text-gold opacity-100" : "opacity-0")} strokeWidth={1.4} aria-hidden />
            </a>
          </li>
        ))}
      </ol>
      <div className="relative hidden lg:col-span-7 lg:block">
        <div className="sticky top-28 aspect-[4/3] overflow-hidden rounded-sm bg-forest">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={area.slug} className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: motionTokens.ease }}>
              {area.image ? (
                <Image src={area.image.src} alt={area.image.alt} fill sizes="55vw" className="object-cover" />
              ) : (
                <ImagePlaceholder icon={area.icon} label={area.imageNeeded} />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-woodland/90 to-transparent p-8 pt-24 text-ivory">
                <div className="flex items-center gap-3">
                  {area.image && <PhotoLabel kind={area.image.kind} />}
                  {area.statusNote && <StatusBadge>{area.statusNote}</StatusBadge>}
                </div>
                <p className="mt-4 max-w-lg text-lg text-cream/85">{area.summary}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
