"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const ASSETS = "/images/trip/ready-to-trip";

function StatItem({
  icon,
  value,
  label,
  boxed = false,
}: {
  icon: ReactNode;
  value: string;
  label: string;
  boxed?: boolean;
}) {
  return (
    <div
      className={
        boxed
          ? "flex w-full items-center gap-3 rounded-[16px] border border-white/15 bg-[#161310]/92 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md"
          : "flex items-center gap-3.5 px-1 py-3.5 lg:gap-2.5 lg:px-0 lg:py-0"
      }
    >
      <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-white/10 bg-[#0c0b09] lg:h-[36px] lg:w-[36px] lg:rounded-[10px] lg:border-[#fce001]/25 lg:bg-[#fce001]/12">
        {icon}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[17px] font-bold tracking-tight text-white lg:text-[15px]">
          {value}
        </span>
        <span className="mt-0.5 block text-[12px] text-white/50 lg:mt-0">
          {label}
        </span>
      </span>
    </div>
  );
}

function FloatChip({
  icon,
  title,
  subtitle,
  className = "",
  delay = "0s",
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  className?: string;
  delay?: string;
}) {
  return (
    <div
      className={`rtt-float flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_16px_40px_rgba(0,0,0,0.35)] lg:gap-3 lg:py-2 lg:pl-2 lg:pr-6 ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-tp-gradient lg:h-[40px] lg:w-[40px]">
        {icon}
      </span>
      <span className="leading-tight">
        <span className="block text-[13px] font-bold text-[#0b0b0b] lg:text-[14px]">
          {title}
        </span>
        <span className="block w-fit text-[8px] font-bold uppercase tracking-[0.14em] brand-gradient-text lg:text-[9px] lg:tracking-[0.16em]">
          {subtitle}
        </span>
      </span>
    </div>
  );
}

export default function ReadyToTripSection() {
  return (
    <section className="bg-[#FEFBF6] px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/*
        Mobile: cover and content share one grid cell, so the card grows if the text needs more room.
        Cover is pinned to the bottom; phone/car stay below the stats and badges.
      */}
      <div className="relative mx-auto grid w-full max-w-7xl overflow-hidden lg:block rounded-[24px] bg-[#070604] max-lg:max-w-[400px] sm:rounded-[28px]">
        {/* Mobile cover — sets the minimum card height */}
        <Image
          src={`${ASSETS}/bg-trip-mobile-v4.webp`}
          alt=""
          width={598}
          height={1896}
          sizes="400px"
          className="pointer-events-none relative z-0 col-start-1 row-start-1 block h-auto w-full select-none self-end lg:hidden"
          style={{ width: "100%", height: "auto" }}
        />

        {/* Desktop background — unchanged */}
        <div
          className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 right-0 aspect-[1024/579]">
            <Image
              src={`${ASSETS}/bg-trip-mountains-v3.webp`}
              alt=""
              fill
              sizes="(max-width: 1280px) 60vw, 700px"
              className="object-contain object-right"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #070604 0%, rgba(7,6,4,0.85) 12%, rgba(7,6,4,0) 34%)",
              }}
            />
          </div>
        </div>

        {/* Content: overlays cover on mobile; normal flow on desktop */}
        <div className="relative z-10 col-start-1 row-start-1 flex flex-col lg:flex-row lg:items-center lg:gap-5 lg:px-10 lg:py-7 xl:px-12">
          <div className="relative z-20 w-full shrink-0 px-6 pt-8 sm:px-8 lg:w-[44%] lg:px-0 lg:pb-0 lg:pt-0">
            <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-[#fce001]/80 px-3.5 py-1.5 lg:mb-4">
              <span className="relative flex h-[6px] w-[6px] items-center justify-center">
                <span className="absolute h-[12px] w-[12px] rounded-full bg-gradient-to-r from-[#FCE001] to-[#FDB813]/35 blur-[3px]" />
                <span className="relative h-[6px] w-[6px] rounded-full bg-tp-gradient" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] tp-gradient-text lg:text-[10px]">
                Ready to Explore?
              </span>
            </div>

            <h2 className="mb-3 font-extrabold leading-[1.08] tracking-tight text-white lg:mb-3.5">
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                Plan it.
              </span>
              <em
                className="my-[2px] inline-block rounded-[7px] border border-[#fce001]/50 px-2 pb-0.5 text-[clamp(28px,7vw,34px)] bg-tp-gradient bg-clip-text font-medium italic text-transparent lg:my-[3px] lg:px-2.5 lg:text-[40px]"
                style={{ fontStyle: "italic" }}
              >
                Travel it.
              </em>
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                Enjoy it.
              </span>
            </h2>

            <p className="mb-4 max-w-[400px] space-y-2 lg:max-w-[355px] min-[1100px]:max-w-[400px] text-[13px] leading-[1.55] text-white/85 lg:mb-4 lg:text-[14px] lg:leading-[1.6] lg:text-[#b7b1a4]">
              <span className="block">
                Whether you&apos;re travelling with family, planning a group
                tour, visiting the northern areas, or taking a short break from
                the city, Traveling Partner helps you arrange tourism travel in
                Pakistan without the usual transport hassle.
              </span>
              <span className="block">
                Choose your destination, book a verified travel driver, and plan
                your journey around your own schedule.
              </span>
              <span className="block">
                Travel Pakistan your way with Traveling Partner.
              </span>
            </p>

            <div className="mb-4 flex flex-wrap gap-2 lg:mb-4 lg:gap-3">
              <StoreButton store="google" />
              <StoreButton store="apple" />
            </div>

            {/* Stats — mobile: 3 boxes in black top only; desktop: single card */}
            <div className="relative z-20 flex w-full shrink-0 flex-col gap-2 lg:hidden">
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-star.png`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                  />
                }
                value="4.8+"
                label="Rating"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-map.png`}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] object-contain"
                  />
                }
                value="50K+"
                label="Trips Completed"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-clock.png`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                  />
                }
                value="24/7"
                label="Support"
              />
            </div>
            <div className="relative z-20 hidden h-auto w-full shrink-0 rounded-[14px] border border-white/10 bg-[#171410]/85 px-4 py-2.5 backdrop-blur-sm lg:inline-flex lg:w-auto lg:max-w-[500px] lg:flex-row lg:items-center">
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-star.png`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                  />
                }
                value="4.8+"
                label="Rating"
              />
              <span
                className="mx-5 block h-8 w-px bg-white/12"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-map.png`}
                    alt=""
                    width={22}
                    height={22}
                    className="h-[22px] w-[22px] object-contain"
                  />
                }
                value="50K+"
                label="Trips Completed"
              />
              <span
                className="mx-5 block h-8 w-px bg-white/12"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-clock.png`}
                    alt=""
                    width={18}
                    height={18}
                    className="h-[18px] w-[18px] object-contain"
                  />
                }
                value="24/7"
                label="Support"
              />
            </div>
          </div>

          {/* Chips over lower cover (phone / car zone) */}
          <div className="relative z-10 mt-auto min-h-0 w-full flex-1 px-2 pb-7 lg:mt-0 lg:min-h-[300px] lg:flex-1 lg:px-0 lg:pb-0">
            <svg
              className="pointer-events-none absolute right-[calc(12%-4px)] top-[2%] hidden h-[70%] w-[52%] lg:block"
              viewBox="0 0 340 420"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M 62 26 C 120 -2, 175 25, 188 75 C 205 140, 200 185, 185 225 C 168 270, 145 310, 120 360 C 105 385, 90 400, 78 412"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="2 14"
              />
            </svg>

            {/* Mobile: equal-gap stack; desktop: absolute positions */}
            <div className="absolute right-1 top-[22%] flex flex-col gap-3 sm:right-[2%] lg:contents">
              <FloatChip
                className="relative lg:absolute lg:right-[1%] lg:top-[6%]"
                title="Live Tracking"
                subtitle="Track now"
                icon={
                  <Image
                    src={`${ASSETS}/icon-live-gps.png`}
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px] object-contain lg:h-[30px] lg:w-[30px]"
                  />
                }
              />
              <FloatChip
                className="relative lg:absolute lg:right-[1%] lg:top-[28%]"
                title="Safe & Secure"
                subtitle="Your safety"
                delay="0.8s"
                icon={
                  <Image
                    src={`${ASSETS}/icon-safe-shield.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain lg:h-[28px] lg:w-[28px]"
                  />
                }
              />
              <FloatChip
                className="relative lg:absolute lg:right-[1%] lg:top-[50%]"
                title="On-Time Trips"
                subtitle="Always"
                delay="1.6s"
                icon={
                  <Image
                    src={`${ASSETS}/icon-on-time.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain lg:h-[28px] lg:w-[28px]"
                  />
                }
              />
            </div>
            {/* Mobile: keeps room for the badges and picture on narrow phones */}
            <div className="aspect-[358/412] w-full lg:hidden" aria-hidden="true" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes rtt-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .rtt-float {
          animation: rtt-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .rtt-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
