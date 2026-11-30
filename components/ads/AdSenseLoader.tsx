"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { getAdSenseClient, isAdSenseTest, isAdsAllowedPath } from "@/lib/ads/config";

export default function AdSenseLoader() {
  const pathname = usePathname();
  if (!isAdsAllowedPath(pathname)) return null;
  const client = getAdSenseClient();

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy={isAdSenseTest() ? "afterInteractive" : "lazyOnload"}
    />
  );
}
