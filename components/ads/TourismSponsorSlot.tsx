"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { areAdsEnabled, getActiveTourismSponsor, trackAdEvent } from "@/lib/ads/config";
import AdSlot from "./AdSlot";

export default function TourismSponsorSlot() {
  const [sponsor, setSponsor] = useState<ReturnType<typeof getActiveTourismSponsor>>();
  useEffect(() => setSponsor(getActiveTourismSponsor()), []);

  if (!areAdsEnabled()) return null;
  // Sponsor dates are checked in the browser, so the exported HTML holds the
  // 300×250 space until we know whether the sponsor card or Google ad shows.
  if (sponsor === undefined) {
    return (
      <div
        className="placement-ad placement-ad--rect placement-ad--tourism-first placement-ad--reserve"
        aria-hidden="true"
      />
    );
  }
  if (!sponsor) {
    return <AdSlot placement="tourism" className="placement-ad--tourism-first" />;
  }

  const text = sponsor.text.slice(0, 140);

  return (
    <aside className="placement-ad placement-ad--sponsor placement-ad--tourism-first" aria-label="Sponsored">
      <span className="placement-ad__label">Sponsored</span>
      <div className="flex h-full flex-col items-center justify-center gap-3 px-5 py-5 text-center">
        {sponsor.logo ? (
          <Image
            src={sponsor.logo}
            alt=""
            width={160}
            height={48}
            className="h-12 w-auto max-w-[160px] object-contain"
          />
        ) : null}
        <p className="text-[15px] font-bold text-[#0b0b0b]">Featured Partner · {sponsor.name}</p>
        {text ? (
          <p className="line-clamp-2 max-w-[280px] text-[13px] leading-relaxed text-[#5c5a54]">
            {text}
          </p>
        ) : null}
        <a
          href={sponsor.url}
          target="_blank"
          rel="sponsored noopener"
          onClick={() =>
            trackAdEvent("sponsor_click", {
              placement: "tourism",
              partner: sponsor.name,
            })
          }
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-b from-[#fce001] to-[#fdb813] px-4 py-2 text-[13px] font-bold text-[#0b0b0b]"
        >
          Visit partner
        </a>
      </div>
    </aside>
  );
}
