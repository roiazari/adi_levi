import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/siteConfig";

const SITE_ORIGIN = new URL(siteConfig.siteUrl).origin;

/**
 * Served at `/sitemap.xml` (App Router).
 * Add entries here when you add new top-level routes (e.g. `/blog`).
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: SITE_ORIGIN,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Homepage sections use hash anchors only — no extra URLs needed.
  ];
}
