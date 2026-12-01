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

/** Boxes already handed to Google, so a remount or a strict-mode rerun never asks twice. */
const requestedUnits = new WeakSet<HTMLElement>();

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

  useEffect(() => {
    if (!allowed || !slotId) return;
    const ins = insRef.current;
    if (!ins) return;

    let stopped = false;
    let timer = 0;
    let observer: ResizeObserver | null = null;

    const push = () => {
      if (stopped) return;
      if (requestedUnits.has(ins) || ins.getAttribute("data-adsbygoogle-status")) {
        observer?.disconnect();
        if (timer) window.clearInterval(timer);
        return;
      }
      // Google measures the box when it takes the request. Wait for a real size.
      // A box that stays too small just waits here; it does not hold up other ads.
      if (ins.offsetWidth < 50 || ins.offsetHeight < 40) return;
      observer?.disconnect();
      if (timer) window.clearInterval(timer);
      requestedUnits.add(ins);
      try {
        // `element` ties this request to this exact box. A bare push({}) fills
        // whichever empty box comes first in the page at the moment the script
        // runs, so a box rendered later (hero ads appear after hydration) could
        // take another box's request and leave it, and every ad after it, empty.
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({ element: ins });
      } catch {
        requestedUnits.delete(ins);
      }
    };

    // Effects run after the box is in the page, and reading offsetWidth forces
    // layout, so the size is real here. Ask right away instead of waiting a frame.
    push();
    if (!requestedUnits.has(ins)) {
      if (typeof ResizeObserver !== "undefined") {
        observer = new ResizeObserver(() => push());
        observer.observe(ins);
      }
      // Short fallback for browsers without ResizeObserver. After that the
      // observer alone picks the box up whenever it gets a real size.
      let ticks = 0;
      timer = window.setInterval(() => {
        ticks += 1;
        if (ticks > 40) window.clearInterval(timer);
        else push();
      }, 250);
    }

    return () => {
      stopped = true;
      if (timer) window.clearInterval(timer);
      observer?.disconnect();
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
