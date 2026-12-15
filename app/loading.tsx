import { CardSkeleton, PageLoading, TextSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <PageLoading tall label="Loading Sea Wolf Retreat">
      <div className="grid gap-12 lg:grid-cols-2">
        <TextSkeleton lines={5} />
        <CardSkeleton />
      </div>
    </PageLoading>
  );
}
