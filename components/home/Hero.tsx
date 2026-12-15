"use client";
import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { motionTokens } from "@/lib/utils";
import ButtonLink from "@/components/ui/ButtonLink";
import Crest from "@/components/shared/Crest";

const line = {
  hidden: { opacity: 0, y: "60%" },
  show: (i: number) => ({ opacity: 1, y: "0%", transition: { duration: 1.1, ease: motionTokens.ease, delay: 0.25 + i * 0.16 } }),
};
const fade = {
  hidden: { opacity: 0, y: 18 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: motionTokens.ease, delay: d } }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-woodland text-ivory">
      <motion.div className="absolute inset-0 -z-20" style={{ y: imgY }}>
        <motion.div className="relative h-[115%] w-full"
          initial={{ scale: 1.18 }} animate={{ scale: 1.04 }} transition={{ duration: 3.2, ease: motionTokens.ease }}>
          <Image src={images.meadowSunrise.src} alt={images.meadowSunrise.alt} fill priority sizes="100vw"
            className="object-cover object-[60%_center]" />
        </motion.div>
      </motion.div>
      {/* Deep natural overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-woodland via-woodland/25 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-woodland/70 via-woodland/10 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-woodland/40 md:hidden" />
      <div className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-woodland/70 to-transparent" />

      <motion.div style={{ y: textY, opacity: fadeOut }} className="container relative max-w-8xl pb-24 pt-40 md:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <motion.p variants={fade} initial="hidden" animate="show" custom={0.1}
              className="eyebrow mb-8 flex items-center gap-3 text-gold-soft">
              <span className="h-px w-10 bg-gold" aria-hidden /> Boutique canine retreat · Hastings, Florida
            </motion.p>
            <h1 className="text-display-xl text-ivory">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span className="block" variants={line} initial="hidden" animate="show" custom={0}>A little closer to nature.</motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span className="block italic text-gold-soft" variants={line} initial="hidden" animate="show" custom={1}>
                  A little further from ordinary.
                </motion.span>
              </span>
            </h1>
            <motion.p variants={fade} initial="hidden" animate="show" custom={0.75}
              className="mt-8 max-w-xl text-lg leading-relaxed text-cream/85 md:text-xl">
              Discover a thoughtfully designed canine retreat where natural exploration, meaningful companionship and moments of relaxation come together.
            </motion.p>
            <motion.div variants={fade} initial="hidden" animate="show" custom={0.95} className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/explore" variant="gold">Explore the Retreat</ButtonLink>
              <ButtonLink href="/contact" variant="outline-light">Enroll Your Dog</ButtonLink>
            </motion.div>
          </div>

          {/* Crest medallion with rotating tagline ring */}
          <motion.div variants={fade} initial="hidden" animate="show" custom={1.1}
            className="relative mx-auto hidden h-56 w-56 lg:col-span-3 lg:mr-0 lg:block">
            <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full text-gold-soft"
              animate={{ rotate: 360 }} transition={{ duration: 60, ease: "linear", repeat: Infinity }} aria-hidden>
              <defs><path id="ring" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" /></defs>
              <text fontSize="10.5" letterSpacing="4.2" fill="currentColor" style={{ fontFamily: "var(--font-sans)", fontWeight: 600, textTransform: "uppercase" }}>
                <textPath href="#ring">{site.secondaryTagline} · Sea Wolf Retreat ·</textPath>
              </text>
            </motion.svg>
            <div className="absolute inset-[18%] flex items-center justify-center">
              <Crest size={150} priority />
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a href="#intro" aria-label="Scroll to introduction"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-cream/60 md:flex">
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-cream/20">
          <motion.span className="absolute inset-x-0 top-0 h-1/2 bg-gold"
            animate={{ y: ["-100%", "200%"] }} transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }} />
        </span>
      </motion.a>
    </section>
  );
}
