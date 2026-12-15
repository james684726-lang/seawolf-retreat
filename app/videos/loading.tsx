import { PageLoading, VideoCardSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <PageLoading label="Loading videos">
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => <VideoCardSkeleton key={i} />)}
      </div>
    </PageLoading>
  );
}
