import { PageLoading, Skeleton, TextSkeleton } from "@/components/ui/Skeleton";
export default function Loading() {
  return (
    <PageLoading>
      <div className="grid gap-12 lg:grid-cols-12">
        <Skeleton className="aspect-[4/5] w-full lg:col-span-5" />
        <div className="space-y-6 lg:col-span-6 lg:col-start-7"><Skeleton className="h-12 w-3/4" /><TextSkeleton lines={6} /><TextSkeleton lines={4} /></div>
      </div>
    </PageLoading>
  );
}
