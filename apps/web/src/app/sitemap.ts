import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // FIXME: Set base URL and tune changeFrequency/priority; extend with more routes
  return [{ url: `${siteConfig.url}/`, changeFrequency: "weekly", priority: 1 }];
}
