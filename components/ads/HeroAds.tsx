"use client";

import type { ReactElement } from "react";
import { HERO_FRAME_HEIGHT, HERO_FRAME_WIDTH } from "@/lib/heroBackground";
import { areAdsEnabled } from "@/lib/ads/config";
import AdSlot from "@/components/ads/AdSlot";

const FW = HERO_FRAME_WIDTH;
const FH = HERO_FRAME_HEIGHT;
const pct = (px: number, base: number) => `${(px / base) * 100}%`;

/** Real AdSense sizes: 300×600, 300×250, 728×90. */
const LEFT = { left: 48, top: 150, width: 300, height: 600 } as const;
const RIGHT = { right: 48, top: 220, width: 300, height: 250 } as const;
const BAR = { left: 780, bottom: 100, width: 728, height: 90 } as const;

export function HeroAdsStack(): ReactElement | null {
  if (!areAdsEnabled()) return null;

  return (
    <div className="ad-frame flex w-full max-w-full flex-col gap-3" aria-label="Advertisements">
      <div className="ad-frame h-[100px] w-full">
        <AdSlot placement="heroBanner" className="ad-embedded" />
      </div>
      <div className="ad-frame grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="ad-frame h-[250px] w-full">
          <AdSlot placement="heroLeft" className="ad-embedded" />
        </div>
        <div className="ad-frame h-[250px] w-full">
          <AdSlot placement="heroRight" className="ad-embedded" />
        </div>
      </div>
    </div>
  );
}

export default function HeroAds(): ReactElement | null {
  if (!areAdsEnabled()) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[8]" aria-label="Advertisements">
      <div
        className="ad-frame pointer-events-auto absolute"
        style={{
          left: pct(LEFT.left, FW),
          top: pct(LEFT.top, FH),
          width: pct(LEFT.width, FW),
          height: pct(LEFT.height, FH),
        }}
      >
        <AdSlot placement="heroLeft" className="ad-embedded" />
      </div>
      <div
        className="ad-frame pointer-events-auto absolute"
        style={{
          right: pct(RIGHT.right, FW),
          top: pct(RIGHT.top, FH),
          width: pct(RIGHT.width, FW),
          height: pct(RIGHT.height, FH),
        }}
      >
        <AdSlot placement="heroRight" className="ad-embedded" />
      </div>
      <div
        className="ad-frame pointer-events-auto absolute"
        style={{
          left: pct(BAR.left, FW),
          bottom: pct(BAR.bottom, FH),
          width: pct(BAR.width, FW),
          height: pct(BAR.height, FH),
        }}
      >
        <AdSlot placement="heroBanner" className="ad-embedded" />
      </div>
    </div>
  );
}
