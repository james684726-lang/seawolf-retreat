import "server-only";
import { youtubeConfig, type Video, type VideoPage } from "@/data/videos";

/**
 * Server-side YouTube integration.
 *
 * 1. With YOUTUBE_API_KEY + (channel ID or playlist ID): uses the official YouTube Data API v3
 *    (playlistItems.list) to page through EVERY video in the channel's uploads playlist.
 * 2. Without an API key but with a channel/playlist ID: falls back to YouTube's official
 *    public Atom feed, which only returns the ~15 most recent videos.
 * 3. Nothing configured: returns status "not-configured" — no videos are ever invented.
 *
 * The API key never leaves the server.
 */
const REVALIDATE_SECONDS = 60 * 60; // refresh hourly

function getConfig() {
  return {
    apiKey: process.env.YOUTUBE_API_KEY?.trim() || "",
    channelId: process.env.YOUTUBE_CHANNEL_ID?.trim() || youtubeConfig.channelId,
    playlistId: process.env.YOUTUBE_PLAYLIST_ID?.trim() || youtubeConfig.playlistId,
  };
}

export function isYouTubeConfigured() {
  const c = getConfig();
  return Boolean(c.channelId || c.playlistId);
}

/** Every channel's uploads playlist ID is its channel ID with "UC" swapped for "UU". */
function uploadsPlaylistFor(channelId: string) {
  return channelId.startsWith("UC") ? `UU${channelId.slice(2)}` : channelId;
}

type ApiThumb = { url: string };
type ApiItem = {
  snippet: {
    title: string;
    description?: string;
    publishedAt?: string;
    resourceId?: { videoId?: string };
    thumbnails?: Partial<Record<"maxres" | "standard" | "high" | "medium" | "default", ApiThumb>>;
  };
  contentDetails?: { videoId?: string; videoPublishedAt?: string };
  status?: { privacyStatus?: string };
};

async function fromApi(apiKey: string, playlistId: string, pageToken?: string, pageSize = youtubeConfig.pageSize): Promise<VideoPage> {
  const params = new URLSearchParams({
    part: "snippet,contentDetails,status",
    maxResults: String(Math.min(Math.max(pageSize, 1), 50)),
    playlistId,
    key: apiKey,
  });
  if (pageToken) params.set("pageToken", pageToken);

  const res = await fetch(`https://www.googleapis.com/youtube/v3/playlistItems?${params}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    return { videos: [], nextPageToken: null, status: "error", source: "api", message: `YouTube API responded with ${res.status}.` };
  }
  const data = (await res.json()) as { items?: ApiItem[]; nextPageToken?: string };
  const videos: Video[] = (data.items ?? [])
    .filter((i) => i.status?.privacyStatus !== "private" && i.snippet.title !== "Deleted video" && i.snippet.title !== "Private video")
    .map((i) => {
      const id = i.contentDetails?.videoId ?? i.snippet.resourceId?.videoId ?? "";
      const t = i.snippet.thumbnails ?? {};
      return {
        id,
        title: i.snippet.title,
        description: i.snippet.description,
        publishedAt: i.contentDetails?.videoPublishedAt ?? i.snippet.publishedAt ?? null,
        thumbnail: (t.maxres ?? t.standard ?? t.high ?? t.medium ?? t.default)?.url ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    })
    .filter((v) => v.id);

  return { videos, nextPageToken: data.nextPageToken ?? null, status: "ok", source: "api" };
}

function decodeXml(s: string) {
  return s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");
}

async function fromFeed(channelId: string, playlistId: string): Promise<VideoPage> {
  const qs = playlistId ? `playlist_id=${encodeURIComponent(playlistId)}` : `channel_id=${encodeURIComponent(channelId)}`;
  const res = await fetch(`https://www.youtube.com/feeds/videos.xml?${qs}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) {
    return { videos: [], nextPageToken: null, status: "error", source: "feed", message: `YouTube feed responded with ${res.status}.` };
  }
  const xml = await res.text();
  const entries = xml.split("<entry>").slice(1);
  const videos: Video[] = entries
    .map((e) => {
      const id = e.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1] ?? "";
      const title = decodeXml(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
      const publishedAt = e.match(/<published>([^<]+)<\/published>/)?.[1] ?? null;
      return { id, title, publishedAt, thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
    })
    .filter((v) => v.id);
  return {
    videos,
    nextPageToken: null,
    status: "ok",
    source: "feed",
    message: "Showing the most recent videos. Add YOUTUBE_API_KEY to list the full library.",
  };
}

export async function getVideos(opts: { pageToken?: string; pageSize?: number } = {}): Promise<VideoPage> {
  const { apiKey, channelId, playlistId } = getConfig();
  if (!channelId && !playlistId) {
    return {
      videos: [], nextPageToken: null, status: "not-configured", source: "none",
      message: "No YouTube channel or playlist has been configured yet.",
    };
  }
  try {
    if (apiKey) return await fromApi(apiKey, playlistId || uploadsPlaylistFor(channelId), opts.pageToken, opts.pageSize);
    if (opts.pageToken) return { videos: [], nextPageToken: null, status: "ok", source: "feed" };
    const page = await fromFeed(channelId, playlistId);
    if (opts.pageSize) page.videos = page.videos.slice(0, opts.pageSize);
    return page;
  } catch {
    return { videos: [], nextPageToken: null, status: "error", source: "none", message: "Videos could not be loaded right now." };
  }
}
