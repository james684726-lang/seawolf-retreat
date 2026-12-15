"use client";
import Image from "next/image";
import { Play } from "lucide-react";
import type { Video } from "@/data/videos";
import { cn, formatDate } from "@/lib/utils";

export default function VideoCard({ video, onPlay, tone = "light", featured }: {
  video: Video; onPlay: (v: Video) => void; tone?: "light" | "dark"; featured?: boolean;
}) {
  const date = formatDate(video.publishedAt);
  const dark = tone === "dark";
  return (
    <button type="button" onClick={() => onPlay(video)} className="group block w-full text-left" aria-label={`Play video: ${video.title}`}>
      <div className={cn("relative aspect-video overflow-hidden rounded-sm", dark ? "bg-forest" : "bg-cream")}>
        <Image src={video.thumbnail} alt="" fill loading="lazy" sizes={featured ? "(min-width:1024px) 66vw, 100vw" : "(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-[1.2s] ease-retreat group-hover:scale-105" />
        <div className="absolute inset-0 bg-woodland/25 transition-colors duration-500 group-hover:bg-woodland/45" />
        <span className={cn("absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ivory/90 text-forest shadow-xl backdrop-blur transition-all duration-500 ease-retreat group-hover:scale-110 group-hover:bg-gold",
          featured ? "h-20 w-20" : "h-14 w-14")}>
          <Play className={cn("translate-x-[2px] fill-current", featured ? "h-7 w-7" : "h-5 w-5")} strokeWidth={1} aria-hidden />
        </span>
      </div>
      <h3 className={cn("mt-4 font-serif leading-snug transition-colors", featured ? "text-3xl" : "text-xl", dark ? "text-ivory group-hover:text-gold-soft" : "text-forest group-hover:text-moss")}>
        {video.title}
      </h3>
      {date && <p className={cn("mt-1 text-xs uppercase tracking-[0.16em]", dark ? "text-cream/50" : "text-ink/50")}>{date}</p>}
    </button>
  );
}
