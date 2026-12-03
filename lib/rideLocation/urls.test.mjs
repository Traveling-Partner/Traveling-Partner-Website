// Run: node --test lib/rideLocation/urls.test.mjs   (Node 22.6+ strips TS types)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PRODUCTION_RIDE_API_ORIGIN,
  STAGING_RIDE_API_ORIGIN,
  resolveRideLocationApiOrigin as resolve,
  rideShareEnvironmentFromSearch as shareEnv,
} from "./urls.ts";

const LOCAL_API = "http://localhost:8080/api";

test("production website always uses the production ride API, whatever the env says", () => {
  for (const host of ["traveling-partner.com", "www.traveling-partner.com", "WWW.Traveling-Partner.com", "traveling-partner.com."]) {
    assert.equal(resolve(host, undefined), PRODUCTION_RIDE_API_ORIGIN, host);
    // The production app's NEXT_PUBLIC_API_BASE_URL currently points at staging.
    assert.equal(resolve(host, "https://staging.api.traveling-partner.com/api"), PRODUCTION_RIDE_API_ORIGIN, host);
  }
});

test("staging website uses the staging API", () => {
  assert.equal(resolve("staging.traveling-partner.com", undefined), STAGING_RIDE_API_ORIGIN);
  assert.equal(resolve("stagging-website-env-jrcop.ondigitalocean.app", undefined), STAGING_RIDE_API_ORIGIN);
  assert.equal(resolve("staging.traveling-partner.com", "https://staging.api.traveling-partner.com/api"), STAGING_RIDE_API_ORIGIN);
});

test("local website uses the explicitly configured backend", () => {
  assert.equal(resolve("localhost", LOCAL_API), "http://localhost:8080");
  assert.equal(resolve("127.0.0.1", "http://127.0.0.1:8080"), "http://127.0.0.1:8080");
  assert.equal(resolve("localhost", "https://staging.api.traveling-partner.com/api"), STAGING_RIDE_API_ORIGIN);
});

test("local or staging never fall back to production", () => {
  // Nothing configured on an unknown host: no API at all (was: production).
  assert.equal(resolve("localhost", undefined), null);
  assert.equal(resolve("localhost", ""), null);
  assert.equal(resolve("preview.example.test", undefined), null);
  assert.equal(resolve(null, undefined), null);
  // Explicitly pointing a non-production host at the production API is refused.
  for (const prodApi of ["https://api.traveling-partner.com/api", "https://api.traveling-partner.com", "https://API.traveling-partner.com./api"]) {
    assert.equal(resolve("localhost", prodApi), null, prodApi);
    assert.equal(resolve("staging.traveling-partner.com", prodApi), null, prodApi);
  }
});

test("malformed configuration is ignored, not used as an origin", () => {
  assert.equal(resolve("localhost", "not a url"), null);
  assert.equal(resolve("localhost", "ftp://localhost:8080"), null);
  assert.equal(resolve("staging.traveling-partner.com", "not a url"), STAGING_RIDE_API_ORIGIN);
});

// ===== TP-1333: staging links opened on the production website =====

test("staging-marked link on the production website uses the staging API", () => {
  for (const host of ["traveling-partner.com", "www.traveling-partner.com", "TRAVELING-PARTNER.COM."]) {
    assert.equal(resolve(host, "https://api.traveling-partner.com/api", shareEnv("?env=staging")), STAGING_RIDE_API_ORIGIN, host);
    assert.equal(resolve(host, undefined, shareEnv("?utm_source=wa&env=staging")), STAGING_RIDE_API_ORIGIN, host);
  }
});

test("staging marker always means the fixed staging API, never configuration", () => {
  assert.equal(resolve("localhost", LOCAL_API, "staging"), STAGING_RIDE_API_ORIGIN);
  assert.equal(resolve("staging.traveling-partner.com", "https://api.traveling-partner.com/api", "staging"), STAGING_RIDE_API_ORIGIN);
  assert.notEqual(resolve("traveling-partner.com", undefined, "staging"), PRODUCTION_RIDE_API_ORIGIN);
});

test("unmarked production link on the production website keeps the production API", () => {
  assert.equal(resolve("traveling-partner.com", undefined, shareEnv("")), PRODUCTION_RIDE_API_ORIGIN);
  assert.equal(resolve("traveling-partner.com", undefined, shareEnv("?shareToken=abc&utm_source=wa")), PRODUCTION_RIDE_API_ORIGIN);
  assert.equal(resolve("www.traveling-partner.com", "https://staging.api.traveling-partner.com/api", shareEnv(null)), PRODUCTION_RIDE_API_ORIGIN);
  // Two-argument calls (no marker) are unchanged.
  assert.equal(resolve("traveling-partner.com", undefined), PRODUCTION_RIDE_API_ORIGIN);
});

test("invalid environment markers select no API (no request, ended state)", () => {
  for (const q of ["?env=", "?env=production", "?env=Staging", "?env=STAGING", "?env=staging%20", "?env=staging&env=staging", "?env=stagingx", "?env=https://evil.test"]) {
    assert.equal(shareEnv(q), "invalid", q);
    assert.equal(resolve("traveling-partner.com", undefined, shareEnv(q)), null, q);
    assert.equal(resolve("staging.traveling-partner.com", "https://staging.api.traveling-partner.com/api", shareEnv(q)), null, q);
    assert.equal(resolve("localhost", LOCAL_API, shareEnv(q)), null, q);
  }
});

test("marker parsing", () => {
  assert.equal(shareEnv(undefined), "unmarked");
  assert.equal(shareEnv("?shareToken=abc"), "unmarked");
  assert.equal(shareEnv("env=staging"), "staging");
  assert.equal(shareEnv("?shareToken=abc&env=staging"), "staging");
});
