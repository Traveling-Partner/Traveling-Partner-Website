"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import {
  getAdPlacement,
  isAdsAllowedPath,
  type AdPlacement,
  type AdVariant,
} from "@/lib/ads/config";

type AdSlotProps = {
  placement: AdPlacement;
  className?: string;
};

const VARIANT_CLASS: Record<AdVariant, string> = {
  rect: "ad-slot ad-rect",
  banner: "ad-slot ad-banner",
  sidebar: "ad-slot ad-sidebar",
  infeed: "ad-slot ad-infeed",
};

export default function AdSlot({ placement, className = "" }: AdSlotProps) {
  const pathname = usePathname();
  const allowed = isAdsAllowedPath(pathname);
  const { variant, client, slotId, test } = getAdPlacement(placement);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);

  useEffect(() => {
    if (!allowed || !slotId) return;
    const ins = insRef.current;
    if (!ins) return;

    let stopped = false;
    let tries = 0;

    const retry = (wait: number) => {
      if (tries < 150) {
        tries += 1;
        window.setTimeout(push, wait);
      }
    };

    const push = () => {
      if (stopped || pushedRef.current) return;
      if (ins.getAttribute("data-adsbygoogle-status")) {
        pushedRef.current = true;
        return;
      }
      // push() fills the next uninitialized unit in document order.
      // Only our units count. A hidden auto-ad tag must not take the turn.
      const next = document.querySelector(
        "ins.adsbygoogle[data-ad-slot]:not([data-adsbygoogle-status])",
      );
      const wideEnough = ins.offsetWidth >= 50 && ins.offsetHeight >= 40;
      if (next === ins && !wideEnough && tries >= 30) {
        ins.setAttribute("data-ad-status", "unfilled");
        ins.setAttribute("data-adsbygoogle-status", "done");
        pushedRef.current = true;
        return;
      }
      if (next !== ins || !wideEnough) {
        retry(100);
        return;
      }
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        retry(200);
      }
    };

    let frame = 0;
    frame = window.requestAnimationFrame(() => {
      frame = window.requestAnimationFrame(push);
    });
    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
    };
  }, [allowed, slotId, pathname]);

  if (!allowed || !slotId) return null;

  const embedded = className.includes("ad-embedded");

  return (
    <aside
      className={`${VARIANT_CLASS[variant]} ad-slot-live ${className}`.trim()}
      aria-label="Advertisement"
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={
          embedded
            ? { display: "block", width: "100%", height: "100%", minHeight: 50 }
            : {
                display: "block",
                width: "100%",
                minHeight: variant === "banner" ? 90 : 250,
              }
        }
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
        data-adtest={test ? "on" : undefined}
      />
    </aside>
  );
}
