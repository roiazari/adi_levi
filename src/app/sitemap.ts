import type { MetadataRoute } from "next";

const SITE_ORIGIN = "https://roistudio.co.il";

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
    // Portfolio is a section on the homepage (`/#portfolio`), not a separate route — no extra URL needed.
  ];
}
