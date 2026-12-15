import { GallerySkeleton, PageLoading } from "@/components/ui/Skeleton";
export default function Loading() {
  return <PageLoading label="Loading the retreat"><GallerySkeleton count={6} /></PageLoading>;
}
