// Run: node --test edge/ride-location-worker/
// Optional: set RIDE_LOCATION_TEMPLATE to an exported out/ride-location.html
// to run the same checks against the real build output.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  RIDE_SHARE_DESCRIPTION,
  RIDE_SHARE_IMAGE,
  RIDE_SHARE_TITLE,
  escapeHtml,
  handleRequest,
  injectRideShareMeta,
  shareEnvironmentFromSearch,
  shareTokenFromPath,
} from "./ride-share-html.mjs";
import * as workerEntry from "./worker.mjs";

const ORIGIN = "https://traveling-partner.com";
const TOKEN_A = "0123456789abcdef0123456789abcdef";
const TOKEN_B = "fedcba9876543210fedcba9876543210";

// Shape of Next's export: charset, stale preview tags, scripts, RSC payload.
const TEMPLATE = `<!DOCTYPE html><html lang="en"><head><meta charSet="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<link rel="stylesheet" href="/_next/static/css/app.css"/>
<title>Old title</title>
<meta name="description" content="Old description"/>
<link rel="canonical" href="https://traveling-partner.com/ride-location"/>
<meta property="og:title" content="Old"/><meta property="og:url" content="https://traveling-partner.com/ride-location"/>
<meta property="og:image" content="https://traveling-partner.com/og/home.jpg"/>
<meta name="twitter:card" content="summary"/><meta name="twitter:title" content="Old"/>
<script src="/_next/static/chunks/main.js" async=""></script>
</head><body><div id="root"></div>
<script>self.__next_f.push([1,"[\\"$\\",\\"meta\\",\\"0\\",{\\"property\\":\\"og:title\\",\\"content\\":\\"Old\\"}]"])</script>
</body></html>`;

function templateFetch(html = TEMPLATE, { status = 200, type = "text/html; charset=utf-8" } = {}) {
  const calls = [];
  const impl = async (input, init) => {
    calls.push({ input: typeof input === "string" ? input : input.url, init });
    if (typeof input !== "string") return new Response("passthrough", { status: 404 });
    return new Response(html, { status, headers: { "content-type": type } });
  };
  return { impl, calls };
}

function head(html) {
  return html.slice(0, html.search(/<\/head>/i));
}

function count(html, re) {
  return (head(html).match(re) || []).length;
}

function metaContent(html, attr, key) {
  const re = new RegExp(`<meta ${attr}="${key.replace(/[:]/g, "\\:")}" content="([^"]*)"`);
  const match = re.exec(head(html));
  return match ? match[1] : null;
}

async function get(path, fetchImpl, method = "GET") {
  return handleRequest(new Request(`${ORIGIN}${path}`, { method }), {}, fetchImpl);
}

function assertRidePreview(html, expectedUrl) {
  const title = escapeHtml(RIDE_SHARE_TITLE);
  const description = escapeHtml(RIDE_SHARE_DESCRIPTION);
  assert.equal(metaContent(html, "property", "og:title"), title);
  assert.equal(metaContent(html, "property", "og:description"), description);
  assert.equal(metaContent(html, "property", "og:url"), escapeHtml(expectedUrl));
  assert.equal(metaContent(html, "property", "og:image"), RIDE_SHARE_IMAGE);
  assert.equal(metaContent(html, "name", "twitter:card"), "summary_large_image");
  assert.equal(metaContent(html, "name", "twitter:title"), title);
  assert.equal(metaContent(html, "name", "twitter:description"), description);
  assert.equal(metaContent(html, "name", "twitter:image"), RIDE_SHARE_IMAGE);
  assert.ok(head(html).includes(`<link rel="canonical" href="${escapeHtml(expectedUrl)}"/>`));
  // Exactly one of each tag: nothing stale or conflicting is left behind.
  for (const key of ["og:title", "og:description", "og:url", "og:image", "og:type"]) {
    assert.equal(count(html, new RegExp(`property="${key}"`, "g")), 1, key);
  }
  for (const key of ["twitter:card", "twitter:title", "twitter:description", "twitter:image", "description"]) {
    assert.equal(count(html, new RegExp(`name="${key}"`, "g")), 1, key);
  }
  assert.equal(count(html, /<title>/g), 1);
  assert.equal(count(html, /rel="canonical"/g), 1);
}

