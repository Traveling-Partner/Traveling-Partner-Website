/**
 * Decides whether the live site must be rebuilt for blog changes.
 *
 * Compares the published posts in the production CMS API with the list the
 * live site was built from (https://traveling-partner.com/blog-list.json,
 * written by scripts/generate-blog-static-data.mjs on every build).
 * A new, removed or edited post (title, description, SEO fields or cover)
 * means the baked /blog/{id} pages and share images are out of date.
 *
 * Prints a summary and writes `rebuild=true|false` to $GITHUB_OUTPUT when set.
 * Exits 0 either way; exits 1 only if the CMS cannot be read.
 */
import fs from "fs";

const API = (process.env.BLOG_API_BASE_URL || "https://api.traveling-partner.com/api").replace(/\/$/, "");
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://traveling-partner.com").replace(/\/$/, "");
const LIST = `${API.replace(/\/(blog|website)$/, "")}/website/blog/list?page=1&size=200`;

const FIELDS = ["mainTitle", "seoTitle", "seoDescription", "description1", "coverImage"];

function posts(payload) {
  const d = payload?.data;
  const list = Array.isArray(d?.content) ? d.content : Array.isArray(d) ? d : [];
  return list
    .filter((p) => !p?.status || String(p.status).toUpperCase() === "PUBLISHED")
    .map((p) => [String(p.id), FIELDS.map((f) => String(p?.[f] ?? "")).join("\u0001")]);
}

async function getJson(url) {
  const res = await fetch(url, { headers: { Accept: "application/json" }, cache: "no-store" });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.json();
}

let cms;
try {
  cms = new Map(posts(await getJson(LIST)));
} catch (err) {
  console.error(`[blog-rebuild] cannot read the CMS list: ${err.message}`);
  process.exit(1);
}
if (cms.size === 0) {
  // An empty answer is far more likely an API problem than every post being unpublished.
  console.error("[blog-rebuild] CMS returned no published posts — not rebuilding");
  process.exit(1);
}

let live = new Map();
try {
  live = new Map(posts(await getJson(`${SITE}/blog-list.json?ts=${Date.now()}`)));
} catch (err) {
  console.warn(`[blog-rebuild] live blog-list.json unreadable (${err.message}) — rebuilding`);
}

const added = [...cms.keys()].filter((id) => !live.has(id));
const removed = [...live.keys()].filter((id) => !cms.has(id));
const edited = [...cms.keys()].filter((id) => live.has(id) && live.get(id) !== cms.get(id));
const rebuild = live.size === 0 || added.length + removed.length + edited.length > 0;

console.log(
  `[blog-rebuild] CMS ${cms.size} posts, live ${live.size}; ` +
    `new: ${added.join(",") || "-"}; removed: ${removed.join(",") || "-"}; edited: ${edited.join(",") || "-"} → ` +
    (rebuild ? "REBUILD" : "up to date")
);
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `rebuild=${rebuild}\n`);
