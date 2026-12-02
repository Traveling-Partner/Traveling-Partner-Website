/**
 * Checks the link-preview tags of every built blog page (out/blog/{id}.html)
 * and its share image. Run after `yarn build`; exits 1 if any page fails.
 *
 *   node scripts/verify-blog-og.mjs
 *   node scripts/verify-blog-og.mjs --json   (one line per post, for reports)
 */
import fs from "fs";
import path from "path";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://traveling-partner.com"
).replace(/\/$/, "");
const OUT = path.join(process.cwd(), "out");
const MAX_IMAGE_BYTES = 300 * 1024; // WhatsApp skips heavier thumbnails
const HEAD_LIMIT = 32 * 1024; // tags must sit near the top of the document
const asJson = process.argv.includes("--json");

let sharp = null;
try {
  sharp = (await import("sharp")).default;
} catch {
  /* dimensions are then checked from the tags only */
}

/** The post's own summary as the inject script reads it (out/blog-data/{id}.json). */
function sourceDescription(id) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(OUT, "blog-data", `${id}.json`), "utf8"));
    const b = j?.data?.data ?? j?.data ?? j?.blog ?? {};
    const raw = b.seoDescription || b.description1 || b.description || b.short_description || "";
    return String(raw).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  } catch {
    return "";
  }
}

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");

function metas(html, attr, key) {
  const re = new RegExp(
    `<meta\\s+${attr}="${key.replace(/[:.]/g, "\\$&")}"\\s+content="([^"]*)"`,
    "gi"
  );
  return [...html.matchAll(re)].map((m) => decode(m[1]));
}

const files = fs.existsSync(path.join(OUT, "blog"))
  ? fs
      .readdirSync(path.join(OUT, "blog"))
      .filter((f) => /^\d+\.html$/.test(f))
      .sort((a, b) => parseInt(a, 10) - parseInt(b, 10))
  : [];

if (!files.length) {
  console.error("[verify-blog-og] no out/blog/{id}.html files — run yarn build first");
  process.exit(1);
}

const seenTitles = new Map();
const seenImages = new Map();
let failed = 0;

