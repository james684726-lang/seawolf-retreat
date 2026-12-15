import { Film } from "lucide-react";
import type { VideoPage } from "@/data/videos";
import { cn } from "@/lib/utils";

export default function VideoEmptyState({ status, tone = "light" }: { status: VideoPage["status"]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  const copy = {
    "not-configured": { title: "Our retreat in motion — coming soon", text: "Videos from the property will appear here as soon as our channel is live." },
    error: { title: "Videos are taking a breather", text: "We couldn't load our videos just now. Please check back shortly." },
    ok: { title: "No videos yet", text: "New videos from the retreat will appear here soon." },
  }[status];
  return (
    <div className={cn("relative overflow-hidden rounded-sm border px-8 py-16 text-center", dark ? "border-ivory/10 bg-white/[0.03]" : "border-forest/10 bg-cream")}>
      <div className="mx-auto mb-10 grid max-w-3xl grid-cols-3 gap-4 opacity-60" aria-hidden>
        {[0, 1, 2].map((i) => (
          <div key={i} className={cn("aspect-video rounded-sm", dark ? "bg-white/5" : "bg-forest/5")} />
        ))}
      </div>
      <span className={cn("mx-auto flex h-14 w-14 items-center justify-center rounded-full border", dark ? "border-gold/40 text-gold-soft" : "border-forest/20 text-forest")}>
        <Film className="h-6 w-6" strokeWidth={1.3} aria-hidden />
      </span>
      <p className={cn("mt-6 font-serif text-3xl", dark ? "text-ivory" : "text-forest")}>{copy.title}</p>
      <p className={cn("mx-auto mt-3 max-w-md text-sm", dark ? "text-cream/60" : "text-ink/60")}>{copy.text}</p>
    </div>
  );
}
