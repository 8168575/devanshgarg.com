import type { MetadataRoute } from "next";

const siteUrl = "https://www.devanshgarg.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
