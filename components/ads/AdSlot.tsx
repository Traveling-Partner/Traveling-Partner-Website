// One AdSense unit. Lifecycle, following Google's documented behaviour:
// 1. The slot renders with its exact size set inline on the <ins> (Google's
//    supported way to fix a responsive unit's size) and keeps that space.
// 2. It is pushed to AdSense once it has a measurable size. AdSense may wait
//    until the slot nears the viewport before it actually requests an ad, so
//    the slot must stay visible and in the layout until Google answers.
// 3. "filled" and "unfill-optimized" (Google's "Fill empty in-page ads"
//    content) are shown. "unfilled" keeps a blank space while on screen, as
//    AdSense itself does, and collapses only once it is off screen so the page
//    never jumps under the visitor.
// 4. If AdSense never takes the slot (script blocked or failed), it collapses.
"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { usePathname } from "next/navigation";
import { getAdPlacement, isAdsAllowedPath, type AdPlacement, type AdVariant } from "@/lib/ads/config";

type AdSlotProps = {
  placement: AdPlacement;
  className?: string;
};

type SlotState = "pending" | "filled" | "blank" | "empty";

const requestedUnits = new WeakSet<HTMLElement>();
/** How long AdSense gets to pick up a pushed slot before we assume it is blocked. */
const PROCESS_TIMEOUT_MS = 8000;
// 728x90 needs at least 728px plus page padding. Google's own exact-size
// example switches to 728x90 at 800px; below that the 320x100 banner is used.
const MOBILE_BANNER_QUERY = "(max-width: 799px)";

/** Exact creative sizes from the design guide, set inline on the <ins>. */
function unitStyle(variant: AdVariant, mobileBanner: boolean, fluid: boolean): CSSProperties {
  switch (variant) {
    case "banner":
      return mobileBanner
        ? { display: "block", width: 320, height: 100, margin: "0 auto" }
        : { display: "block", width: 728, height: 90, margin: "0 auto" };
    case "sidebar":
      return { display: "block", width: 300, height: 600 };
    case "infeed":
      return fluid ? { display: "block" } : { display: "block", width: "100%", height: 250 };
    case "rect":
    default:
      return { display: "block", width: 300, height: 250, margin: "0 auto" };
  }
}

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
  // AdSense fixes a unit's size once requested, so crossing the banner
  // breakpoint requires a fresh unit in the new size.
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
  const wrapperRef = useRef<HTMLElement>(null);
  const ref = useRef<HTMLModElement>(null);
  const [state, setState] = useState<SlotState>("pending");

  useEffect(() => {
    const unit = ref.current;
    const wrapper = wrapperRef.current;
    if (!unit || !wrapper) return;
    // Hydration renders the desktop banner first; wait for the correct size.
    if (variant === "banner" && mobileBanner !== isMobileBanner()) return;

    let timeout: number | undefined;
    let onScreen = true;
    let unfilled = false;

    const settleUnfilled = () => setState(onScreen ? "blank" : "empty");

    const readStatus = () => {
      const status = unit.dataset.adStatus;
      if (!status) return;
      window.clearTimeout(timeout);
      if (status === "filled" || status === "unfill-optimized") {
        unfilled = false;
        setState("filled");
      } else if (status === "unfilled") {
        unfilled = true;
        settleUnfilled();
      }
    };

    const statusObserver = new MutationObserver(readStatus);
    statusObserver.observe(unit, { attributes: true, attributeFilter: ["data-ad-status"] });

    // Tracks whether the slot is on screen so an unfilled slot only collapses
    // where that cannot move content the visitor is looking at.
    const viewportObserver = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (unfilled) settleUnfilled();
    });
    viewportObserver.observe(wrapper);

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
          if (!unit.dataset.adsbygoogleStatus) setState("empty");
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
      viewportObserver.disconnect();
      window.clearTimeout(timeout);
    };
  }, [variant, mobileBanner]);

  const fluid = Boolean(layoutKey);
  const responsiveInfeed = variant === "infeed" && !layoutKey;

  return (
    <aside
      ref={wrapperRef}
      className={`placement-ad placement-ad--${variant} ${className}`.trim()}
      aria-label="Advertisement"
      aria-hidden={state !== "filled"}
      data-ad-state={state}
    >
      <span className="placement-ad__label">Advertisement</span>
      <ins
        ref={ref}
        className="adsbygoogle"
        style={unitStyle(variant, mobileBanner, fluid)}
        data-ad-client={client}
        data-ad-slot={slotId}
        data-ad-format={layoutKey ? "fluid" : responsiveInfeed ? "auto" : undefined}
        data-ad-layout-key={layoutKey}
        data-full-width-responsive={responsiveInfeed ? "false" : undefined}
        data-adtest={test ? "on" : undefined}
      />
    </aside>
  );
}