test("share link returns 200 HTML with token-specific og:url and fixed branded tags", async () => {
  const { impl, calls } = templateFetch();
  const res = await get(`/ride-location/${TOKEN_A}`, impl);
  assert.equal(res.status, 200);
  assert.match(res.headers.get("content-type"), /^text\/html/);
  const html = await res.text();
  assertRidePreview(html, `${ORIGIN}/ride-location/${TOKEN_A}`);
  // The page itself (assets, RSC payload) is untouched.
  assert.ok(html.includes('<script src="/_next/static/chunks/main.js" async=""></script>'));
  assert.ok(html.includes('<link rel="stylesheet" href="/_next/static/css/app.css"/>'));
  assert.ok(html.includes("self.__next_f.push"));
  // Template is fetched once, token-free, without forwarding cookies.
  assert.equal(calls.length, 1);
  assert.equal(calls[0].input, `${ORIGIN}/ride-location`);
  assert.deepEqual(calls[0].init.headers, { accept: "text/html" });
});

test("trailing slash and query string still give the canonical token URL", async () => {
  const { impl } = templateFetch();
  const html = await (await get(`/ride-location/${TOKEN_A}/?utm_source=whatsapp`, impl)).text();
  assert.equal(metaContent(html, "property", "og:url"), `${ORIGIN}/ride-location/${TOKEN_A}`);
});

test("different tokens never share metadata, also when served concurrently", async () => {
  const { impl } = templateFetch();
  const [a, b] = await Promise.all([get(`/ride-location/${TOKEN_A}`, impl), get(`/ride-location/${TOKEN_B}`, impl)]);
  const [htmlA, htmlB] = [await a.text(), await b.text()];
  assert.equal(metaContent(htmlA, "property", "og:url"), `${ORIGIN}/ride-location/${TOKEN_A}`);
  assert.equal(metaContent(htmlB, "property", "og:url"), `${ORIGIN}/ride-location/${TOKEN_B}`);
  assert.ok(!htmlA.includes(TOKEN_B));
  assert.ok(!htmlB.includes(TOKEN_A));
});

test("token-specific HTML is never stored by a shared cache", async () => {
  const { impl } = templateFetch();
  const res = await get(`/ride-location/${TOKEN_A}`, impl);
  assert.match(res.headers.get("cache-control"), /no-store/);
  assert.match(res.headers.get("cache-control"), /private/);
  assert.equal(res.headers.get("cdn-cache-control"), "no-store");
  assert.equal(res.headers.get("cloudflare-cdn-cache-control"), "no-store");
  assert.equal(res.headers.get("etag"), null);
});

test("unknown, ended or revoked tokens get the same 200 branded preview (no ride lookup)", async () => {
  const { impl, calls } = templateFetch();
  const res = await get("/ride-location/doesnotexist000000000000000000000", impl);
  assert.equal(res.status, 200);
  assertRidePreview(await res.text(), `${ORIGIN}/ride-location/doesnotexist000000000000000000000`);
  assert.ok(calls.every((c) => !String(c.input).includes("/api/")), "worker must not call the ride API");
});

test("hostile path segments are never reflected raw; og:url falls back to /ride-location", async () => {
  const { impl } = templateFetch();
  for (const path of [
    `/ride-location/'onmouseover='alert(1)`,
    `/ride-location/%22%3E%3Cscript%3Ealert(1)%3C%2Fscript%3E`,
    `/ride-location/${"a".repeat(129)}`,
  ]) {
    const res = await get(path, impl);
    assert.equal(res.status, 200, path);
    const html = await res.text();
    assertRidePreview(html, `${ORIGIN}/ride-location`);
    assert.ok(!html.includes("alert(1)"), path);
  }
});

test("HEAD returns headers only", async () => {
  const { impl } = templateFetch();
  const res = await get(`/ride-location/${TOKEN_A}`, impl, "HEAD");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "");
});

test("other paths and methods pass straight through to the origin", async () => {
  for (const [path, method] of [
    ["/ride-location", "GET"],
    ["/ride-location?shareToken=" + TOKEN_A, "GET"],
    ["/ride-location/", "GET"],
    ["/ride-location/a/b", "GET"],
    ["/_next/static/chunks/main.js", "GET"],
    ["/og/default.jpg", "GET"],
    [`/ride-location/${TOKEN_A}`, "POST"],
  ]) {
    const { impl, calls } = templateFetch();
    const res = await get(path, impl, method);
    assert.equal(await res.text(), "passthrough", `${method} ${path}`);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].input, `${ORIGIN}${path}`);
  }
});

test("template unavailable: still 200 with full preview tags and a link to the page", async () => {
  for (const failing of [
    templateFetch("down", { status: 503 }).impl,
    templateFetch("{}", { type: "application/json" }).impl,
    async () => {
      throw new Error("network");
    },
  ]) {
    const res = await get(`/ride-location/${TOKEN_A}`, failing);
    assert.equal(res.status, 200);
    const html = await res.text();
    assertRidePreview(html, `${ORIGIN}/ride-location/${TOKEN_A}`);
    assert.ok(html.includes(`href="/ride-location?shareToken=${TOKEN_A}"`));
  }
});

