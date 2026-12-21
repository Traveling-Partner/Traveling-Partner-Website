"use client";

import { usePathname } from "next/navigation";
import { preconnect } from "react-dom";
import { getAdSenseClient, isAdsAllowedPath } from "@/lib/ads/config";

// A plain async <script> is hoisted by React 19 into <head> of the exported
// HTML, so the browser starts AdSense with the page instead of after
// hydration (next/script "afterInteractive"). It also avoids AdSense's
// "head tag doesn't support data-nscript attribute" warning.
export default function AdSenseLoader() {
  const pathname = usePathname();
  if (!isAdsAllowedPath(pathname)) return null;
  const client = getAdSenseClient();
  const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;

  // Hosts AdSense contacts right after its script runs: ad requests and creatives.
  preconnect("https://pagead2.googlesyndication.com", { crossOrigin: "anonymous" });
  preconnect("https://googleads.g.doubleclick.net", { crossOrigin: "anonymous" });
  preconnect("https://tpc.googlesyndication.com", { crossOrigin: "anonymous" });

  return <script id="google-adsense" async src={src} crossOrigin="anonymous" />;
}
