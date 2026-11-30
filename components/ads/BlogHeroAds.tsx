"use client";

import type { ReactElement } from "react";
import { areAdsEnabled } from "@/lib/ads/config";
import { HeroAdsStack } from "@/components/ads/HeroAds";
import AdSlot from "@/components/ads/AdSlot";

type Side = "left" | "right";

export function BlogHeroSideAd({ side }: { side: Side }): ReactElement | null {
  if (!areAdsEnabled()) return null;

  const isLeft = side === "left";

  return (
    <aside
      className={`ad-frame relative hidden overflow-hidden lg:block ${
        isLeft ? "h-full min-h-0 self-stretch lg:col-start-1" : "lg:col-start-3 lg:mt-8"
      }`}
      style={{
        width: isLeft ? 300 : 336,
        height: isLeft ? undefined : 280,
        maxWidth: "100%",
      }}
      aria-label="Advertisement"
    >
      <AdSlot
        placement={isLeft ? "heroLeft" : "heroRight"}
        className="ad-embedded"
      />
    </aside>
  );
}

export function BlogHeroChromeAd(): ReactElement | null {
  if (!areAdsEnabled()) return null;

  return (
    <div className="ad-frame mx-auto hidden h-[90px] w-full max-w-[728px] lg:block">
      <AdSlot placement="heroBanner" className="ad-embedded" />
    </div>
  );
}

export function BlogHeroAdsStack(): ReactElement | null {
  if (!areAdsEnabled()) return null;
  return (
    <div className="ad-frame relative mx-auto w-full max-w-7xl px-4 pb-8 sm:px-6 lg:hidden lg:px-8">
      <HeroAdsStack />
    </div>
  );
}

/** Featured-story sized Google unit — first slide in the featured list. */
export function FeaturedAdCard(): ReactElement | null {
  if (!areAdsEnabled()) return null;

  return (
    <div className="ad-frame h-full min-h-[22rem]">
      <AdSlot placement="blogFeatured" className="ad-embedded" />
    </div>
  );
}
