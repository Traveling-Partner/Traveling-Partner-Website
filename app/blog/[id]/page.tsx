import React, { Suspense } from "react";
import type { Metadata } from "next";
import BlogDetailClient from "../BlogDetailClient";
import {
  fetchAllBlogIds,
  fetchBlogDetailById,
  pickBlogMetaFields,
} from "@/lib/blogApi";
import {
  getBlogCanonicalUrl,
  getSiteUrl,
  stripHtml,
  toAbsoluteImageUrl,
} from "@/lib/blogShare";

import { ogImageUrl, pageMetadata } from "@/lib/pageMetadata";

/*
  These tags are a first pass. scripts/inject-blog-og-tags.mjs runs after the
  build and replaces them with the final set, including the optimised
  1200x630 share image (out/og/blog/{id}.jpg).
*/
const DEFAULT_OG_IMAGE = ogImageUrl("blog");

type PageProps = {
  params: Promise<{ id: string }>;
};

function BlogDetailFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#fce001]/30 border-t-[#fdb813]" />
    </div>
  );
}

/** Required for `output: "export"` — bake one HTML file per blog id. */
export async function generateStaticParams() {
  const ids = await fetchAllBlogIds();
  return ids.map((id) => ({ id }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const blog = await fetchBlogDetailById(id);

  if (!blog) {
    return pageMetadata(
      "Blog",
      "Stories and updates from Traveling Partner.",
      `/blog/${encodeURIComponent(id)}`,
      "blog"
    );
  }

  const { title, description, coverImage, keywords } = pickBlogMetaFields(blog);
  const desc =
    stripHtml(description).slice(0, 200) ||
    "Read this article on Traveling Partner.";
  const image = toAbsoluteImageUrl(coverImage) || DEFAULT_OG_IMAGE;
  const url = getBlogCanonicalUrl(id);
  // Link cards show the post's own headline; the app shows the site name itself.
  const rawCardTitle = String(blog.mainTitle || blog.main_title || title).trim();
  const cardTitle =
    rawCardTitle.replace(/\s*[|\-–—]\s*traveling partner\s*$/i, "").trim() ||
    rawCardTitle;

  return {
    // CRM SEO titles often already end in "| Traveling Partner"; don't add it
    // twice. Always absolute: app/blog/layout's own title stops the root
    // "%s | Traveling Partner" template from reaching this page.
    title: {
      absolute: /traveling partner/i.test(title)
        ? title
        : `${title} | Traveling Partner`,
    },
    description: desc,
    ...(keywords.length ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: cardTitle,
      description: desc,
      siteName: "Traveling Partner",
      locale: "en_US",
      images: [{ url: image, alt: cardTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: cardTitle,
      description: desc,
      images: [image],
    },
  };
}

/**
 * Per-post static HTML so LinkedIn / Facebook / WhatsApp can read
 * og:title + og:image from the shared URL (query-param pages cannot).
 */
export default async function BlogByIdPage({
  params,
}: PageProps): Promise<React.ReactElement> {
  const { id } = await params;

  return (
    <Suspense fallback={<BlogDetailFallback />}>
      <BlogDetailClient blogId={id} />
    </Suspense>
  );
}
