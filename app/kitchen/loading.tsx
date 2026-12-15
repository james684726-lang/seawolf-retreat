import { CardSkeleton, PageLoading } from "@/components/ui/Skeleton";
export default function Loading() {
  return (
    <PageLoading>
      <div className="grid gap-8 md:grid-cols-3">{[0, 1, 2].map((i) => <CardSkeleton key={i} />)}</div>
    </PageLoading>
  );
}
