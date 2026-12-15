"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import { displayTitle, shortEmbedUrl, youtubeShorts } from "@/data/youtube-shorts";
import { cn, motionTokens } from "@/lib/utils";

type Props = { index: number | null; onClose: () => void; onNavigate: (index: number) => void };

/**
 * Vertical (9:16) modal player. The iframe only exists while the modal is open,
 * so closing it removes the player and stops playback.
 */
export default function ShortsVideoModal({ index, onClose, onNavigate }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const short = open ? youtubeShorts[index] : null;
  const total = youtubeShorts.length;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    const lastFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.body.style.overflow = prevOverflow; lastFocus?.focus(); };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && index! < total - 1) onNavigate(index! + 1);
      if (e.key === "ArrowLeft" && index! > 0) onNavigate(index! - 1);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, index, total, onClose, onNavigate]);

  const navBtn = "flex h-12 w-12 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold-soft disabled:pointer-events-none disabled:opacity-25";

  return (
    <AnimatePresence>
      {short && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center px-4 py-6"
          role="dialog" aria-modal="true" aria-label={`YouTube Short: ${displayTitle(short.title)}`}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}
        >
          <button type="button" tabIndex={-1} aria-label="Close video" onClick={onClose}
            className="absolute inset-0 bg-woodland/95 backdrop-blur-md" />

          <div className="relative flex items-center gap-6">
            <button type="button" className={cn(navBtn, "hidden md:flex")} onClick={() => onNavigate(index! - 1)} disabled={index === 0} aria-label="Previous Short">
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <motion.div
              key={short.id}
              className="relative w-[min(88vw,calc((100svh-15rem)*9/16))] md:w-[min(60vw,calc((100svh-10rem)*9/16))]"
              initial={{ opacity: 0, y: 24, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.5, ease: motionTokens.ease }}
            >
              <div className="mb-3 flex items-center justify-between gap-4 text-ivory">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                  Short {String(index! + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
                </p>
                <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-gold hover:text-gold-soft">
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </button>
              </div>
              <div className="relative overflow-hidden rounded-[1.25rem] bg-black shadow-2xl ring-1 ring-gold/20" style={{ aspectRatio: "9 / 16" }}>
                <iframe
                  className="absolute inset-0 h-full w-full"
                  src={shortEmbedUrl(short.id)}
                  title={displayTitle(short.title)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4">
                <p className="font-serif text-xl leading-snug text-ivory">{displayTitle(short.title)}</p>
                <a href={short.url} target="_blank" rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream/70 hover:text-gold-soft">
                  YouTube <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                </a>
              </div>
              {/* Mobile prev/next */}
              <div className="mt-4 flex justify-center gap-4 md:hidden">
                <button type="button" className={navBtn} onClick={() => onNavigate(index! - 1)} disabled={index === 0} aria-label="Previous Short"><ChevronLeft className="h-5 w-5" strokeWidth={1.5} /></button>
                <button type="button" className={navBtn} onClick={() => onNavigate(index! + 1)} disabled={index === total - 1} aria-label="Next Short"><ChevronRight className="h-5 w-5" strokeWidth={1.5} /></button>
              </div>
            </motion.div>

            <button type="button" className={cn(navBtn, "hidden md:flex")} onClick={() => onNavigate(index! + 1)} disabled={index === total - 1} aria-label="Next Short">
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
