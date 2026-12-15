"use client";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Video } from "@/data/videos";
import { formatDate, motionTokens } from "@/lib/utils";

/** Official YouTube embed (privacy-enhanced domain). The iframe is only created when a video is opened. */
export default function VideoModal({ video, onClose }: { video: Video | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!video) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lastFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); lastFocus?.focus(); };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-10"
          role="dialog" aria-modal="true" aria-label={video.title}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
          <button type="button" className="absolute inset-0 bg-woodland/92 backdrop-blur-sm" onClick={onClose} aria-label="Close video" tabIndex={-1} />
          <motion.div className="relative w-full max-w-6xl"
            initial={{ opacity: 0, y: 30, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.55, ease: motionTokens.ease }}>
            <div className="mb-4 flex items-start justify-between gap-6 text-ivory">
              <div>
                <p className="font-serif text-2xl md:text-3xl">{video.title}</p>
                {formatDate(video.publishedAt) && <p className="mt-1 text-xs uppercase tracking-[0.18em] text-cream/50">{formatDate(video.publishedAt)}</p>}
              </div>
              <button ref={closeRef} type="button" onClick={onClose} aria-label="Close video"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ivory/30 transition-colors hover:border-gold hover:text-gold-soft">
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
              </button>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-sm bg-black shadow-2xl">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
