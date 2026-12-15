import { Suspense } from "react";
import { getVideos, isYouTubeConfigured } from "@/lib/youtube";
import { youtubeConfig } from "@/data/videos";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/shared/PageHero";
import VideoGallery from "@/components/videos/VideoGallery";
import ButtonLink from "@/components/ui/ButtonLink";
import { VideoCardSkeleton } from "@/components/ui/Skeleton";
import { images } from "@/data/images";
import YouTubeShortsSection from "@/components/shorts/YouTubeShortsSection";

export const metadata = buildMetadata({
  title: "Our Retreat in Motion — Videos",
  description: "Watch videos from Sea Wolf Retreat, a boutique nature-inspired dog daycare in Hastings, Florida.",
  path: "/videos",
});
export const revalidate = 3600;

async function Gallery() {
  const page = await getVideos();
  return <VideoGallery initial={page} featureFirst />;
}

function GalleryLoading() {
  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => <VideoCardSkeleton key={i} />)}
    </div>
  );
}

export default function VideosPage() {
  const channelUrl = youtubeConfig.channelUrl;
  return (
    <>
      <PageHero eyebrow="Our retreat in motion" image={images.meadowOpen} compact
        title={<>See the retreat <em className="text-gold-soft">come alive.</em></>}
        intro="Moments from the Meadow, the Grove and everywhere in between.">
        {channelUrl && <ButtonLink href={channelUrl} external variant="outline-light">Visit our YouTube channel</ButtonLink>}
      </PageHero>
      <YouTubeShortsSection />
      <section className="section-y bg-ivory">
        <div className="container max-w-8xl">
          <Suspense fallback={<GalleryLoading />}><Gallery /></Suspense>
          {!isYouTubeConfigured() && process.env.NODE_ENV !== "production" && (
            <p className="mt-8 rounded-sm border border-dashed border-earth/40 p-4 text-center text-xs text-earth">
              Developer note: set YOUTUBE_CHANNEL_ID or YOUTUBE_PLAYLIST_ID (and YOUTUBE_API_KEY for the full library) — see README.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
