# Ride-location share links at the edge (TP-1333)

A dependency-free Cloudflare Worker that makes `/ride-location/{token}` work on
the static DigitalOcean site and gives link previews (WhatsApp, Facebook, X)
token-specific tags in the first HTML response.

**Status: not deployed.** Nothing here is wired into the Next.js build or into
Cloudflare. Deploying it is a separate, approved step.

| File | Purpose |
| --- | --- |
| `worker.mjs` | Worker entry. **Default export only** — workerd treats every named export of the main module as an entrypoint and refuses to start otherwise (verified locally in workerd). |
| `ride-share-html.mjs` | Request handling, tag injection, escaping, fallback page. |
| `worker.test.mjs` | `node:test` suite (also run by `yarn test`). |

## Behaviour

| Request | Result |
| --- | --- |
| `GET/HEAD /ride-location/{token}` (and `/{token}/`) | 200, the exported `/ride-location` page with one fixed set of title / description / canonical / `og:*` / `twitter:*` tags; `og:url` and canonical = `{origin}/ride-location/{token}` |
| unknown, ended, revoked or completed token | same 200 page and preview (the worker never calls the ride API); the page then shows "This ride has ended" |
| token that is not `[A-Za-z0-9_-]{1,128}` | same 200 page; `og:url` = `{origin}/ride-location` (never reflected) |
| exported page unavailable / not HTML | 200 minimal page with the same tags and a link to `/ride-location?shareToken=…`; no upstream error text |
| anything else (`/ride-location`, `/ride-location?shareToken=…`, `/ride-location/a/b`, assets, other methods) | passed through to the origin unchanged |

Token-specific responses are `Cache-Control: private, no-store` plus
`CDN-Cache-Control` / `Cloudflare-CDN-Cache-Control: no-store`, so no shared
cache can serve one token's HTML for another. The template fetch is
`/ride-location` — no token, query or cookies — and that path is outside the
route, so the Worker never invokes itself.

## Tests

```sh
yarn test
# same checks against a real build's page:
RIDE_LOCATION_TEMPLATE=out/ride-location.html node --test edge/ride-location-worker/worker.test.mjs
```

## Proposed production deployment (needs approval + Cloudflare access)

`wrangler.toml` (deliberately not committed, so nothing can be deployed by accident):

```toml
name = "tp-ride-location-preview"
main = "edge/ride-location-worker/worker.mjs"
compatibility_date = "2025-11-01"
workers_dev = false
routes = [
  { pattern = "traveling-partner.com/ride-location/*",     zone_name = "traveling-partner.com" },
  { pattern = "www.traveling-partner.com/ride-location/*", zone_name = "traveling-partner.com" },
]
```

No bindings, secrets or environment variables. `TEMPLATE_ORIGIN` is for
local testing only and must not be set in Cloudflare.

Checks after deploying:

```sh
curl -s https://traveling-partner.com/ride-location/<dummy-32-hex> | grep -E 'og:(url|title|image)|twitter:card'
curl -sI https://traveling-partner.com/ride-location/<dummy-32-hex>   # 200, cache-control: private, no-store
curl -sI "https://traveling-partner.com/ride-location?shareToken=x"   # unchanged
```

Then re-scrape a link in the Facebook Sharing Debugger (WhatsApp caches previews per URL).

**Rollback:** delete the two routes (or the Worker). The site immediately falls
back to today's behaviour: `404.html` redirects to `/ride-location?shareToken=…`.

## Staging

A Worker route only runs on a hostname proxied by the Cloudflare zone, so it
cannot front a bare `*.ondigitalocean.app` domain. Staging needs a proxied
hostname under `traveling-partner.com` (proposal: `staging.traveling-partner.com`)
and its own route, e.g. in the same `wrangler.toml`:

```toml
[env.staging]
name = "tp-ride-location-preview-staging"
routes = [
  { pattern = "staging.traveling-partner.com/ride-location/*", zone_name = "traveling-partner.com" },
]
```

Keep `RIDE_SHARE_TITLE` / `RIDE_SHARE_DESCRIPTION` in `ride-share-html.mjs` in
sync with `app/ride-location/page.tsx`.
