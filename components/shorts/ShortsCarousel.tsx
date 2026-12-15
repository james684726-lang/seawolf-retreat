"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { youtubeShorts } from "@/data/youtube-shorts";
import { cn, motionTokens } from "@/lib/utils";
import ShortsVideoCard from "./ShortsVideoCard";
import ShortsVideoModal from "./ShortsVideoModal";

/**
 * Native scroll-snap carousel: touch/trackpad swipe for free, working arrows with
 * disabled states, keyboard arrows when focused, and a scroll progress rail.
 */
export default function ShortsCarousel() {
  const trackRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(0.25);
  const [active, setActive] = useState<number | null>(null);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
    setProgress(max > 0 ? el.scrollLeft / max : 1);
    setVisible(Math.min(1, el.clientWidth / el.scrollWidth));
  }, []);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [update]);

  const step = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("li");
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const amount = card ? card.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  };

  const arrow = "flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 ease-retreat disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div>
      <ul
        ref={trackRef}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-label="YouTube Shorts — use arrow keys to scroll"
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-6 pt-2 outline-none focus-visible:ring-2 focus-visible:ring-gold/50 md:-mx-8 md:gap-6 md:scroll-px-8 md:px-8 xl:-mx-12 xl:scroll-px-12 xl:px-12"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {youtubeShorts.map((s, i) => (
          <motion.li
            key={s.id}
            className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[23.5%]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: motionTokens.ease, delay: i * 0.08 }}
          >
            <ShortsVideoCard short={s} index={i} onPlay={setActive} />
          </motion.li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-6">
        <div className="relative h-px flex-1 bg-forest/15" aria-hidden>
          <div
            className="absolute inset-y-0 -top-px h-[3px] rounded-full bg-gold transition-[left] duration-300"
            style={{ width: `${visible * 100}%`, left: `${progress * (1 - visible) * 100}%` }}
          />
        </div>
        <div className="flex gap-3">
          <button type="button" onClick={() => step(-1)} disabled={!canPrev} aria-label="Previous Shorts"
            className={cn(arrow, "border-forest/25 text-forest enabled:hover:border-forest enabled:hover:bg-forest enabled:hover:text-ivory")}>
            <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <button type="button" onClick={() => step(1)} disabled={!canNext} aria-label="Next Shorts"
            className={cn(arrow, "border-forest/25 text-forest enabled:hover:border-forest enabled:hover:bg-forest enabled:hover:text-ivory")}>
            <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <ShortsVideoModal index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </div>
  );
}
