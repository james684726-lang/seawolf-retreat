import { PageLoading, Skeleton, TextSkeleton } from "@/components/ui/Skeleton";
export default function Loading() {
  return (
    <PageLoading label="Loading the daycare experience">
      {[0, 1].map((i) => (
        <div key={i} className="grid items-center gap-12 py-10 lg:grid-cols-2">
          <Skeleton className="aspect-[4/3] w-full" />
          <div className="space-y-5"><Skeleton className="h-10 w-2/3" /><TextSkeleton lines={4} /></div>
        </div>
      ))}
    </PageLoading>
  );
}
