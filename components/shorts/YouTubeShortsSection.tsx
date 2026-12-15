import { ArrowUpRight } from "lucide-react";
import { youtubeChannel } from "@/data/youtube-shorts";
import Reveal from "@/components/shared/Reveal";
import Eyebrow from "@/components/shared/Eyebrow";
import SocialIcon from "@/components/shared/SocialIcon";
import { OakSprig } from "@/components/shared/Botanical";
import ShortsCarousel from "./ShortsCarousel";

export default function YouTubeShortsSection() {
  return (
    <section className="section-y relative overflow-hidden bg-cream" aria-labelledby="shorts-heading">
      <OakSprig className="pointer-events-none absolute -right-24 top-10 w-[36rem] rotate-[8deg] opacity-25" />
      <div className="container relative max-w-8xl">
        <div className="mb-14 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal><Eyebrow className="mb-6">Follow our journey</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 id="shorts-heading" className="text-display-lg">
                Life at <em className="text-moss">Sea Wolf Retreat</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/70">
                A glimpse into the adventures, special moments and everyday experiences that make Sea Wolf Retreat unique.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="lg:col-span-5 lg:justify-self-end">
            <div className="flex items-center gap-5">
              <a
                href={youtubeChannel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-forest px-7 py-4 text-[0.78rem] font-semibold uppercase tracking-[0.16em] text-ivory transition-all duration-500 ease-retreat hover:bg-woodland active:scale-[0.98]"
              >
                <SocialIcon id="youtube" className="h-5 w-5 text-gold-soft" />
                Follow Us on YouTube
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.6} aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <span className="hidden font-serif text-lg italic text-earth sm:inline">{youtubeChannel.handle}</span>
            </div>
          </Reveal>
        </div>
        <ShortsCarousel />
      </div>
    </section>
  );
}
