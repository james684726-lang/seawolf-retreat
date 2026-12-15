/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // YouTube thumbnails (official CDN)
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};
export default nextConfig;
