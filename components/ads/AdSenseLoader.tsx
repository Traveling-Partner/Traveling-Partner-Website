"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { preload } from "react-dom";
import { getAdSenseClient, isAdsAllowedPath } from "@/lib/ads/config";

export default function AdSenseLoader() {
  const pathname = usePathname();
  if (!isAdsAllowedPath(pathname)) return null;
  const client = getAdSenseClient();
  const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`;
  preload(src, { as: "script", crossOrigin: "anonymous" });

  return (
    <Script
      id="google-adsense"
      async
      src={src}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
