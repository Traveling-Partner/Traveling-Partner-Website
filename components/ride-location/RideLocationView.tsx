"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, MapPinOff, TimerOff } from "lucide-react";
import LiveTripHeader from "@/components/live-trip/LiveTripHeader";
import TPLoader from "@/components/TPLoader";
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
import type { RideLocationConnection } from "@/lib/rideLocation/types";
import RideLocationLoading from "./RideLocationLoading";
import RideLocationPanel from "./RideLocationPanel";

const MINIMUM_STARTUP_LOADER_MS = 450;

const RideLocationMap = dynamic(() => import("./RideLocationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-[#f3f2ee]">
      <TPLoader size={60} />
    </div>
  ),
});

function RideStop({ label, address, icon }: { label: string; address: string; icon: string }) {
  return (
    <div className="flex min-w-0 items-center gap-2.5 rounded-xl bg-[#f7f6f1] px-2.5 py-2 sm:px-3">
      <img src={icon} alt="" width={34} height={34} className="h-[34px] w-[34px] shrink-0" />
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-[#625f55]">{label}</p>
        <p className="break-words text-sm font-semibold leading-snug text-[#0b0b0b]">{address}</p>
      </div>
    </div>
  );
}

function toHeaderConnection(connection: RideLocationConnection): ConnectionState | undefined {
  if (connection === "reconnecting") return "reconnecting";
  if (connection === "live" || connection === "polling") return "live";
  return undefined;
}

function waitingLabel(partnerName: string | null): string {
  const name = firstName(partnerName);
  return name ? `Waiting for ${name}'s location` : "Waiting for live location";
}

export default function RideLocationView() {
  const searchParams = useSearchParams();
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [showStartupLoader, setShowStartupLoader] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowStartupLoader(false), MINIMUM_STARTUP_LOADER_MS);
    return () => window.clearTimeout(timer);
  }, []);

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
  const closeReason = isDemo ? null : live.closeReason;

  if (showStartupLoader || !ready || pageState === "connecting") {
    return <RideLocationLoading />;
  }

  if (pageState === "invalid") {
    return (
      <div className="flex min-h-dvh flex-col">
        <LiveTripHeader showLiveBadge={false} />
        <TripStateShell
          icon={<MapPinOff className="h-7 w-7" />}
          iconTone="danger"
          title="This link is no longer active"
          description={
            closeReason ||
            "This tracking link is invalid, expired, or sharing was stopped."
          }
          ctaLabel="Go to Traveling Partner"
        />
      </div>
    );
  }

  if (pageState === "expired") {
    return (
      <div className="flex min-h-dvh flex-col">
        <LiveTripHeader showLiveBadge={false} />
        <TripStateShell
          icon={<TimerOff className="h-7 w-7" />}
          iconTone="brand"
          title="This link is no longer active"
          description={
            closeReason ||
            "This tracking link has expired or sharing was stopped."
          }
          ctaLabel="Go to Traveling Partner"
        />
      </div>
    );
  }

  if (!data) {
    return <RideLocationLoading />;
  }

  const pickupLabel = data.pickupAddress || "Pickup";
  const dropoffLabel = data.dropoffAddress || "Drop-off";
  const frozen =
    pageState === "ended" || pageState === "completed" || pageState === "cancelled";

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
            <section
              aria-label="Ride route"
              className="grid shrink-0 gap-2 border-b border-[#eceae4] bg-white px-2.5 py-2.5 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:items-center sm:gap-3 sm:px-3 lg:px-5"
            >
              <RideStop label="Pickup" address={pickupLabel} icon="/images/ride-map-pickup-pin.png" />
              <ArrowRight aria-hidden="true" className="hidden h-4 w-4 text-[#6f6e68] sm:block" />
              <RideStop label="Drop-off" address={dropoffLabel} icon="/images/ride-map-dropoff-pin.png" />
            </section>
          )}

          <div className="sticky top-14 z-10 h-[30vh] w-full shrink-0 bg-[#f7f6f1] p-2.5 sm:top-16 sm:h-[34vh] sm:p-3 lg:relative lg:top-0 lg:h-auto lg:min-h-0 lg:flex-1 lg:p-5">
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#eceae4] shadow-[0_6px_20px_rgba(11,11,11,0.08)]">
              <RideLocationMap
                data={data}
                frozen={frozen}
                demoDrive={
                  token?.trim().toLowerCase() === "demo" ||
                  token?.trim().toLowerCase() === "demo-active" ||
                  token?.trim().toLowerCase() === "demo-bike"
                }
                waitingLabel={waitingLabel(data.partnerName)}
                className="h-full w-full"
              />
              {frozen && (
                <div className="pointer-events-none absolute inset-x-3 top-3 z-[600] rounded-2xl bg-[#0b0b0b]/90 px-4 py-3 text-center text-sm font-semibold text-white shadow-[0_8px_20px_rgba(11,11,11,0.2)]">
                  {pageState === "cancelled"
                    ? "This ride was cancelled."
                    : pageState === "completed"
                      ? "This ride is complete — live tracking stopped."
                      : "Sharing has ended — live tracking stopped."}
                </div>
              )}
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
