import { cn } from "@/lib/utils";
import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  size?: "lg" | "md";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", tone = "light", as = "h2", size = "lg", className }: Props) {
  const H = as;
  const dark = tone === "dark";
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Eyebrow tone={dark ? "light" : "gold"} className={cn("mb-5", align === "center" && "justify-center")}>
          {eyebrow}
        </Eyebrow>
      )}
      <H className={cn(size === "lg" ? "text-display-lg" : "text-display-md", dark && "text-ivory")}>{title}</H>
      {intro && (
        <div className={cn("mt-6 text-base leading-relaxed md:text-lg", dark ? "text-cream/75" : "text-ink/70", align === "center" && "mx-auto max-w-2xl")}>
          {intro}
        </div>
      )}
    </Reveal>
  );
}
