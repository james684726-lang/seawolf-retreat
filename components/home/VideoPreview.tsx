import { getVideos } from "@/lib/youtube";
import { youtubeConfig } from "@/data/videos";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import VideoGallery from "@/components/videos/VideoGallery";
import ButtonLink from "@/components/ui/ButtonLink";

export default async function VideoPreview() {
  const page = await getVideos({ pageSize: youtubeConfig.homepageCount });
  page.videos = page.videos.slice(0, youtubeConfig.homepageCount);
  // Shorts section covers video on the homepage until the full channel feed is configured.
  if (page.status !== "ok" || page.videos.length === 0) return null;
  return (
    <section className="section-y bg-forest text-ivory" aria-labelledby="videos-heading">
      <div className="container max-w-8xl">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading tone="dark" eyebrow="Our retreat in motion"
            title={<span id="videos-heading">See the retreat <em className="text-gold-soft">come alive.</em></span>} />
          <Reveal className="shrink-0"><ButtonLink href="/videos" variant="outline-light">View all videos</ButtonLink></Reveal>
        </div>
        <VideoGallery initial={{ ...page, nextPageToken: null }} tone="dark" allowLoadMore={false} />
      </div>
    </section>
  );
}
