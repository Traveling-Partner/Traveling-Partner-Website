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
  /**
   * AdSense `data-ad-format`. "auto" lets Google pick; "horizontal" keeps it a
   * short banner; "fixed" fills exactly the size the box is given in CSS.
   */
  format?: "auto" | "horizontal" | "rectangle" | "fixed";
};

/** Boxes already handed to Google, so a remount or a strict-mode rerun never asks twice. */
const requestedUnits = new WeakSet<HTMLElement>();

const VARIANT_CLASS: Record<AdVariant, string> = {
  rect: "ad-slot ad-rect",
  banner: "ad-slot ad-banner",
  sidebar: "ad-slot ad-sidebar",
  infeed: "ad-slot ad-infeed",
};

/** First request + up to 3 remount retries. */
const MAX_ATTEMPTS = 4;
const FINAL_ATTEMPT = MAX_ATTEMPTS - 1;
const FILL_TIMEOUT_MS = 5000;
const BLOG_LIST_FILL_TIMEOUT_MS = 12000;
const RETRY_DELAYS_MS = [1000, 2000, 3000] as const;
const STATUS_POLL_MS = 500;

export default function AdSlot({ placement, className = "", format = "auto" }: AdSlotProps) {
  const pathname = usePathname();
  const allowed = isAdsAllowedPath(pathname);
  const { variant, client, slotId, test, layoutKey } = getAdPlacement(placement);
  const blogListAd = placement === "blogList1" || placement === "blogList2";
  const insRef = useRef<HTMLModElement | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setAttempt(0);
  }, [pathname, slotId]);

  useEffect(() => {
    if (!allowed || !slotId) return;
    const ins = insRef.current;
    if (!ins) return;

    let stopped = false;
    let sizeTimer = 0;
    let fillTimer = 0;
    let retryTimer = 0;
    let pollTimer = 0;
    let sizeObserver: ResizeObserver | null = null;
    let statusObserver: MutationObserver | null = null;
    let retryScheduled = false;

    const clearSizeWatch = () => {
      sizeObserver?.disconnect();
      sizeObserver = null;
      if (sizeTimer) {
        window.clearInterval(sizeTimer);
        sizeTimer = 0;
      }
    };

    const clearStatusWatch = () => {
      statusObserver?.disconnect();
      statusObserver = null;
      if (fillTimer) {
        window.clearTimeout(fillTimer);
        fillTimer = 0;
      }
      if (pollTimer) {
        window.clearInterval(pollTimer);
        pollTimer = 0;
      }
    };

    const markUnfilled = () => {
      if (!ins.getAttribute("data-ad-status")) {
        ins.setAttribute("data-ad-status", "unfilled");
      }
    };

    const isSettled = (status: string | null) =>
      status === "filled" || (blogListAd && status === "unfill-optimized");

    const scheduleRetry = () => {
      if (stopped || retryScheduled) return;
      if (attempt >= FINAL_ATTEMPT) {
        markUnfilled();
        clearStatusWatch();
        return;
      }
      retryScheduled = true;
      clearStatusWatch();
      clearSizeWatch();
      const delay = RETRY_DELAYS_MS[attempt] ?? RETRY_DELAYS_MS[RETRY_DELAYS_MS.length - 1];
      retryTimer = window.setTimeout(() => {
        if (!stopped && !isSettled(ins.getAttribute("data-ad-status"))) {
          setAttempt((current) => current + 1);
        }
      }, delay);
    };

    const onFillOutcome = () => {
      if (stopped) return;
      const status = ins.getAttribute("data-ad-status");
      if (isSettled(status)) {
        clearStatusWatch();
        return;
      }
      if (status === "unfilled") {
        scheduleRetry();
      }
    };

    const watchFill = () => {
      clearStatusWatch();
      statusObserver = new MutationObserver(onFillOutcome);
      statusObserver.observe(ins, {
        attributes: true,
        attributeFilter: ["data-ad-status"],
      });
      // Poll as a backup — some fills update status without a reliable attribute mutation.
      pollTimer = window.setInterval(onFillOutcome, STATUS_POLL_MS);
      fillTimer = window.setTimeout(() => {
        if (stopped) return;
        if (isSettled(ins.getAttribute("data-ad-status"))) return;
        scheduleRetry();
      }, blogListAd ? BLOG_LIST_FILL_TIMEOUT_MS : FILL_TIMEOUT_MS);
      onFillOutcome();
    };

    const push = () => {
      if (stopped) return;
      // Already handed to Google (Strict Mode remount, or a prior push on this
      // node). Re-attach the fill watcher so an unfilled result still retries;
      // do not ask Google twice for the same DOM node.
      if (requestedUnits.has(ins) || ins.getAttribute("data-adsbygoogle-status")) {
        clearSizeWatch();
        if (isSettled(ins.getAttribute("data-ad-status"))) return;
        watchFill();
        return;
      }
      // Google measures the box when it takes the request. Wait for a real size.
      // A box that stays too small just waits here; it does not hold up other ads.
      if (ins.offsetWidth < 50 || ins.offsetHeight < 40) return;
      clearSizeWatch();
      requestedUnits.add(ins);
      try {
        // `element` ties this request to this exact box. A bare push({}) fills
        // whichever empty box comes first in the page at the moment the script
        // runs, so a box rendered later (hero ads appear after hydration) could
        // take another box's request and leave it, and every ad after it, empty.
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({ element: ins });
        watchFill();
      } catch {
        requestedUnits.delete(ins);
        scheduleRetry();
      }
    };

    // Effects run after the box is in the page, and reading offsetWidth forces
    // layout, so the size is real here. Ask right away instead of waiting a frame.
    push();
    if (!requestedUnits.has(ins) && !ins.getAttribute("data-adsbygoogle-status")) {
      if (typeof ResizeObserver !== "undefined") {
        sizeObserver = new ResizeObserver(() => push());
        sizeObserver.observe(ins);
      }
      // Short fallback for browsers without ResizeObserver. After that the
      // observer alone picks the box up whenever it gets a real size.
      let ticks = 0;
      sizeTimer = window.setInterval(() => {
        ticks += 1;
        if (ticks > 40) window.clearInterval(sizeTimer);
        else push();
      }, 250);
    }

    return () => {
      stopped = true;
      clearSizeWatch();
      clearStatusWatch();
      if (retryTimer) window.clearTimeout(retryTimer);
    };
  }, [allowed, slotId, pathname, attempt, blogListAd]);

  if (!allowed || !slotId) return null;

  const embedded = className.includes("ad-embedded");
  // On phones Google can widen a full-width-responsive ad to the whole screen by
  // pulling it out of its column with a negative margin. Only section banners
  // already span the screen; anything inside a padded column or card would be
  // clipped by its wrapper, so those stay inside their column. Phones only:
  // desktop ignores this attribute.
  const fullWidthResponsive = variant === "banner" && !embedded;

  return (
    <aside
      className={`${VARIANT_CLASS[variant]} ad-slot-live ${className}`.trim()}
      aria-label="Advertisement"
    >
      <ins
        key={`${placement}-${attempt}`}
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
        data-ad-attempt={String(attempt)}
        // "fixed": no format attributes, so Google fills exactly the box's CSS
        // size and never serves a creative taller than the card (no cropping).
        data-ad-format={layoutKey ? "fluid" : format === "fixed" ? undefined : format}
        data-ad-layout-key={layoutKey}
        data-full-width-responsive={
          layoutKey || format === "fixed" ? undefined : fullWidthResponsive ? "true" : "false"
        }
        data-adtest={test ? "on" : undefined}
      />
    </aside>
  );
}
