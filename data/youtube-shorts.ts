/**
 * YouTube Shorts — official Sea Wolf Retreat channel.
 *
 * Titles are the videos' OFFICIAL YouTube titles (verified via YouTube oEmbed, Dec 2026).
 * `displayTitle` is the same title with hashtags/emoji stripped for the editorial card.
 * Edit, reorder or add Shorts here — everything else updates automatically.
 */
export const youtubeChannel = {
  handle: "@flyawayzephyr",
  name: "Fly Away Zephyr",
  url: "https://youtube.com/@flyawayzephyr",
};

export type YouTubeShort = {
  id: string;
  url: string;
  title: string; // official title as published on YouTube
};

export const youtubeShorts: YouTubeShort[] = [
  { id: "tSEWgb2jzq8", url: "https://www.youtube.com/shorts/tSEWgb2jzq8", title: "Where the wild things still run free 🦬🍃#doglife #nature #dog #husky #germanshepherd" },
  { id: "cj-mv6lUPq8", url: "https://www.youtube.com/shorts/cj-mv6lUPq8", title: "Zephyr has a lot to say...even in her sleep 😴  #dog #husky #cute #germanshepherd #dream" },
  { id: "jYZ3rRK3gM8", url: "https://www.youtube.com/shorts/jYZ3rRK3gM8", title: "The Fast and the Furriest 🐺🐾   #husky #fast #dog #germanshepherd #fastandfurious" },
  { id: "E1KyAVdeivI", url: "https://www.youtube.com/shorts/E1KyAVdeivI", title: "Brain Power 🧠✨ #smart #husky #germanshepherd #cute #dog" },
  { id: "hqtRM21wBtc", url: "https://www.youtube.com/shorts/hqtRM21wBtc", title: "Baby Bark v. Big Bark 🐺 #husky #dog #shepsky #cute" },
];

/** Thumbnail URLs — primary uses the requested img.youtube.com format, fallback uses YouTube's i.ytimg CDN. */
export const shortThumbnail = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
export const shortThumbnailFallback = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** Official privacy-enhanced embed. Only requested after a visitor clicks a card. */
export const shortEmbedUrl = (id: string) =>
  `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`;

/** Strip hashtags + emoji for a clean editorial title. */
export const displayTitle = (title: string) =>
  title
    .replace(/#[\p{L}\p{N}_]+/gu, "")
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
