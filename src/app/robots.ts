import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/siteConfig";

const SITE_ORIGIN = new URL(siteConfig.siteUrl).origin;

/**
 * Served at `/robots.txt` (App Router).
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/_next/"],
      },
    ],
    sitemap: `${SITE_ORIGIN}/sitemap.xml`,
    host: SITE_ORIGIN,
  };
}
