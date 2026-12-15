"use client";
import { motion, type HTMLMotionProps } from "framer-motion";
import { motionTokens } from "@/lib/utils";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  y?: number;
  x?: number;
  amount?: number;
};

/** Scroll-triggered entrance. Wrap any block to have it rise gently into view. */
export default function Reveal({ delay = 0, y = 28, x = 0, amount = 0.25, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: motionTokens.durations.base, ease: motionTokens.ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
