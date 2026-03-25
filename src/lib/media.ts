/**
 * Media URL helper (Cloudflare R2 / public CDN).
 *
 * - By default uses a placeholder base URL so the project works without env changes.
 * - Optionally set NEXT_PUBLIC_MEDIA_BASE_URL to your public bucket/CDN base.
 */
export function getMediaUrl(objectKey: string) {
  const base =
    process.env.NEXT_PUBLIC_MEDIA_BASE_URL?.replace(/\/+$/, "") ??
    "https://pub-bcc8ed8bd89949eb88f7f9934a0f6a60.r2.dev";

  const key = objectKey.replace(/^\/+/, "");
  return `${base}/${key}`;
}

// Backwards compatible alias (older components may import this name).
export const getVideoUrl = getMediaUrl;

