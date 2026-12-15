import { cn } from "@/lib/utils";

/** Shimmering skeleton primitives — branded, never a white flash. */
export function Skeleton({ className, dark }: { className?: string; dark?: boolean }) {
  return <div aria-hidden className={cn(dark ? "skeleton-dark" : "skeleton", "rounded-sm", className)} />;
}

export function TextSkeleton({ lines = 3, className, dark }: { lines?: number; className?: string; dark?: boolean }) {
  return (
    <div className={cn("space-y-3", className)} aria-hidden>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} dark={dark} className={cn("h-3", i === lines - 1 ? "w-3/5" : "w-full")} />
      ))}
    </div>
  );
}

export function CardSkeleton({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <div className={cn("space-y-5", className)} aria-hidden>
      <Skeleton dark={dark} className="aspect-[4/3] w-full" />
      <Skeleton dark={dark} className="h-6 w-2/3" />
      <TextSkeleton dark={dark} lines={2} />
    </div>
  );
}

export function PricingCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-6 border border-forest/10 p-8", className)} aria-hidden>
      <Skeleton className="h-3 w-24" />
      <Skeleton className="h-16 w-32" />
      <TextSkeleton lines={3} />
      <Skeleton className="h-12 w-full rounded-full" />
    </div>
  );
}

export function VideoCardSkeleton({ dark }: { dark?: boolean }) {
  return (
    <div className="space-y-4" aria-hidden>
      <Skeleton dark={dark} className="aspect-video w-full" />
      <Skeleton dark={dark} className="h-5 w-4/5" />
      <Skeleton dark={dark} className="h-3 w-1/3" />
    </div>
  );
}

export function GallerySkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-3" aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className={cn("w-full", i % 3 === 0 ? "aspect-[3/4] md:row-span-2 md:aspect-auto" : "aspect-[4/3]")} />
      ))}
    </div>
  );
}

/** Dark hero skeleton shared by every route's loading.tsx. */
export function HeroSkeleton({ tall }: { tall?: boolean }) {
  return (
    <section className={cn("relative overflow-hidden bg-woodland", tall ? "min-h-[100svh]" : "min-h-[62vh]")} aria-hidden>
      <div className="skeleton-dark absolute inset-0 !bg-forest/60" />
      <div className={cn("container relative max-w-8xl", tall ? "pt-[46vh]" : "pt-56")}>
        <Skeleton dark className="h-3 w-48" />
        <Skeleton dark className="mt-8 h-14 w-[min(48rem,90%)]" />
        <Skeleton dark className="mt-4 h-14 w-[min(36rem,75%)]" />
        <Skeleton dark className="mt-8 h-4 w-[min(30rem,80%)]" />
        {tall && (
          <div className="mt-10 flex gap-4">
            <Skeleton dark className="h-14 w-52 rounded-full" />
            <Skeleton dark className="h-14 w-44 rounded-full" />
          </div>
        )}
      </div>
    </section>
  );
}

export function PageLoading({ children, tall, label = "Loading" }: { children?: React.ReactNode; tall?: boolean; label?: string }) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}…</span>
      <HeroSkeleton tall={tall} />
      <div className="container max-w-8xl section-y">{children}</div>
    </div>
  );
}
