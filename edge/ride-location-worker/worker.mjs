/**
 * Cloudflare Worker entry for /ride-location/{token} (TP-1333).
 * Only a default export here: workerd treats every named export of the main
 * module as an entrypoint. Behaviour and docs: ride-share-html.mjs, README.md.
 */
import { handleRequest } from "./ride-share-html.mjs";

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
