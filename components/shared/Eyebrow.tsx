import { cn } from "@/lib/utils";

export default function Eyebrow({ children, tone = "gold", className, line = true }: {
  children: React.ReactNode; tone?: "gold" | "sage" | "light" | "forest"; className?: string; line?: boolean;
}) {
  const color = { gold: "text-gold", sage: "text-sage", light: "text-gold-soft", forest: "text-forest" }[tone];
  return (
    <p className={cn("eyebrow flex items-center gap-3", color, className)}>
      {line && <span aria-hidden className="h-px w-8 bg-current opacity-70" />}
      {children}
    </p>
  );
}
