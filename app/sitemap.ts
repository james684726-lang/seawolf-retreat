import type { MetadataRoute } from "next";
import { site } from "@/data/site";

const routes = ["", "/explore", "/daycare", "/rates", "/kitchen", "/experiences", "/about", "/founder", "/our-story", "/giving-back", "/videos", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    lastModified: now,
    changeFrequency: r === "/videos" ? "weekly" : "monthly",
    priority: r === "" ? 1 : ["/rates", "/daycare", "/contact", "/explore"].includes(r) ? 0.9 : 0.7,
  }));
}