for (const file of files) {
  const id = file.replace(".html", "");
  const html = fs.readFileSync(path.join(OUT, "blog", file), "utf8");
  const problems = [];
  const one = (attr, key) => {
    const v = metas(html, attr, key);
    if (v.length !== 1) problems.push(`${key}: found ${v.length}, want 1`);
    return v[0] ?? "";
  };

  const ogTitle = one("property", "og:title");
  const ogDesc = one("property", "og:description");
  const ogUrl = one("property", "og:url");
  const ogImage = one("property", "og:image");
  const ogType = one("property", "og:image:type");
  const ogW = one("property", "og:image:width");
  const ogH = one("property", "og:image:height");
  one("property", "og:site_name");
  const twCard = one("name", "twitter:card");
  const twTitle = one("name", "twitter:title");
  one("name", "twitter:description");
  const twImage = one("name", "twitter:image");
  const docTitle = decode(/<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "");
  // The page data (out/blog/{id}.txt) sets the tab title once the page has
  // loaded in a browser; it must match the HTML title, never the generic "Blog".
  const rscPath = path.join(OUT, "blog", `${id}.txt`);
  if (fs.existsSync(rscPath)) {
    const rsc = fs.readFileSync(rscPath, "utf8");
    const rscTitle = JSON.parse(
      `"${/\["\$","title","\d+",\{"children":"((?:[^"\\]|\\.)*)"/.exec(rsc)?.[1] ?? ""}"`
    );
    if (rscTitle !== docTitle)
      problems.push(`page-data title "${rscTitle}" differs from <title> "${docTitle}"`);
  }
  if (/^(Traveling Partner )?Blog$/i.test(docTitle)) problems.push(`generic <title> "${docTitle}"`);

  const canonical = decode(/<link\s+rel="canonical"\s+href="([^"]*)"/i.exec(html)?.[1] ?? "");
  if (canonical !== `${SITE_URL}/blog/${id}`) problems.push(`canonical is "${canonical}"`);

  // A shortened description must end on a whole word of the post's own text.
  const source = sourceDescription(id);
  if (source && ogDesc.endsWith("…")) {
    const kept = ogDesc.slice(0, -1);
    const next = source.charAt(kept.length);
    if (!source.startsWith(kept) || (next && !/[\s,;:.!?\-–—]/.test(next)))
      problems.push(`description cut mid-word: "...${kept.slice(-25)}|${source.slice(kept.length, kept.length + 15)}"`);
  } else if (source && ogDesc !== source) {
    problems.push("description differs from the post's text");
  }

  if (ogUrl !== `${SITE_URL}/blog/${id}`) problems.push(`og:url is ${ogUrl}`);
  // "| Traveling Partner" is a suffix; "... on Traveling Partner" is a headline.
  if (/\s[|\-–—]\s*traveling partner\s*$/i.test(ogTitle))
    problems.push(`og:title keeps the brand suffix: "${ogTitle}"`);
  if (twTitle !== ogTitle) problems.push("twitter:title differs from og:title");
  if ((docTitle.match(/traveling partner/gi) || []).length > 1)
    problems.push(`<title> repeats the brand: "${docTitle}"`);
  if (ogDesc.length < 40 || /^Read this article on Traveling Partner\.?$/.test(ogDesc))
    problems.push(`og:description is generic or short: "${ogDesc}"`);
  if (ogDesc.length > 200) problems.push(`og:description is ${ogDesc.length} chars`);
  if (twCard !== "summary_large_image") problems.push(`twitter:card is ${twCard}`);
  if (twImage !== ogImage) problems.push("twitter:image differs from og:image");
  if (ogW !== "1200" || ogH !== "630") problems.push(`declared size ${ogW}x${ogH}`);
  if (ogType !== "image/jpeg") problems.push(`og:image:type is ${ogType}`);

  const offset = html.search(/<meta\s+property="og:image"/i);
  if (offset < 0 || offset > HEAD_LIMIT)
    problems.push(`og:image tag at byte ${offset}, want within ${HEAD_LIMIT}`);

  let bytes = 0;
  let real = "";
  let usesDefault = false;
  if (!ogImage.startsWith(`${SITE_URL}/og/`)) {
    problems.push(`og:image is not a site share image: ${ogImage}`);
  } else {
    const rel = ogImage.slice(SITE_URL.length).split("?")[0];
    usesDefault = rel === "/og/blog.jpg";
    const local = path.join(OUT, decodeURIComponent(rel));
    if (!fs.existsSync(local)) {
      problems.push(`image file missing: out${rel}`);
    } else {
      bytes = fs.statSync(local).size;
      if (bytes > MAX_IMAGE_BYTES) problems.push(`image is ${Math.round(bytes / 1024)} KB`);
      if (sharp) {
        const m = await sharp(local).metadata();
        real = `${m.width}x${m.height} ${m.format}`;
        if (m.width !== 1200 || m.height !== 630 || m.format !== "jpeg")
          problems.push(`image file is ${real}`);
      }
    }
  }
  if (usesDefault) problems.push("uses the default blog card, not the post's own image");

  if (seenTitles.has(ogTitle)) problems.push(`same og:title as blog ${seenTitles.get(ogTitle)}`);
  seenTitles.set(ogTitle, id);
  if (!usesDefault && seenImages.has(ogImage))
    problems.push(`same og:image as blog ${seenImages.get(ogImage)}`);
  seenImages.set(ogImage, id);

  if (problems.length) failed += 1;
  if (asJson) {
    console.log(
      JSON.stringify({ id, ok: !problems.length, ogTitle, ogDesc, ogUrl, ogImage, kb: Math.round(bytes / 1024), real, docTitle, problems })
    );
  } else {
    console.log(
      `${problems.length ? "FAIL" : "ok  "} blog ${id}: "${ogTitle}" — ${Math.round(bytes / 1024)} KB ${real}` +
        (problems.length ? `\n       ${problems.join("\n       ")}` : "")
    );
  }
}

console.log(`[verify-blog-og] ${files.length - failed}/${files.length} blog pages pass`);
process.exit(failed ? 1 : 0);
