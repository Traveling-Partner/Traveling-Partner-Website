/**
 * After `next build`, inject Open Graph / Twitter / JSON-LD into each blog/{id}.html
 * so LinkedIn, Facebook, WhatsApp show rich previews (image + title + description).
 *
 * Next generateMetadata already writes most tags; this pass refreshes from live
 * blog-data and covers any host that served older HTML.
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://traveling-partner.com"
).replace(/\/$/, "");

function toBlogApiBase(raw) {
  const normalized = String(raw || "https://api.traveling-partner.com/api")
    .replace(/\/$/, "");
  if (normalized.endsWith("/blog")) return normalized;
  if (normalized.endsWith("/website")) {
    return normalized.replace(/\/website$/, "/blog");
  }
  if (normalized.endsWith("/api")) return `${normalized}/blog`;
  return `${normalized}/api/blog`;
}

/**
 * Blog posts come from the production public API, the same source the blog
 * pages use (lib/websiteApiUrl.ts). NEXT_PUBLIC_API_BASE_URL points at staging
 * for other features, and staging has none of the live posts, so it is not
 * used here. Set BLOG_API_BASE_URL only to build against another backend.
 */
const BLOG_API = toBlogApiBase(
  process.env.BLOG_API_BASE_URL || "https://api.traveling-partner.com/api"
);
const WEBSITE_API = BLOG_API.replace(/\/blog$/, "/website");
const OUT_BLOG = path.join(process.cwd(), "out", "blog");
const OUT_BLOG_DATA = path.join(process.cwd(), "out", "blog-data");
/** Brand logo, used only as the JSON-LD publisher logo. */
const PUBLISHER_LOGO =
  "https://res.cloudinary.com/duubabjk7/image/upload/v1715253815/tp-Imgs/logo/Footer-logo_hyzuc1.png";
