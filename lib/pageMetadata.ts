import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/blogShare";

/** Link-preview images in public/og (built by scripts/generate-og-images.mjs). */
export type OgImageKey =
  | "default"
  | "home"
  | "taxi-ride"
  | "pool-ride"
  | "delivery"
  | "logistic"
  | "tourism"
  | "about"
  | "blog"
  | "help"
  | "contact"
  | "legal";

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export function ogImageUrl(key: OgImageKey = "default"): string {
  return `${getSiteUrl()}/og/${key}.jpg`;
}

/** The full image entry for `openGraph.images`, with its real size and type. */
export function ogImage(key: OgImageKey, alt: string) {
  return {
    url: ogImageUrl(key),
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    type: "image/jpeg",
    alt,
  };
}

/**
 * Metadata for a public page. A page-level `openGraph` / `twitter` block
 * replaces the root one in Next.js (it is not merged), so every field a
 * preview needs, including the image, has to be set here.
 */
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image: OgImageKey = "default"
): Metadata {
  const url = `${getSiteUrl()}${path === "/" ? "" : path}`;
  const alt = `${title} | Traveling Partner`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Traveling Partner",
      locale: "en_US",
      type: "website",
      images: [ogImage(image, alt)],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl(image)],
    },
  };
}
