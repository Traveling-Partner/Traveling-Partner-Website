"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import PlayStoreIcon from "@/components/PlayStoreIcon";
import { PLAY_STORE_URL, APP_STORE_URL, handleStoreClick } from "@/lib/storeLinks";

function AppleIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.24.41-2.35 1.05-3.11z" />
    </svg>
  );
}

export function StoreButton({ store, serviceHero = false }: { store: "google" | "apple"; serviceHero?: boolean }) {
  const google = store === "google";
  const size = serviceHero ? "h-[52px] px-4 sm:px-6" : "h-[45px] px-3 sm:px-4";
  return (
    <Link
      href={google ? PLAY_STORE_URL : APP_STORE_URL}
      onClick={handleStoreClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex ${size} max-w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-tp-gradient font-poppins text-black shadow-[0_8px_20px_rgba(253,184,19,0.25)] transition-shadow hover:shadow-[0_10px_24px_rgba(253,184,19,0.4)]`}
    >
      {google ? <PlayStoreIcon className="size-5 shrink-0" /> : <AppleIcon className="size-5 shrink-0" />}
      <span className="text-left leading-tight">
        <span className="block text-[8px] font-semibold uppercase tracking-[0.12em]">
          {google ? "Get it on" : "Download on"}
        </span>
        <span className="block text-sm font-bold">{google ? "Google Play" : "App Store"}</span>
      </span>
    </Link>
  );
}

export default function ServiceStoreButtons({
  className = "",
  homeHero = false,
}: {
  className?: string;
  homeHero?: boolean;
}) {
  return (
    <div className={`flex flex-wrap items-center ${homeHero ? "gap-2" : "gap-3"} ${className}`.trim()}>
      <StoreButton store="google" serviceHero={!homeHero} />
      <StoreButton store="apple" serviceHero={!homeHero} />
    </div>
  );
}
