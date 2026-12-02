"use client";

import { useSyncExternalStore, type ReactElement } from "react";
import { HERO_FRAME_HEIGHT, HERO_FRAME_WIDTH } from "@/lib/heroBackground";
import { areAdsEnabled } from "@/lib/ads/config";
import AdSlot from "@/components/ads/AdSlot";

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", onChange);
      return () => media.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

const FW = HERO_FRAME_WIDTH;
const FH = HERO_FRAME_HEIGHT;
const pct = (px: number, base: number) => `${(px / base) * 100}%`;

/*
  Desktop hero ad cards, in 1920x1136 hero-frame pixels so they scale with the
  hero artwork. Each sits in space the hero content does not use:
  - left: the column beside the man, above the active-drivers card
  - right: under the menu, above "Every way"
  - banner: bottom right, under the Explore Services button
  Sizes are the card's outer box; the ad gets the box minus the card padding.
*/
const LEFT = { left: 56, top: 200, width: 248, height: 500 } as const;
const RIGHT = { right: 40, top: 150, width: 312, height: 266 } as const;
const BAR = { right: 56, bottom: 22, width: 620, height: 112 } as const;
/** Keeps the top cards clear of the floating menu when the hero is scaled down. */
const MENU_CLEARANCE = "124px";

export function HeroAdsStack({
  query = "(max-width: 1023px)",
}: {
  query?: string;
} = {}): ReactElement | null {
  const compact = useMediaQuery(query);
  if (!areAdsEnabled() || !compact) return null;

  // Phones and tablets: one short banner under the hero text. Hero Left and
  // Hero Right are side rails; with no side space they stacked into a column of
  // full-screen squares above the hero image, so they stay desktop-only.
  return (
    <div className="ad-frame w-full max-w-full" aria-label="Advertisement">
      <div className="ad-hero-card ad-hero-card--inline">
        <AdSlot placement="heroBanner" className="ad-embedded" format="horizontal" />
      </div>
    </div>
  );
}

export default function HeroAds(): ReactElement | null {
  const desktop = useMediaQuery("(min-width: 1024px)");
  if (!areAdsEnabled() || !desktop) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[8]" aria-label="Advertisements">
      <div
        className="ad-hero-card pointer-events-auto absolute"
        style={{
          left: pct(LEFT.left, FW),
          top: `max(${MENU_CLEARANCE}, ${pct(LEFT.top, FH)})`,
          width: pct(LEFT.width, FW),
          height: pct(LEFT.height, FH),
        }}
      >
        <AdSlot placement="heroLeft" className="ad-embedded" format="fixed" />
      </div>
      <div
        className="ad-hero-card pointer-events-auto absolute"
        style={{
          right: pct(RIGHT.right, FW),
          top: `max(${MENU_CLEARANCE}, ${pct(RIGHT.top, FH)})`,
          width: pct(RIGHT.width, FW),
          height: pct(RIGHT.height, FH),
        }}
      >
        <AdSlot placement="heroRight" className="ad-embedded" format="fixed" />
      </div>
      <div
        className="ad-hero-card pointer-events-auto absolute"
        style={{
          right: pct(BAR.right, FW),
          bottom: pct(BAR.bottom, FH),
          width: pct(BAR.width, FW),
          height: pct(BAR.height, FH),
        }}
      >
        <AdSlot placement="heroBanner" className="ad-embedded" format="fixed" />
      </div>
    </div>
  );
}
