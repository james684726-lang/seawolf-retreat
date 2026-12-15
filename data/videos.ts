/**
 * YouTube configuration.
 *
 * Public (non-secret) values can live here; the API key must ONLY be set as the
 * server-side env var YOUTUBE_API_KEY (see .env.example). Env vars override these values.
 *
 * TODO(client): supply the Sea Wolf Retreat YouTube channel URL / channel ID / playlist ID.
 * No videos are hard-coded — the gallery shows an honest empty state until configured.
 */
export const youtubeConfig = {
  channelUrl: "" as string,  // e.g. https://www.youtube.com/@seawolfretreat
  channelId: "" as string,   // starts with "UC…"
  playlistId: "" as string,  // starts with "PL…" — optional; wins over channelId if set
  pageSize: 9,
  homepageCount: 3,
};

export type Video = {
  id: string;
  title: string;
  publishedAt: string | null;
  thumbnail: string;
  description?: string;
};

export type VideoPage = {
  videos: Video[];
  nextPageToken: string | null;
  status: "ok" | "not-configured" | "error";
  source: "api" | "feed" | "none";
  message?: string;
};
