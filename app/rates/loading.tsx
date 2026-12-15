import { PageLoading, PricingCardSkeleton } from "@/components/ui/Skeleton";
export default function Loading() {
  return (
    <PageLoading label="Loading rates">
      <div className="grid gap-6 lg:grid-cols-3">{[0, 1, 2].map((i) => <PricingCardSkeleton key={i} />)}</div>
    </PageLoading>
  );
}
