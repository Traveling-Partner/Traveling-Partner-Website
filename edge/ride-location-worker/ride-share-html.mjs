/**
 * Ride-location share HTML for the Cloudflare Worker (TP-1333). The Worker
 * entry is worker.mjs, which may export only its default handler: workerd
 * treats every named export of the main module as an entrypoint and refuses
 * to start on a string or helper export. Everything else lives here.
 *
 * The site is a Next.js static export on DigitalOcean App Platform, which
 * cannot serve /ride-location/{token}: there is one exported page,
 * /ride-location, and no per-token file. Link-preview crawlers (WhatsApp,
 * Facebook, X, …) do not run JavaScript, so they need the right tags in the
 * first HTML response.
 *
 * For GET/HEAD /ride-location/{token} this worker:
 *   1. fetches the exported /ride-location page from the origin (the same
 *      HTML and assets for every token);
 *   2. replaces its title / description / canonical / Open Graph / Twitter
 *      tags with one fixed set whose og:url is the requested URL;
 *   3. answers 200 for every token. It never calls the ride API, so live,
 *      ended and unknown tokens get the same branded preview and nothing
 *      about the ride (people, places, GPS) can reach the metadata. The page
 *      itself shows "This ride has ended" for a link that is no longer active.
 *
 * Token-specific HTML is never stored in a shared cache (no-store); the
 * template fetch has no token in it. Every other request passes through.
 * Keep the title and description in sync with app/ride-location/page.tsx.
 */

export const RIDE_SHARE_TITLE = "Track Your Ride – Traveling Partner";
export const RIDE_SHARE_DESCRIPTION =
  "Someone shared their live ride with you. Follow the trip in real time on Traveling Partner — no login required.";
export const RIDE_SHARE_IMAGE = "https://traveling-partner.com/og/default.jpg";
const RIDE_SHARE_IMAGE_WIDTH = "1200";
const RIDE_SHARE_IMAGE_HEIGHT = "630";

/** One path segment after /ride-location/, optional trailing slash. */
const SHARE_PATH_RE = /^\/ride-location\/([^/]+)\/?$/;
/** Backend tokens are 32 hex chars; allow any URL-safe token up to 128. */
const SAFE_TOKEN_RE = /^[A-Za-z0-9_-]{1,128}$/;

const NO_STORE_HEADERS = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-store, max-age=0",
  "cdn-cache-control": "no-store",
  "cloudflare-cdn-cache-control": "no-store",
  "x-robots-tag": "noindex, nofollow",
  "x-content-type-options": "nosniff",
};

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * The share token when the path is a share link, else null.
 * "" means a share-link path whose token is not URL-safe: the page is still
 * served, but og:url falls back to /ride-location.
 */
export function shareTokenFromPath(pathname) {
  const match = SHARE_PATH_RE.exec(pathname);
  if (!match) return null;
  return SAFE_TOKEN_RE.test(match[1]) ? match[1] : "";
}

/**
 * TP-1333: staging share links carry exactly ?env=staging (the page then reads
 * the staging API). Same rule as lib/rideLocation/urls.ts: no env → unmarked,
 * one env=staging → staging, anything else → invalid.
 */
export function shareEnvironmentFromSearch(search) {
  const values = new URLSearchParams(search || "").getAll("env");
  if (values.length === 0) return "unmarked";
  return values.length === 1 && values[0] === "staging" ? "staging" : "invalid";
}

/**
 * Canonical URL for the request: origin + /ride-location/{token}; other query
 * parameters (utm, …) are dropped. A staging link keeps ?env=staging, so its
 * preview never points at the production reading of the token. An invalid
 * marker, like an unsafe token, gets the generic /ride-location.
 */
export function canonicalShareUrl(origin, token, shareEnvironment = "unmarked") {
  if (!token || shareEnvironment === "invalid") return `${origin}/ride-location`;
  const base = `${origin}/ride-location/${token}`;
  return shareEnvironment === "staging" ? `${base}?env=staging` : base;
}

