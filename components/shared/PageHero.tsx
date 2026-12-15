"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import type { SiteImage } from "@/data/images";
import { cn, motionTokens } from "@/lib/utils";
import Eyebrow from "./Eyebrow";
import { OakSprig } from "./Botanical";
import PhotoLabel from "./PhotoLabel";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  image?: SiteImage;
  children?: React.ReactNode;
  align?: "left" | "center";
  imagePosition?: string;
  compact?: boolean;
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, ease: motionTokens.ease, delay: 0.15 + i * 0.12 } }),
};

/** Shared hero for inner pages — dark, cinematic, with optional property photograph. */
export default function PageHero({ eyebrow, title, intro, image, children, align = "left", imagePosition = "center", compact }: Props) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-woodland text-ivory", compact ? "pb-20 pt-40 md:pb-24 md:pt-48" : "pb-24 pt-44 md:pb-32 md:pt-56")}>
      {image ? (
        <>
          <motion.div
            className="absolute inset-0 -z-20"
            initial={{ scale: 1.12 }}
            animate={{ scale: 1.02 }}
            transition={{ duration: 2.4, ease: motionTokens.ease }}
          >
            <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover" style={{ objectPosition: imagePosition }} />
          </motion.div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-woodland/80 via-woodland/55 to-woodland/90" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-woodland/70 to-transparent" />
          <PhotoLabel kind={image.kind} className="absolute bottom-6 right-6 hidden md:inline-flex" />
        </>
      ) : (
        <>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgb(var(--c-forest))_0%,rgb(var(--c-woodland))_60%)]" />
          <OakSprig className="absolute -right-10 top-28 -z-10 w-[34rem] rotate-[-8deg] opacity-20" />
        </>
      )}
      <div className={cn("container max-w-8xl", align === "center" && "text-center")}>
        <div className={cn("max-w-4xl", align === "center" && "mx-auto")}>
          <motion.div variants={item} initial="hidden" animate="show" custom={0}>
            <Eyebrow tone="light" className={cn("mb-6", align === "center" && "justify-center")}>{eyebrow}</Eyebrow>
          </motion.div>
          <motion.h1 variants={item} initial="hidden" animate="show" custom={1} className="text-display-xl text-ivory">
            {title}
          </motion.h1>
          {intro && (
            <motion.div variants={item} initial="hidden" animate="show" custom={2}
              className={cn("mt-8 max-w-2xl text-lg leading-relaxed text-cream/80 md:text-xl", align === "center" && "mx-auto")}>
              {intro}
            </motion.div>
          )}
          {children && (
            <motion.div variants={item} initial="hidden" animate="show" custom={3}
              className={cn("mt-10 flex flex-wrap gap-4", align === "center" && "justify-center")}>
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
