import type { Metadata } from "next";
import NotFoundPage from "@/components/404Page";

export const metadata: Metadata = {
  title: "404 — Page not found | Traveling Partner",
  description: "Looks like you're off route. Let's get you back on track.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      {/* Static hosts serve this 404.html for missing /blog/{id}.html.
          Send those URLs to the always-exported detail page (same API).
          /ride-location/{token} keeps its query string (TP-1333: ?env=staging
          must survive, or a staging link would be read from production). */}
      <script
        dangerouslySetInnerHTML={{
          __html: `(function(){try{var ride=location.pathname.match(/^\\/ride-location\\/([^/]+)\\/?$/);if(ride){var tok=decodeURIComponent(ride[1]||"").trim();if(tok){var q=location.search.length>1?"&"+location.search.slice(1):"";location.replace("/ride-location?shareToken="+encodeURIComponent(tok)+q);return;}}var m=location.pathname.match(/^\\/blog\\/([^/]+)\\/?$/);if(!m)return;var id=decodeURIComponent(m[1]||"").trim();if(!id||id.toLowerCase()==="detail")return;location.replace("/blog/detail?id="+encodeURIComponent(id));}catch(e){}})();`,
        }}
      />
      <NotFoundPage />
    </>
  );
}