/** 1200x630 blog card from public/og, for posts without a cover. */
const DEFAULT_OG_IMAGE = `${SITE_URL}/og/blog.jpg`;
const DEFAULT_SHARE_IMAGE = {
  url: DEFAULT_OG_IMAGE,
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

function extractBlogRecord(payload) {
  if (!payload || payload.success === false) return null;
  const data = payload.data;
  if (data?.data && typeof data.data === "object" && !Array.isArray(data.data)) {
    return data.data;
  }
  if (data && typeof data === "object" && !Array.isArray(data)) {
    return data;
  }
  if (payload.blog && typeof payload.blog === "object") return payload.blog;
  return null;
}

function readStaticBlog(id) {
  const filePath = path.join(OUT_BLOG_DATA, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  try {
    return extractBlogRecord(JSON.parse(fs.readFileSync(filePath, "utf8")));
  } catch {
    return null;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripHtml(value) {
  return String(value)
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function toAbsoluteImage(image) {
  const src = String(image || "").trim();
  if (!src) return DEFAULT_OG_IMAGE;
  if (src.startsWith("http://") || src.startsWith("https://")) {
    try {
      return new URL(src).href;
    } catch {
      return src.replace(/ /g, "%20");
    }
  }
  if (src.startsWith("/")) return `${SITE_URL}${src}`;
  return DEFAULT_OG_IMAGE;
}

async function fetchBlog(id) {
  const fromStatic = readStaticBlog(id);
  if (fromStatic) return fromStatic;

  // Public endpoint first (no login needed), then the CRM one.
  const urls = [
    `${WEBSITE_API}/blog/view/${encodeURIComponent(id)}`,
    `${BLOG_API}/getById/${encodeURIComponent(id)}`,
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) continue;
      const record = extractBlogRecord(await res.json());
      if (record) return record;
    } catch (err) {
      console.warn(
        `[inject-blog-og] fetch failed for blog ${id} (${url}):`,
        err instanceof Error ? err.message : err
      );
    }
  }
  return null;
}

function collectKeywords(blog) {
  const lists = [
    blog.primaryKeywords,
    blog.secondaryKeywords,
    blog.semanticKeywords,
  ];
  const values = [];
  for (const list of lists) {
    if (Array.isArray(list)) {
      values.push(...list);
    } else if (typeof list === "string" && list.trim()) {
      values.push(...list.split(","));
    }
  }
  return values.map((value) => String(value ?? "").trim()).filter(Boolean);
}

const OUT_OG_BLOG = path.join(process.cwd(), "out", "og", "blog");
const SHARE_W = 1200;
const SHARE_H = 630;
const SHARE_MAX_BYTES = 300 * 1024;

let sharpLoader;
async function loadSharp() {
  if (sharpLoader === undefined) {
    sharpLoader = import("sharp").then((m) => m.default).catch(() => null);
  }
  return sharpLoader;
}

/**
 * Turns a blog cover into a 1200x630 JPEG under 300 KB at out/og/blog/{id}.jpg.
 * Covers are wide banners (about 1024x384, 700-860 KB PNG): WhatsApp skips
 * images that heavy, and cropping to 1.91:1 would cut their sides. The whole
 * cover is shown instead, on a blurred copy of itself filling the frame.
 * Returns the public image info, or null to fall back to the blog card
 * (public/og/blog.jpg).
 */
async function buildShareImage(id, coverUrl) {
  if (!coverUrl || coverUrl === DEFAULT_OG_IMAGE) return null;
  const sharp = await loadSharp();
  if (!sharp) return null;
  try {
    const res = await fetch(coverUrl);
    if (!res.ok) return null;
    const source = Buffer.from(await res.arrayBuffer());

    const backdrop = await sharp(source)
      .resize(SHARE_W, SHARE_H, { fit: "cover" })
      .blur(28)
      .modulate({ brightness: 0.92 })
      .toBuffer();
    const front = await sharp(source)
      .resize(SHARE_W - 48, SHARE_H - 48, { fit: "inside" })
      .toBuffer({ resolveWithObject: true });

    let quality = 84;
    let out;
    do {
      out = await sharp(backdrop)
        .composite([
          {
            input: front.data,
            left: Math.round((SHARE_W - front.info.width) / 2),
            top: Math.round((SHARE_H - front.info.height) / 2),
          },
        ])
        .flatten({ background: "#ffffff" })
        .jpeg({ quality, mozjpeg: true })
        .toBuffer();
      quality -= 8;
    } while (out.length > SHARE_MAX_BYTES && quality > 40);

    fs.mkdirSync(OUT_OG_BLOG, { recursive: true });
    fs.writeFileSync(path.join(OUT_OG_BLOG, `${id}.jpg`), out);
    // ?v= changes when the cover changes, so WhatsApp/Facebook (which cache
    // images by URL) fetch the new picture after a post's cover is replaced.
    const version = crypto.createHash("sha1").update(coverUrl).digest("hex").slice(0, 8);
    return {
      url: `${SITE_URL}/og/blog/${encodeURIComponent(id)}.jpg?v=${version}`,
      width: SHARE_W,
      height: SHARE_H,
      type: "image/jpeg",
      bytes: out.length,
    };
  } catch (err) {
    console.warn(
      `[inject-blog-og] share image for blog ${id} failed:`,
      err instanceof Error ? err.message : err
    );
    return null;
  }
}

/** Adds the brand suffix once; SEO titles from the CRM often already end with it. */
function pageTitle(title) {
  return /traveling partner/i.test(title) ? title : `${title} | Traveling Partner`;
}

/** Drops a trailing "| Traveling Partner" (or "- Traveling Partner"). */
function withoutBrandSuffix(title) {
  return title.replace(/\s*[|\-–—]\s*traveling partner\s*$/i, "").trim();
}

/** Shortens to about `max` characters at a word boundary, adding "…" if cut. */
function clip(text, max = 160) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const atSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, atSpace > max * 0.6 ? atSpace : max).replace(/[\s,;:.\-–—]+$/, "")}…`;
}

/**
 * Card title for WhatsApp/Facebook/LinkedIn/X: the post's own headline, like
 * YouTube shows the video title. The site name is shown separately by the app
 * (og:site_name / domain), so the "| Traveling Partner" suffix is left off.
 */
function shareTitle(blog) {
  const raw = String(
    blog.mainTitle ||
      blog.main_title ||
      blog.title ||
      blog.seoTitle ||
      "Traveling Partner Blog"
  ).trim();
  return withoutBrandSuffix(raw) || raw;
}

function buildSocialMetaBlock(blog, id, shareImage = null) {
  const title = shareTitle(blog);
  // The browser tab / search title keeps the CRM SEO title.
  const documentTitle = pageTitle(String(blog.seoTitle || title).trim());
  const description = clip(
    stripHtml(
      blog.seoDescription ||
        blog.description1 ||
        blog.description ||
        blog.short_description ||
        ""
    )
  );
  const url = `${SITE_URL}/blog/${id}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(
    description || "Read this article on Traveling Partner."
  );
  const published = String(blog.date ?? blog.createdAt ?? "").slice(0, 10);
  const keywords = collectKeywords(blog);

  let block = `
<meta property="og:type" content="article"/>
<meta property="og:url" content="${url}"/>
<meta property="og:title" content="${safeTitle}"/>
<meta property="og:description" content="${safeDesc}"/>
<meta property="og:site_name" content="Traveling Partner"/>
<meta property="og:locale" content="en_US"/>
<meta name="twitter:card" content="summary_large_image"/>
<meta name="twitter:site" content="@travelingpartner"/>
<meta name="twitter:title" content="${safeTitle}"/>
<meta name="twitter:description" content="${safeDesc}"/>
<title>${escapeHtml(documentTitle)}</title>
<meta name="description" content="${safeDesc}"/>
<link rel="canonical" href="${url}"/>`;

  if (keywords.length) {
    block += `
<meta name="keywords" content="${escapeHtml(keywords.join(", "))}"/>`;
  }

  if (published) {
    block += `
<meta property="article:published_time" content="${published}"/>
<meta property="article:author" content="Traveling Partner"/>`;
  }

  {
    // The optimised 1200x630 copy of the cover. If it could not be made, use
    // the 1200x630 blog card from public/og: the raw covers (700-860 KB) are
    // too heavy for WhatsApp, which would then show no picture at all.
    const img = shareImage ?? DEFAULT_SHARE_IMAGE;
    const safeImg = escapeHtml(img.url);
    block += `
<meta property="og:image" content="${safeImg}"/>
<meta property="og:image:secure_url" content="${safeImg}"/>
<meta property="og:image:url" content="${safeImg}"/>
<meta property="og:image:type" content="${img.type}"/>
<meta property="og:image:width" content="${img.width}"/>
<meta property="og:image:height" content="${img.height}"/>
<meta property="og:image:alt" content="${safeTitle}"/>
<meta name="twitter:image" content="${safeImg}"/>
<meta name="twitter:image:alt" content="${safeTitle}"/>
<meta itemprop="image" content="${safeImg}"/>
<meta itemprop="name" content="${safeTitle}"/>
<meta itemprop="description" content="${safeDesc}"/>`;
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: description || "Read this article on Traveling Partner.",
    url,
    mainEntityOfPage: url,
    author: { "@type": "Organization", name: "Traveling Partner" },
    publisher: {
      "@type": "Organization",
      name: "Traveling Partner",
      logo: {
        "@type": "ImageObject",
        url: PUBLISHER_LOGO,
      },
    },
    image: [(shareImage ?? DEFAULT_SHARE_IMAGE).url],
    ...(published ? { datePublished: published } : {}),
  };

  block += `
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;

  return block;
}

function injectIntoHtml(html, metaBlock) {
  let next = html;
  next = next.replace(/<title>[\s\S]*?<\/title>/i, "");
  next = next.replace(/<meta\s+name="description"[^>]*>/i, "");
  next = next.replace(/<link\s+rel="canonical"[^>]*>/i, "");
  next = next.replace(/<meta\s+property="og:[^"]+"[^>]*>/gi, "");
  next = next.replace(/<meta\s+property="article:[^"]+"[^>]*>/gi, "");
  next = next.replace(/<meta\s+name="twitter:[^"]+"[^>]*>/gi, "");
  next = next.replace(/<meta\s+itemprop="[^"]+"[^>]*>/gi, "");
  next = next.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/gi,
    ""
  );

  if (!next.includes("<head>") && !/<head[\s>]/i.test(next)) return html;
  return next.replace(/<head[^>]*>/i, (open) => `${open}${metaBlock}`);
}

/** Collect out/blog/{id}.html and out/blog/{id}/index.html */
function collectBlogHtmlFiles() {
  if (!fs.existsSync(OUT_BLOG)) return [];

  const found = [];

  for (const entry of fs.readdirSync(OUT_BLOG, { withFileTypes: true })) {
    if (entry.isFile() && /^\d+\.html$/.test(entry.name)) {
      found.push({
        id: entry.name.replace(".html", ""),
        filePath: path.join(OUT_BLOG, entry.name),
      });
      continue;
    }
    if (entry.isDirectory() && /^\d+$/.test(entry.name)) {
      const indexPath = path.join(OUT_BLOG, entry.name, "index.html");
      if (fs.existsSync(indexPath)) {
        found.push({ id: entry.name, filePath: indexPath });
      }
    }
  }

  return found;
}

function buildFallbackMetaBlock(id) {
  return buildSocialMetaBlock(
    {
      seoTitle: "Traveling Partner Blog",
      seoDescription: "Stories and updates from Traveling Partner.",
      coverImage: DEFAULT_OG_IMAGE,
    },
    id
  );
}

async function main() {
  const files = collectBlogHtmlFiles();
  if (files.length === 0) {
    console.warn(
      "[inject-blog-og] no per-id blog HTML under out/blog — skip (ensure app/blog/[id] exported)"
    );
    return;
  }

  let updated = 0;

  for (const { id, filePath } of files) {
    const blog = await fetchBlog(id);
    const html = fs.readFileSync(filePath, "utf8");
    const shareImage = blog
      ? await buildShareImage(
          id,
          toAbsoluteImage(blog.coverImage ?? blog.cover_image ?? blog.image ?? "")
        )
      : null;
    const metaBlock = blog
      ? buildSocialMetaBlock(blog, id, shareImage)
      : buildFallbackMetaBlock(id);
    if (!blog) {
      console.warn(
        `[inject-blog-og] no data for blog ${id} — wrote default og:image`
      );
    }

    const nextHtml = injectIntoHtml(html, metaBlock);
    fs.writeFileSync(filePath, nextHtml, "utf8");
    updated += 1;
    if (blog) {
      console.log(
        `[inject-blog-og] ${id}: ${blog.mainTitle ?? blog.main_title} → ${SITE_URL}/blog/${id}` +
          (shareImage
            ? ` (share image ${Math.round(shareImage.bytes / 1024)} KB)`
            : " (share image FAILED: using default blog card)")
      );
    }
  }

  console.log(`[inject-blog-og] updated ${updated} blog page(s)`);
  if (files.length > 0 && updated === 0) {
    console.warn(
      "[inject-blog-og] no pages updated (API may be unreachable); build continues."
    );
  }
}

main().catch((err) => {
  console.warn("[inject-blog-og] failed:", err.message || err);
  process.exit(0);
});
