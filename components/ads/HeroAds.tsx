"use client";

import { useEffect, useState, type ReactElement } from "react";
import { HERO_FRAME_HEIGHT, HERO_FRAME_WIDTH } from "@/lib/heroBackground";
import { areAdsEnabled } from "@/lib/ads/config";
import AdSlot from "@/components/ads/AdSlot";

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

const FW = HERO_FRAME_WIDTH;
const FH = HERO_FRAME_HEIGHT;
const pct = (px: number, base: number) => `${(px / base) * 100}%`;

/** Side ads are shorter than a full 300×600 so they stay beside the hero, not over it. */
const LEFT = { left: 56, top: 150, width: 260, height: 420 } as const;
const RIGHT = { right: 56, top: 168, width: 260, height: 220 } as const;
const BAR = { left: 780, bottom: 28, width: 728, height: 72 } as const;

export function HeroAdsStack({
  query = "(max-width: 1023px)",
}: {
  query?: string;
} = {}): ReactElement | null {
  const compact = useMediaQuery(query);
  if (!areAdsEnabled() || !compact) return null;

  return (
    <div className="ad-frame flex w-full max-w-full flex-col gap-3" aria-label="Advertisements">
      <div className="ad-frame w-full">
        <AdSlot placement="heroBanner" className="ad-embedded" />
      </div>
      <div className="ad-frame grid w-full grid-cols-1 gap-3">
        <div className="ad-frame w-full">
          <AdSlot placement="heroLeft" className="ad-embedded" />
        </div>
        <div className="ad-frame w-full">
          <AdSlot placement="heroRight" className="ad-embedded" />
        </div>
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
        className="ad-frame pointer-events-auto absolute overflow-hidden"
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
        className="ad-frame pointer-events-auto absolute overflow-hidden"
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
        className="ad-frame pointer-events-auto absolute overflow-hidden"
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
