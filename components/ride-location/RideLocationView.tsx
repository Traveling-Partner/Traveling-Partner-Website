"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Flag } from "lucide-react";
import LiveTripHeader from "@/components/live-trip/LiveTripHeader";
import TripLoadingState from "@/components/live-trip/TripLoadingState";
import TripRouteBar from "@/components/live-trip/TripRouteBar";
import TripSpinner from "@/components/live-trip/TripSpinner";
import TripStateShell from "@/components/live-trip/TripStateShell";
import { useRideLocation } from "@/hooks/useRideLocation";
import {
  getDemoRideLocationView,
  isRideLocationDemoToken,
} from "@/lib/rideLocation/demoPayload";
import { firstName, hasLivePosition } from "@/lib/rideLocation/parse";
import {
  getRideShareTokenFromLocation,
  tokenFromSearch,
} from "@/lib/rideLocation/token";
import type { ConnectionState } from "@/lib/liveTrip/types";
import {
  RIDE_ENDED_TITLE,
  type RideLocationConnection,
  type RideLocationPageState,
} from "@/lib/rideLocation/types";
import RideLocationPanel from "./RideLocationPanel";

const RideLocationMap = dynamic(() => import("./RideLocationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#f3f2ee]">
      <TripSpinner label="Loading map…" />
    </div>
  ),
});

function toHeaderConnection(connection: RideLocationConnection): ConnectionState | undefined {
  if (connection === "reconnecting") return "reconnecting";
  if (connection === "live" || connection === "polling") return "live";
  return undefined;
}

type EndedPageState = Extract<
  RideLocationPageState,
  "invalid" | "expired" | "ended" | "completed" | "cancelled"
>;

function isEndedPageState(state: RideLocationPageState): state is EndedPageState {
  return (
    state === "invalid" ||
    state === "expired" ||
    state === "ended" ||
    state === "completed" ||
    state === "cancelled"
  );
}

// Fixed copy per state. Server close reasons are not shown, and no route,
// driver or last-known position is rendered once a link has ended.
const ENDED_DESCRIPTION: Record<EndedPageState, string> = {
  invalid: "Live tracking for this ride is no longer available.",
  expired: "Live tracking for this ride is no longer available.",
  ended: "Live location sharing was stopped for this ride.",
  completed: "The trip is complete and live tracking has stopped.",
  cancelled: "This ride was cancelled and live tracking has stopped.",
};

function waitingLabel(partnerName: string | null): string {
  const name = firstName(partnerName);
  return name ? `Waiting for ${name}'s location` : "Waiting for live location";
}

export default function RideLocationView() {
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const fromQuery = tokenFromSearch(searchParams?.toString() ?? "");
    setToken(fromQuery || getRideShareTokenFromLocation());
    setReady(true);
  }, [searchParams]);

  const isDemo = isRideLocationDemoToken(token);
  const live = useRideLocation(token, ready && !isDemo);
  const pageState = isDemo ? "live" : live.pageState;
  const data = isDemo ? getDemoRideLocationView() : live.data;
  const connection = isDemo ? "live" : live.connection;

  if (!ready || pageState === "connecting") {
    return (
      <div className="flex min-h-dvh flex-col">
        <LiveTripHeader showLiveBadge={false} />
        <TripLoadingState label="Connecting…" />
      </div>
    );
  }

  if (isEndedPageState(pageState)) {
    return (
      <div className="flex min-h-dvh flex-col">
        <LiveTripHeader showLiveBadge={false} />
        <TripStateShell
          icon={<Flag className="h-7 w-7" />}
          iconTone="brand"
          title={RIDE_ENDED_TITLE}
          description={ENDED_DESCRIPTION[pageState]}
          ctaLabel="Go to Traveling Partner"
        />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-dvh flex-col">
        <LiveTripHeader showLiveBadge={false} />
        <TripLoadingState label="Connecting…" />
      </div>
    );
  }

  const pickupLabel = data.pickupAddress || "Pickup";
  const dropoffLabel = data.dropoffAddress || "Drop-off";

  return (
    <div className="flex min-h-dvh w-full flex-col lg:h-dvh lg:overflow-hidden">
      <LiveTripHeader
        connection={toHeaderConnection(connection)}
        lastUpdatedAt={data.lastUpdatedAt ?? undefined}
        showLiveBadge={pageState === "live"}
      />

      <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
        <div className="flex flex-col lg:min-w-0 lg:flex-1">
          {(data.pickupAddress || data.dropoffAddress) && (
            <TripRouteBar
              pickup={{
                lat: data.pickupLatitude ?? 0,
                lng: data.pickupLongitude ?? 0,
                label: pickupLabel,
                address: data.pickupAddress || pickupLabel,
              }}
              destination={{
                lat: data.dropoffLatitude ?? 0,
                lng: data.dropoffLongitude ?? 0,
                label: dropoffLabel,
                address: data.dropoffAddress || dropoffLabel,
              }}
            />
          )}

          <div className="sticky top-14 z-10 h-[30vh] w-full shrink-0 bg-[#f7f6f1] p-2.5 sm:top-16 sm:h-[34vh] sm:p-3 lg:relative lg:top-0 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-5">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#eceae4] shadow-[0_6px_20px_rgba(11,11,11,0.08)]">
              <RideLocationMap
                data={data}
                frozen={false}
                demoDrive={
                  token?.trim().toLowerCase() === "demo" ||
                  token?.trim().toLowerCase() === "demo-active" ||
                  token?.trim().toLowerCase() === "demo-bike"
                }
                waitingLabel={waitingLabel(data.partnerName)}
                className="h-full w-full"
              />
            </div>
          </div>
        </div>

        <RideLocationPanel data={data} pageState={pageState} preview={isDemo} />
      </div>

      {pageState === "live" && !hasLivePosition(data) ? (
        <span className="sr-only">Waiting for a live location update.</span>
      ) : null}
    </div>
  );
}