test("TP-1333 staging link: og:url keeps ?env=staging, distinct from the production link for the same token", async () => {
  const { impl, calls } = templateFetch();
  const staging = await (await get(`/ride-location/${TOKEN_A}?env=staging`, impl)).text();
  const prod = await (await get(`/ride-location/${TOKEN_A}`, impl)).text();
  assertRidePreview(staging, `${ORIGIN}/ride-location/${TOKEN_A}?env=staging`);
  assertRidePreview(prod, `${ORIGIN}/ride-location/${TOKEN_A}`);
  // Other parameters are still dropped; the template fetch never carries the marker or token.
  const withUtm = await (await get(`/ride-location/${TOKEN_A}?utm_source=whatsapp&env=staging`, impl)).text();
  assert.equal(metaContent(withUtm, "property", "og:url"), `${ORIGIN}/ride-location/${TOKEN_A}?env=staging`);
  assert.ok(calls.every((c) => c.input === `${ORIGIN}/ride-location`));
});

test("TP-1333 invalid environment markers never yield a token URL in metadata", async () => {
  const { impl } = templateFetch();
  for (const query of ["?env=production", "?env=Staging", "?env=", "?env=staging&env=staging", "?env=staging%00", "?env=%22%3E%3Cscript%3E"]) {
    const res = await get(`/ride-location/${TOKEN_A}${query}`, impl);
    assert.equal(res.status, 200, query);
    const html = await res.text();
    assertRidePreview(html, `${ORIGIN}/ride-location`);
    assert.ok(!html.includes("<script>alert") && !html.includes('"><script>'), query);
  }
});

test("TP-1333 template unavailable: fallback link keeps the staging marker", async () => {
  const res = await get(`/ride-location/${TOKEN_A}?env=staging`, templateFetch("down", { status: 503 }).impl);
  const html = await res.text();
  assertRidePreview(html, `${ORIGIN}/ride-location/${TOKEN_A}?env=staging`);
  assert.ok(html.includes(`href="/ride-location?shareToken=${TOKEN_A}&amp;env=staging"`));
  assert.ok(html.includes(`location.replace("/ride-location?shareToken=${TOKEN_A}&env=staging")`));
});

test("shareEnvironmentFromSearch", () => {
  assert.equal(shareEnvironmentFromSearch(""), "unmarked");
  assert.equal(shareEnvironmentFromSearch("?utm_source=x"), "unmarked");
  assert.equal(shareEnvironmentFromSearch("?env=staging"), "staging");
  assert.equal(shareEnvironmentFromSearch("?a=1&env=staging"), "staging");
  for (const q of ["?env=", "?env=STAGING", "?env=production", "?env=staging&env=staging", "?env=staging%20"]) {
    assert.equal(shareEnvironmentFromSearch(q), "invalid", q);
  }
});

test("shareTokenFromPath", () => {
  assert.equal(shareTokenFromPath(`/ride-location/${TOKEN_A}`), TOKEN_A);
  assert.equal(shareTokenFromPath(`/ride-location/${TOKEN_A}/`), TOKEN_A);
  assert.equal(shareTokenFromPath("/ride-location/bad%20token"), "");
  assert.equal(shareTokenFromPath("/ride-location"), null);
  assert.equal(shareTokenFromPath("/ride-location/"), null);
  assert.equal(shareTokenFromPath("/ride-location/a/b"), null);
  assert.equal(shareTokenFromPath("/blog/1"), null);
});

const builtTemplate = process.env.RIDE_LOCATION_TEMPLATE;
test("real exported page: tags replaced once, rest of the document byte-identical", { skip: !builtTemplate || !existsSync(builtTemplate) }, () => {
  const original = readFileSync(builtTemplate, "utf8");
  const url = `${ORIGIN}/ride-location/${TOKEN_A}`;
  const html = injectRideShareMeta(original, url);
  assert.ok(html, "template must have a <head>");
  assertRidePreview(html, url);
  const afterHead = (s) => s.slice(s.search(/<\/head>/i));
  assert.equal(afterHead(html), afterHead(original));
  // Only preview tags were removed from <head>: every script/style/link is kept.
  const assets = (s) => head(s).match(/<(script|link(?![^>]*canonical))\b[^>]*>/gi) || [];
  assert.deepEqual(assets(html), assets(original));
});

test("worker entry exports only its default handler (workerd rejects other named exports)", async () => {
  assert.deepEqual(Object.keys(workerEntry), ["default"]);
  assert.equal(typeof workerEntry.default.fetch, "function");
});
