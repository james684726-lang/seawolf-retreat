"use client";
import { MotionConfig } from "framer-motion";
import { motionTokens } from "@/lib/utils";

/** Respects the user's prefers-reduced-motion setting for every Framer Motion animation. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease: motionTokens.ease, duration: motionTokens.durations.base }}>
      {children}
    </MotionConfig>
  );
}
