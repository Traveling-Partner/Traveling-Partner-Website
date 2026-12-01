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
      const next = document.querySelector(
        "ins.adsbygoogle:not([data-adsbygoogle-status])",
      );
      if (next !== ins) {
        retry(200);
        return;
      }
      if (ins.offsetWidth < 20 || ins.offsetHeight < 20) {
        retry(200);
        return;
      }
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        retry(300);
      }
    };

    push();
    return () => {
      stopped = true;
    };
  }, [allowed, slotId, pathname]);

  if (!allowed || !slotId) return null;

  return (
    <aside
      className={`${VARIANT_CLASS[variant]} ad-slot-live ${className}`.trim()}
      aria-label="Advertisement"
    >
      <ins
        ref={insRef}
        className="adsbygoogle"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
        data-adtest={test ? "on" : undefined}
      />
    </aside>
  );
}
