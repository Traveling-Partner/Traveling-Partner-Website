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

function StoreButton({
  href,
  label,
  title,
  icon,
  homeHero,
}: {
  href: string;
  label: string;
  title: string;
  icon: ReactNode;
  homeHero: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={handleStoreClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center rounded-full bg-gradient-to-b from-[#FCE001] to-[#FDB813] shadow-[0_10px_28px_rgba(253,184,19,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(253,184,19,0.45)] ${homeHero ? "h-full min-w-0 justify-center gap-1.5 px-2 lg:gap-[10cqh]" : "h-[56px] w-full gap-3 px-5 sm:h-[60px] sm:w-auto sm:min-w-[190px]"}`}
    >
      <span className={`flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 ${homeHero ? "size-5 lg:size-[40cqh]" : "size-8"}`}>
        {icon}
      </span>
      <span className="text-left leading-tight">
        <span className={`block whitespace-nowrap font-semibold uppercase tracking-[0.12em] text-black/80 ${homeHero ? "text-[8px] lg:text-[12cqh]" : "text-[10px]"}`}>
          {label}
        </span>
        <span className={`block whitespace-nowrap font-bold text-black ${homeHero ? "text-[13px] lg:text-[22cqh]" : "text-[17px] sm:text-[18px]"}`}>
          {title}
        </span>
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
    <div className={`${homeHero ? "grid grid-cols-2 gap-2" : "flex flex-col gap-3 sm:flex-row sm:flex-wrap"} ${className}`.trim()}>
      <StoreButton
        href={PLAY_STORE_URL}
        label="Get it on"
        title="Google Play"
        icon={<PlayStoreIcon className="size-full" />}
        homeHero={homeHero}
      />
      <StoreButton
        href={APP_STORE_URL}
        label="Download on"
        title="App Store"
        icon={<AppleIcon className="size-full text-black" />}
        homeHero={homeHero}
      />
    </div>
  );
}
