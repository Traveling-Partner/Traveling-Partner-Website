/** Live site URL used for share links and Open Graph (must match production domain). */
export function getSiteUrl(): string {
  const fromEnv =
    (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.NEXT_PUBLIC_SITE_URL?.trim();
  return (fromEnv || "https://traveling-partner.com").replace(/\/$/, "");
}

/** Path for in-app links (also what crawlers must hit for OG tags). */
export function getBlogPath(id: string | number): string {
  return `/blog/${encodeURIComponent(String(id))}`;
}

/**
 * In-app article URL. Static export only has `/blog/{id}.html` for IDs known
 * at build time, so listing (live API) can show posts that 404 on `/blog/{id}`.
 * `/blog/detail` always exists and loads the same view API by query id.
 */
export function getBlogDetailHref(id: string | number): string {
  return `/blog/detail?id=${encodeURIComponent(String(id))}`;
}

export function getBlogCanonicalUrl(id: string | number): string {
  return `${getSiteUrl()}${getBlogPath(id)}`;
}

/**
 * Short, stable fingerprint (FNV-1a, 8 hex chars) of what a link preview shows:
 * title, description and cover. It changes only when one of those changes.
 */
export function blogShareVersion(...parts: Array<string | null | undefined>): string {
  let hash = 0x811c9dc5;
  for (const ch of parts.map((p) => String(p ?? "").trim()).join("\u0001")) {
    hash ^= ch.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, "0");
}

/**
 * URL put in share buttons: the canonical post URL plus ?v={version}.
 * WhatsApp (and Facebook, LinkedIn, X…) cache a preview per exact URL, so a
 * link first shared before its preview tags were fixed, or before the post
 * was edited, keeps showing the old card. A new ?v= is a URL they have never
 * seen, so they read the page again. The static host serves the same page for
 * any query string, and og:url / canonical still point at /blog/{id}.
 */
export function getBlogShareUrl(id: string | number, version?: string): string {
  const url = getBlogCanonicalUrl(id);
  return version ? `${url}?v=${encodeURIComponent(version)}` : url;
}

export function toAbsoluteImageUrl(image: string | undefined): string | undefined {
  const src = String(image || "").trim();
  if (!src) return undefined;
  if (src.startsWith("http://") || src.startsWith("https://")) {
    try {
      return new URL(src).href;
    } catch {
      return src.replace(/ /g, "%20");
    }
  }
  if (src.startsWith("/")) return `${getSiteUrl()}${src}`;
  return src;
}

export function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function buildShareLinks(
  url: string,
  title: string,
  image?: string
): Record<string, string> {
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);
  const encodedImage = image ? encodeURIComponent(image) : "";
  const textWithUrl = encodeURIComponent(`${title}\n${url}`);

  return {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
    telegram: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    pinterest: image
      ? `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}&media=${encodedImage}`
      : `https://pinterest.com/pin/create/button/?url=${encodedUrl}&description=${encodedTitle}`,
    reddit: `https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`,
    threads: `https://www.threads.net/intent/post?text=${textWithUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodeURIComponent(`${title}\n\n${url}`)}`,
  };
}
