import { Suspense } from "react";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/blogShare";
import { ogImage, ogImageUrl } from "@/lib/pageMetadata";
import LiveTripHeader from "@/components/live-trip/LiveTripHeader";
import RideLocationView from "@/components/ride-location/RideLocationView";
import TripLoadingState from "@/components/live-trip/TripLoadingState";

// Fixed, generic preview: the share token is read in the browser only, so no
// rider, driver or location detail can reach a link preview. The same text is
// used for every token, live or ended. For /ride-location/{token} the edge
// worker (edge/ride-location-worker) re-emits these tags with the token's own
// og:url — keep RIDE_SHARE_TITLE / RIDE_SHARE_DESCRIPTION there in sync.
const RIDE_SHARE_TITLE = "Track Your Ride – Traveling Partner";
const RIDE_SHARE_DESCRIPTION =
  "Someone shared their live ride with you. Follow the trip in real time on Traveling Partner — no login required.";
const rideShareUrl = `${getSiteUrl()}/ride-location`;

export const metadata: Metadata = {
  // absolute: skip the root layout's "%s | Traveling Partner" template.
  title: { absolute: RIDE_SHARE_TITLE },
  description: RIDE_SHARE_DESCRIPTION,
  alternates: { canonical: rideShareUrl },
  openGraph: {
    title: RIDE_SHARE_TITLE,
    description: RIDE_SHARE_DESCRIPTION,
    url: rideShareUrl,
    siteName: "Traveling Partner",
    locale: "en_US",
    type: "website",
    images: [ogImage("default", RIDE_SHARE_TITLE)],
  },
  twitter: {
    card: "summary_large_image",
    title: RIDE_SHARE_TITLE,
    description: RIDE_SHARE_DESCRIPTION,
    images: [ogImageUrl("default")],
  },
  robots: { index: false, follow: false },
};

function RideLocationFallback() {
  return (
    <div className="flex min-h-dvh flex-col">
      <LiveTripHeader showLiveBadge={false} />
      <TripLoadingState />
    </div>
  );
}

/**
 * Public family share page. Backend links are /ride-location/{token}.
 * Static export cannot emit a file per token, so unknown paths hit 404.html
 * which immediately replaces to /ride-location?shareToken=… (see app/not-found.tsx).
 * The view also reads the token from the path, so a hosting rewrite to this
 * page keeps the pretty URL.
 */
export default function RideLocationPage() {
  return (
    <Suspense fallback={<RideLocationFallback />}>
      <RideLocationView />
    </Suspense>
  );
}
