"use client";

import { useSyncExternalStore, type ReactElement } from "react";
import { areAdsEnabled } from "@/lib/ads/config";
import { HeroAdsStack } from "@/components/ads/HeroAds";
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

type Side = "left" | "right";

export function BlogHeroSideAd({ side }: { side: Side }): ReactElement | null {
  const desktop = useMediaQuery("(min-width: 1024px)");
  if (!areAdsEnabled() || !desktop) return null;

  const isLeft = side === "left";

  return (
    <aside
      className={`ad-frame relative w-[200px] lg:block ${
        isLeft ? "self-start lg:col-start-1" : "lg:col-start-3 lg:mt-8"
      }`}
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
  const desktop = useMediaQuery("(min-width: 1024px)");
  if (!areAdsEnabled() || !desktop) return null;

  return (
    <div className="ad-frame mx-auto w-full max-w-[728px]">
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
