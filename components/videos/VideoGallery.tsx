"use client";
import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import type { Video, VideoPage } from "@/data/videos";
import { cn, motionTokens } from "@/lib/utils";
import { VideoCardSkeleton } from "@/components/ui/Skeleton";
import VideoCard from "./VideoCard";
import VideoModal from "./VideoModal";
import VideoEmptyState from "./VideoEmptyState";

/**
 * Reusable YouTube gallery.
 * - Receives the first page from the server (no client-side API key).
 * - "Load more" pages through /api/videos using YouTube's pageToken.
 * - Iframes are only mounted inside the modal when a visitor presses play.
 */
export default function VideoGallery({ initial, tone = "light", allowLoadMore = true, featureFirst = false }: {
  initial: VideoPage; tone?: "light" | "dark"; allowLoadMore?: boolean; featureFirst?: boolean;
}) {
  const [videos, setVideos] = useState<Video[]>(initial.videos);
  const [token, setToken] = useState<string | null>(initial.nextPageToken);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState<Video | null>(null);
  const close = useCallback(() => setActive(null), []);

  async function loadMore() {
    if (!token) return;
    setLoading(true); setError(null);
    try {
      const res = await fetch(`/api/videos?pageToken=${encodeURIComponent(token)}`);
      const page = (await res.json()) as VideoPage;
      if (page.status !== "ok") throw new Error(page.message);
      setVideos((v) => [...v, ...page.videos.filter((n) => !v.some((o) => o.id === n.id))]);
      setToken(page.nextPageToken);
    } catch {
      setError("More videos couldn't be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (initial.status !== "ok" || videos.length === 0) {
    return <VideoEmptyState status={initial.status} tone={tone} />;
  }

  return (
    <>
      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence initial={false}>
          {videos.map((v, i) => (
            <motion.li key={v.id} layout
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: motionTokens.ease, delay: (i % 3) * 0.06 }}
              className={cn(featureFirst && i === 0 && "sm:col-span-2 lg:col-span-2 lg:row-span-2")}>
              <VideoCard video={v} onPlay={setActive} tone={tone} featured={featureFirst && i === 0} />
            </motion.li>
          ))}
          {loading && Array.from({ length: 3 }).map((_, i) => (
            <li key={`sk-${i}`}><VideoCardSkeleton dark={tone === "dark"} /></li>
          ))}
        </AnimatePresence>
      </ul>

      {initial.source === "feed" && initial.message && (
        <p className={cn("mt-10 text-center text-xs", tone === "dark" ? "text-cream/40" : "text-ink/45")}>{initial.message}</p>
      )}

      {allowLoadMore && token && (
        <div className="mt-14 flex flex-col items-center gap-3">
          <button type="button" onClick={loadMore} disabled={loading}
            className={cn("inline-flex items-center gap-3 rounded-full border px-8 py-4 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-all duration-500 disabled:opacity-60",
              tone === "dark" ? "border-ivory/30 text-ivory hover:border-gold hover:text-gold-soft" : "border-forest/30 text-forest hover:bg-forest hover:text-ivory")}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
            {loading ? "Loading" : "Load more videos"}
          </button>
          {error && <p role="alert" className="text-sm text-earth">{error}</p>}
        </div>
      )}

      <VideoModal video={active} onClose={close} />
    </>
  );
}