export function rideShareMetaTags(canonicalUrl) {
  const url = escapeHtml(canonicalUrl);
  const title = escapeHtml(RIDE_SHARE_TITLE);
  const description = escapeHtml(RIDE_SHARE_DESCRIPTION);
  const image = escapeHtml(RIDE_SHARE_IMAGE);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}"/>`,
    `<link rel="canonical" href="${url}"/>`,
    `<meta property="og:type" content="website"/>`,
    `<meta property="og:site_name" content="Traveling Partner"/>`,
    `<meta property="og:locale" content="en_US"/>`,
    `<meta property="og:title" content="${title}"/>`,
    `<meta property="og:description" content="${description}"/>`,
    `<meta property="og:url" content="${url}"/>`,
    `<meta property="og:image" content="${image}"/>`,
    `<meta property="og:image:secure_url" content="${image}"/>`,
    `<meta property="og:image:type" content="image/jpeg"/>`,
    `<meta property="og:image:width" content="${RIDE_SHARE_IMAGE_WIDTH}"/>`,
    `<meta property="og:image:height" content="${RIDE_SHARE_IMAGE_HEIGHT}"/>`,
    `<meta property="og:image:alt" content="${title}"/>`,
    `<meta name="twitter:card" content="summary_large_image"/>`,
    `<meta name="twitter:title" content="${title}"/>`,
    `<meta name="twitter:description" content="${description}"/>`,
    `<meta name="twitter:image" content="${image}"/>`,
  ].join("");
}

const PREVIEW_TAG_RES = [
  /<title\b[^>]*>[\s\S]*?<\/title>/gi,
  /<meta\b[^>]*\b(?:name|property)\s*=\s*["'](?:description|og:[^"']*|twitter:[^"']*)["'][^>]*>/gi,
  /<link\b[^>]*\brel\s*=\s*["']canonical["'][^>]*>/gi,
];

/**
 * Template HTML with every preview tag in <head> replaced by one fixed set.
 * Returns null when the template has no <head>…</head> to work with.
 */
export function injectRideShareMeta(templateHtml, canonicalUrl) {
  const headOpen = /<head\b[^>]*>/i.exec(templateHtml);
  const headCloseAt = templateHtml.search(/<\/head>/i);
  if (!headOpen || headCloseAt < headOpen.index) return null;

  const headStart = headOpen.index + headOpen[0].length;
  let head = templateHtml.slice(headStart, headCloseAt);
  for (const re of PREVIEW_TAG_RES) head = head.replace(re, "");

  // Keep <meta charset> first; the preview tags go right after it.
  const charset = /<meta\b[^>]*\bcharset\s*=[^>]*>/i.exec(head);
  const insertAt = charset ? charset.index + charset[0].length : 0;
  head = head.slice(0, insertAt) + rideShareMetaTags(canonicalUrl) + head.slice(insertAt);

  return templateHtml.slice(0, headStart) + head + templateHtml.slice(headCloseAt);
}

/**
 * Used only when the exported page cannot be fetched: preview tags + a link to
 * the query-string page. The request's own query (e.g. ?env=staging) is kept,
 * as the 404.html redirect does, so the page picks the same API.
 */
export function fallbackHtml(canonicalUrl, token, search = "") {
  const extra = new URLSearchParams(search || "");
  extra.delete("shareToken");
  extra.delete("token");
  const rest = extra.toString();
  const target = token
    ? `/ride-location?shareToken=${encodeURIComponent(token)}${rest ? `&${rest}` : ""}`
    : "/ride-location";
  const href = escapeHtml(target);
  return (
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"/>` +
    `<meta name="viewport" content="width=device-width, initial-scale=1"/>` +
    rideShareMetaTags(canonicalUrl) +
    `</head><body><p><a href="${href}">Open live ride location on Traveling Partner</a></p>` +
    `<script>location.replace(${JSON.stringify(target).replace(/</g, "\\u003c")});</script>` +
    `</body></html>`
  );
}

/**
 * @param {Request} request
 * @param {{ TEMPLATE_ORIGIN?: string }} [env] TEMPLATE_ORIGIN only for local
 *        testing; in Cloudflare the template comes from the request's own origin.
 * @param {typeof fetch} [fetchImpl]
 */
export async function handleRequest(request, env = {}, fetchImpl = fetch) {
  const url = new URL(request.url);
  const token = shareTokenFromPath(url.pathname);
  const method = request.method.toUpperCase();
  if (token === null || (method !== "GET" && method !== "HEAD")) {
    return fetchImpl(request);
  }

  const canonicalUrl = canonicalShareUrl(url.origin, token, shareEnvironmentFromSearch(url.search));
  const templateOrigin = (env.TEMPLATE_ORIGIN || url.origin).replace(/\/$/, "");

  let html = null;
  try {
    // No cookies, no query, no token: one shared template for every link.
    const template = await fetchImpl(`${templateOrigin}/ride-location`, {
      method: "GET",
      headers: { accept: "text/html" },
      redirect: "follow",
    });
    const type = template.headers.get("content-type") || "";
    if (template.ok && type.includes("text/html")) {
      html = injectRideShareMeta(await template.text(), canonicalUrl);
    }
  } catch {
    html = null;
  }
  if (html === null) html = fallbackHtml(canonicalUrl, token, url.search);

  return new Response(method === "HEAD" ? null : html, {
    status: 200,
    headers: NO_STORE_HEADERS,
  });
}
