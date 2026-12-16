// A slot is pushed to AdSense once, after its size is known. AdSense may hold
// the actual request until the slot nears the viewport, so the slot keeps its
// reserved space until Google answers. It collapses only when Google reports
// no fill, or when AdSense never processed it (script blocked or failed).
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { getAdPlacement, isAdsAllowedPath, type AdPlacement } from "@/lib/ads/config";

type AdSlotProps = {
  placement: AdPlacement;
  className?: string;
};

const requestedUnits = new WeakSet<HTMLElement>();
/** How long AdSense gets to pick up a pushed slot before we assume it is blocked. */
const PROCESS_TIMEOUT_MS = 8000;
const MOBILE_BANNER_QUERY = "(max-width: 767px)";

function subscribeToBannerSize(onChange: () => void) {
  const query = window.matchMedia(MOBILE_BANNER_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function isMobileBanner() {
  return window.matchMedia(MOBILE_BANNER_QUERY).matches;
}

export default function AdSlot({ placement, className = "" }: AdSlotProps) {
  const pathname = usePathname();
  const { variant, client, slotId, test, layoutKey } = getAdPlacement(placement);
  // AdSense sets inline dimensions once requested, so crossing the mobile
  // breakpoint requires a fresh unit in the new format.
  const mobileBanner = useSyncExternalStore(
    variant === "banner" ? subscribeToBannerSize : () => () => {},
    variant === "banner" ? isMobileBanner : () => false,
    () => false,
  );
  if (!isAdsAllowedPath(pathname) || !slotId) return null;

  return (
    <AdUnit
      key={`${pathname}-${placement}-${slotId}-${mobileBanner}`}
      variant={variant}
      mobileBanner={mobileBanner}
      client={client}
      slotId={slotId}
      test={test}
      layoutKey={layoutKey}
      className={className}
    />
  );
}

function AdUnit({
  variant, client, slotId, test, layoutKey, className, mobileBanner,
}: ReturnType<typeof getAdPlacement> & { className: string; mobileBanner: boolean }) {
  const ref = useRef<HTMLModElement>(null);
  const [state, setState] = useState<"pending" | "filled" | "empty">("pending");

  useEffect(() => {
    const unit = ref.current;
    if (!unit || (variant === "banner" && mobileBanner !== isMobileBanner())) return;

    let timeout: number | undefined;
    const readStatus = () => {
      const status = unit.dataset.adStatus;
      if (status === "filled") setState("filled");
      if (status === "unfilled" || status === "unfill-optimized") setState("empty");
      if (status) window.clearTimeout(timeout);
    };

    const statusObserver = new MutationObserver(readStatus);
    statusObserver.observe(unit, { attributes: true, attributeFilter: ["data-ad-status"] });

    const request = () => {
      if (!unit.offsetWidth || !unit.offsetHeight) return;
      sizeObserver.disconnect();
      try {
        if (!requestedUnits.has(unit) && !unit.dataset.adsbygoogleStatus) {
          requestedUnits.add(unit);
          window.adsbygoogle = window.adsbygoogle || [];
          window.adsbygoogle.push({ element: unit });
        }
        timeout = window.setTimeout(() => {
          // "data-adsbygoogle-status" means AdSense has taken the slot, even if
          // it is waiting for the visitor to scroll near it before requesting.
          // Hiding such a slot would stop that request from ever happening.
          if (!unit.dataset.adsbygoogleStatus) setState("empty");
          else readStatus();
        }, PROCESS_TIMEOUT_MS);
        readStatus();
      } catch {
        setState("empty");
      }
    };

    const sizeObserver = new ResizeObserver(request);
    sizeObserver.observe(unit);
    request();

    return () => {
      sizeObserver.disconnect();
      statusObserver.disconnect();
      window.clearTimeout(timeout);
    };
  }, [variant, mobileBanner]);

  const fluid = Boolean(layoutKey) || variant === "infeed";

  return (
    <aside
      className={`placement-ad placement-ad--${variant} ${className}`.trim()}
      aria-label="Advertisement"
      aria-hidden={state !== "filled"}
      data-ad-state={state}
    >
      <span className="placement-ad__label">Advertisement</span>
      <ins
        ref={ref}
        className="adsbygoogle"
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={layoutKey ? "fluid" : fluid ? "auto" : undefined}
        data-ad-layout-key={layoutKey}
        data-full-width-responsive={fluid && !layoutKey ? "false" : undefined}
        data-adtest={test ? "on" : undefined}
      />
    </aside>
  );
}
