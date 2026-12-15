"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { displayTitle, shortThumbnail, shortThumbnailFallback, type YouTubeShort } from "@/data/youtube-shorts";
import { cn, motionTokens } from "@/lib/utils";
import { OakSprig } from "@/components/shared/Botanical";

type Props = { short: YouTubeShort; index: number; onPlay: (index: number) => void };

/**
 * Vertical 9:16 Short card. Shows a shimmer skeleton until the thumbnail loads,
 * falls back to YouTube's second CDN, then to a branded panel if both fail.
 */
export default function ShortsVideoCard({ short, index, onPlay }: Props) {
  const [src, setSrc] = useState(shortThumbnail(short.id));
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = displayTitle(short.title);

  const handleError = () => {
    if (src !== shortThumbnailFallback(short.id)) setSrc(shortThumbnailFallback(short.id));
    else setFailed(true);
  };

  return (
    <motion.button
      type="button"
      onClick={() => onPlay(index)}
      aria-label={`Play YouTube Short: ${title}`}
      className="group relative block w-full overflow-hidden rounded-[1.25rem] bg-forest text-left shadow-[0_24px_50px_-28px_rgba(16,42,32,0.65)] ring-1 ring-forest/10 transition-shadow duration-500 hover:shadow-[0_36px_70px_-30px_rgba(16,42,32,0.8)] hover:ring-gold/60 focus-visible:ring-2 focus-visible:ring-gold"
      style={{ aspectRatio: "9 / 16" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.5, ease: motionTokens.ease }}
    >
      {/* Skeleton */}
      {!loaded && !failed && <span aria-hidden className="skeleton-dark absolute inset-0 !bg-forest" />}

      {/* Thumbnail */}
      {!failed ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          loading="lazy"
          sizes="(min-width:1024px) 24vw, (min-width:640px) 46vw, 74vw"
          onLoad={() => setLoaded(true)}
          onError={handleError}
          className={cn(
            "object-cover transition-[opacity,transform] duration-[1.1s] ease-retreat group-hover:scale-[1.06]",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      ) : (
        <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-forest to-woodland">
          <OakSprig className="w-[140%] -rotate-[20deg] opacity-20" />
        </span>
      )}

      {/* Gradients */}
      <span aria-hidden className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-woodland/60 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-woodland/95 via-woodland/50 to-transparent" />

      {/* Top row */}
      <span className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
        <span className="font-serif text-lg italic text-gold-soft">{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded-full bg-ivory/15 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-ivory backdrop-blur-md">Shorts</span>
      </span>

      {/* Play */}
      <span aria-hidden className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-ivory/40 transition-all duration-700 ease-retreat group-hover:scale-125 group-hover:border-gold/70 group-hover:opacity-0" />
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory/90 text-forest shadow-xl backdrop-blur transition-all duration-500 ease-retreat group-hover:scale-110 group-hover:bg-gold">
          <Play className="h-5 w-5 translate-x-[2px] fill-current" strokeWidth={1} />
        </span>
      </span>

      {/* Title */}
      <span className="absolute inset-x-0 bottom-0 p-5">
        <span className="mb-3 block h-px w-8 bg-gold transition-all duration-700 ease-retreat group-hover:w-14" aria-hidden />
        <span className="block font-serif text-[1.35rem] leading-tight text-ivory">{title}</span>
      </span>
    </motion.button>
  );
}
