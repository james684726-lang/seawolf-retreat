export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatDate(iso: string | null | undefined) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

/** Shared easing + durations so every animation feels like one brand. */
export const motionTokens = {
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  durations: { fast: 0.35, base: 0.7, slow: 1.1 },
  stagger: 0.08,
};
