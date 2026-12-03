/**
 * Public ride-location API origin, per website host:
 *  - traveling-partner.com / www → production API (always, whatever the env says:
 *    the production site's NEXT_PUBLIC_API_BASE_URL is not the ride API);
 *  - any other host → NEXT_PUBLIC_API_BASE_URL when it is set, else the staging
 *    API for a staging-named host;
 *  - a non-production host never uses the production API, and an unresolved
 *    host gets null (no requests) instead of falling back to production.
 *
 * TP-1333 staging links: the staging backend has no website of its own yet,
 * so it hands out https://traveling-partner.com/ride-location/{token}?env=staging.
 * On ANY host that exact marker selects the staging API (a fixed origin,
 * never configuration). Any other `env` value (or more than one) selects no
 * API at all: the page shows the ended state and sends the token nowhere.
 * Links without `env` behave exactly as before. Only the ride-location page
 * uses this module; every other page keeps its own API settings.
 */

export const PRODUCTION_RIDE_API_ORIGIN = "https://api.traveling-partner.com";
export const STAGING_RIDE_API_ORIGIN = "https://staging.api.traveling-partner.com";

const PRODUCTION_SITE_HOSTS = new Set(["traveling-partner.com", "www.traveling-partner.com"]);
const PRODUCTION_API_HOSTS = new Set(["api.traveling-partner.com"]);

/** Query parameter and the one value the staging backend puts on its share links. */
export const RIDE_SHARE_ENV_PARAM = "env";
export const STAGING_SHARE_ENV = "staging";

export type RideShareEnvironment = "unmarked" | "staging" | "invalid";

/** Reads the share-link environment marker from a query string ("?a=b" or "a=b"). */
export function rideShareEnvironmentFromSearch(search: string | null | undefined): RideShareEnvironment {
  const raw = search ?? "";
  const params = new URLSearchParams(raw.startsWith("?") ? raw.slice(1) : raw);
  const values = params.getAll(RIDE_SHARE_ENV_PARAM);
  if (values.length === 0) return "unmarked";
  return values.length === 1 && values[0] === STAGING_SHARE_ENV ? "staging" : "invalid";
}

/** "https://host[:port][/api]" → "https://host[:port]"; null when not an http(s) URL. */
function toApiOrigin(configured: string | null | undefined): string | null {
  const value = configured?.trim();
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.origin;
  } catch {
    return null;
  }
}

function isProductionApi(origin: string): boolean {
  return PRODUCTION_API_HOSTS.has(new URL(origin).hostname.replace(/\.+$/, "").toLowerCase());
}

/** Pure resolver (unit-tested). `hostname` is window.location.hostname, or null outside a browser. */
export function resolveRideLocationApiOrigin(
  hostname: string | null | undefined,
  configuredApiBase: string | null | undefined,
  shareEnvironment: RideShareEnvironment = "unmarked"
): string | null {
  if (shareEnvironment === "staging") return STAGING_RIDE_API_ORIGIN;
  if (shareEnvironment === "invalid") return null;

  const host = (hostname || "").trim().replace(/\.+$/, "").toLowerCase();
  if (PRODUCTION_SITE_HOSTS.has(host)) return PRODUCTION_RIDE_API_ORIGIN;

  const configured = toApiOrigin(configuredApiBase);
  if (configured) return isProductionApi(configured) ? null : configured;

  if (host.includes("stagging") || host.includes("staging")) return STAGING_RIDE_API_ORIGIN;
  return null;
}

/**
 * Direct `process.env.NEXT_PUBLIC_…` access so Next inlines the value into the
 * browser bundle (an indirect `globalThis.process?.env` read is not inlined and
 * was always undefined in the browser).
 */
function configuredApiBase(): string | undefined {
  return process.env.NEXT_PUBLIC_API_BASE_URL;
}

/** Null = no ride API for this host; callers must not make requests. */
export function getRideLocationApiOrigin(): string | null {
  const hostname = typeof window !== "undefined" ? window.location.hostname : null;
  const search = typeof window !== "undefined" ? window.location.search : null;
  return resolveRideLocationApiOrigin(hostname, configuredApiBase(), rideShareEnvironmentFromSearch(search));
}

function requireRideLocationApiOrigin(): string {
  const origin = getRideLocationApiOrigin();
  if (!origin) throw new Error("Ride location API origin is not configured for this host.");
  return origin;
}

export function getRideLocationWsOrigin(): string {
  return requireRideLocationApiOrigin();
}

function wsScheme(origin: string): string {
  return origin.startsWith("http://") ? "ws" : "wss";
}

/** WebSocket URL. Caller must pass the token — do not log the result. */
export function buildRideLocationSocketUrl(token: string): string {
  const origin = getRideLocationWsOrigin();
  const host = origin.replace(/^https?:\/\//, "");
  const params = new URLSearchParams({ shareToken: token });
  return `${wsScheme(origin)}://${host}/ws/ride-location?${params.toString()}`;
}

export function buildRideLocationSnapshotUrl(token: string): string {
  const origin = requireRideLocationApiOrigin();
  return `${origin}/api/ridePlans/location-share/${encodeURIComponent(token)}/snapshot`;
}

export function buildRideLocationCurrentUrl(token: string): string {
  const origin = requireRideLocationApiOrigin();
  return `${origin}/api/ridePlans/location-share/${encodeURIComponent(token)}/current`;
}
