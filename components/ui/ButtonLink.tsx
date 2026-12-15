import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "gold" | "forest" | "outline-light" | "outline-dark" | "text";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-woodland hover:bg-gold-soft",
  forest: "bg-forest text-ivory hover:bg-woodland",
  "outline-light": "border border-ivory/40 text-ivory hover:border-gold hover:text-gold-soft backdrop-blur-sm",
  "outline-dark": "border border-forest/30 text-forest hover:border-forest hover:bg-forest hover:text-ivory",
  text: "px-0 py-1 text-forest",
};

export default function ButtonLink({
  href, children, variant = "gold", className, arrow = true, external,
}: {
  href: string; children: React.ReactNode; variant?: Variant; className?: string; arrow?: boolean; external?: boolean;
}) {
  const cls = cn(
    "group inline-flex items-center justify-center gap-3 rounded-full text-[0.78rem] font-semibold uppercase tracking-[0.16em]",
    "transition-all duration-500 ease-retreat active:scale-[0.98]",
    variant !== "text" && "px-7 py-4",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span className={cn(variant === "text" && "link-underline")}>{children}</span>
      {arrow && <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-500 ease-retreat group-hover:translate-x-1" strokeWidth={1.6} />}
    </>
  );
  if (external || href.startsWith("tel:") || href.startsWith("mailto:")) {
    const newTab = href.startsWith("http");
    return <a href={href} className={cls} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>;
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}
