import React from "react";
import type { Metadata } from "next";
import Script from "next/script";
import { Poppins } from "next/font/google";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import AppSplashLoader from "@/components/AppSplashLoader";
import AdSenseLoader from "@/components/ads/AdSenseLoader";
import TpGradientDefs from "@/components/common/TpGradientDefs";
import SmoothScroll from "@/components/SmoothScroll";
import MetaPixel from "@/components/analytics/MetaPixel";
import { getSiteUrl } from "@/lib/blogShare";
import { ogImage, ogImageUrl } from "@/lib/pageMetadata";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
  fallback: ["system-ui", "arial"],
  adjustFontFallback: false,
});

// Google Tag Manager containers loaded on every page. Both share window.dataLayer.
const GTM_CONTAINER_IDS = [
  "GTM-5DX45P56", // Google Analytics (G-9ZBRSZ4YVM)
  "GTM-MJNK9W43", // Google Ads (AW-18454477499)
];

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Traveling Partner — One app, every way to move",
    template: "%s | Traveling Partner",
  },
  description:
    "Book taxis, pool rides, deliveries, logistics, and trips across Pakistan — upfront fares and live tracking.",
  alternates: { canonical: getSiteUrl() },
  openGraph: {
    type: "website",
    siteName: "Traveling Partner",
    title: "Traveling Partner — One app, every way to move",
    description:
      "Book taxis, pool rides, deliveries, logistics, and trips across Pakistan — upfront fares and live tracking.",
    url: getSiteUrl(),
    locale: "en_US",
    images: [ogImage("home", "Traveling Partner — One app, every way to move")],
  },
  twitter: {
    card: "summary_large_image",
    title: "Traveling Partner — One app, every way to move",
    description:
      "Book taxis, pool rides, deliveries, logistics, and trips across Pakistan — upfront fares and live tracking.",
    images: [ogImageUrl("home")],
  },
  other: {
    "google-adsense-account": "ca-pub-9237873671718047",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-hidden" suppressHydrationWarning>
      <body
        className={`${poppins.variable} font-poppins antialiased bg-white text-gray-900 flex min-h-screen flex-col overflow-x-hidden`}
        suppressHydrationWarning
      >
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        {GTM_CONTAINER_IDS.map((id) => (
          <Script
            key={id}
            src={`https://www.googletagmanager.com/gtm.js?id=${id}`}
            strategy="afterInteractive"
          />
        ))}
        <noscript>
          {GTM_CONTAINER_IDS.map((id) => (
            <iframe
              key={id}
              src={`https://www.googletagmanager.com/ns.html?id=${id}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title={`Google Tag Manager ${id}`}
            />
          ))}
        </noscript>
        <MetaPixel />
        <SmoothScroll />
        <AdSenseLoader />
        <TpGradientDefs />
        <AppSplashLoader />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#0b0b0b] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:tp-gradient-text focus:outline-none tp-gradient-ring [--tp-ring-w:2px] focus:tp-ring-visible"
        >
          Skip to content
        </a>

        {/* Top Navigation */}
        <Navigation />

        {/* Page Content */}
        <main id="main-content" className="flex-1 min-w-0 overflow-x-hidden">
          {children}
        </main>

        {/* Footer (Always at Bottom) */}
        <Footer />
      </body>
    </html>
  );
}
