"use client";

import { useEffect, useRef, useState } from "react";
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
  const boxRef = useRef<HTMLElement | null>(null);
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!allowed || !slotId) return;
    const node = boxRef.current;
    if (!node) return;

    const update = () => {
      setShown(node.offsetWidth > 1 && node.offsetHeight > 1);
    };
    update();
    const resize = new ResizeObserver(update);
    resize.observe(node);
    return () => resize.disconnect();
  }, [allowed, slotId]);

  useEffect(() => {
    if (!allowed || !slotId || !shown || pushedRef.current) return;
    const ins = insRef.current;
    if (!ins) return;

    let stopped = false;
    let tries = 0;

    const push = () => {
      if (stopped || pushedRef.current) return;
      if (ins.getAttribute("data-ad-status") || ins.getAttribute("data-adsbygoogle-status")) {
        pushedRef.current = true;
        return;
      }
      if (ins.offsetWidth < 2 || ins.offsetHeight < 2) return;
      const rect = ins.getBoundingClientRect();
      const near = rect.bottom > -240 && rect.top < window.innerHeight + 240;
      if (!near) return;
      try {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        if (tries < 15) {
          tries += 1;
          window.setTimeout(push, 400);
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) push();
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(ins);
    return () => {
      stopped = true;
      observer.disconnect();
    };
  }, [allowed, shown, slotId]);

  if (!allowed) return null;

  const slot = (
    <aside
      ref={boxRef}
      className={`${VARIANT_CLASS[variant]} ${slotId ? "ad-slot-live" : ""} ${className}`.trim()}
      aria-label="Advertisement"
    >
      <span className="ad-label">Advertisement</span>
      {slotId && shown ? (
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{
            display: "block",
            width: "100%",
            ...(variant === "banner" ? { height: "100%" } : {}),
          }}
          data-ad-client={client}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
          data-adtest={test ? "on" : undefined}
        />
      ) : (
        <span className="ad-slot-fill" aria-hidden="true" />
      )}
    </aside>
  );

  return slot;
}
