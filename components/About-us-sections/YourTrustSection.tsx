"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const ASSETS = "/images/about/your-trust";
const SHARED_ICONS = "/images/taxi-stand/need-a-ride";
const DELIVERY_ICONS = "/images/delivery/ready-to-send";
const TRIP_ICONS = "/images/trip/ready-to-trip";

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
          ? "flex w-full items-center gap-3 rounded-[16px] border border-black/10 bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          : "flex items-center gap-3.5 px-1 py-3.5 lg:gap-2.5 lg:px-0 lg:py-0"
      }
    >
      <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-[#fce001]/50 bg-[#fce001]/30 lg:h-[36px] lg:w-[36px] lg:rounded-[10px] lg:border-[#fce001]/40 lg:bg-[#fce001]/25">
        {icon}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[17px] font-bold tracking-tight text-[#0b0b0b] lg:text-[15px]">
          {value}
        </span>
        <span className="mt-0.5 block text-[12px] text-[#6f6e68] lg:mt-0">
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
      className={`ytom-float flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.18)] lg:gap-2.5 lg:py-1.5 lg:pl-1.5 lg:pr-4 ${className}`}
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

export default function YourTrustSection() {
  return (
    <section className="bg-[#FEFBF6] py-4 sm:py-6">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] bg-[#0d0d0c] sm:rounded-[28px] lg:min-h-[560px]">
        {/* Mobile cover IN FLOW — same pattern as Going same way */}
        <Image
          src={`${ASSETS}/bg-journey-mobile-v3.webp`}
          alt=""
          width={752}
          height={1808}
          sizes="400px"
          className="pointer-events-none relative z-0 block h-auto w-full select-none lg:hidden"
          style={{ width: "100%", height: "auto" }}
          priority
        />

        {/* Desktop background */}
        <div
          className="pointer-events-none absolute inset-0 z-0 hidden bg-[#0d0d0c] lg:block"
          aria-hidden="true"
        >
          <div className="absolute inset-y-0 right-0 aspect-[5648/3196]">
            <Image
              src={`${ASSETS}/bg-journey-v5.webp`}
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1152px"
              quality={95}
              className="object-contain object-right"
              priority
            />
          </div>
          {/* Small laptops: keeps the text readable where it meets the picture */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0d0d0c_22%,transparent_56%)] xl:hidden" />
        </div>

        {/* Content overlays cover on mobile; side-by-side on desktop */}
        <div className="absolute inset-0 z-10 flex flex-col lg:relative lg:inset-auto lg:min-h-[560px] lg:flex-row lg:items-center lg:gap-5 lg:px-10 lg:py-6 xl:px-12">
          <div className="relative z-20 w-full shrink-0 px-6 pt-7 sm:px-8 lg:w-[46%] lg:px-0 lg:pb-0 lg:pt-0">
            {/* Badge */}
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5 ring-1 ring-inset ring-[#fce001]/80 lg:mb-3">
              <span className="relative flex h-[6px] w-[6px] items-center justify-center">
                <span className="absolute h-[12px] w-[12px] rounded-full bg-gradient-to-r from-[#FCE001] to-[#FDB813]/35 blur-[3px]" />
                <span className="relative h-[6px] w-[6px] rounded-full bg-tp-gradient" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] tp-gradient-text lg:text-[10px]">
                One platform. Every journey.
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-2.5 font-extrabold leading-[1.06] tracking-tight text-white lg:mb-3">
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                One Platform.
              </span>
              <em
                className="my-[2px] inline-block rounded-[7px] border-b-[3px] border-r-[3px] border-black bg-tp-gradient px-2 pb-0.5 text-[clamp(28px,7vw,34px)] font-medium italic text-[#0b0b0b] lg:my-[3px] lg:px-2.5 lg:text-[40px]"
                style={{ fontStyle: "italic" }}
              >
                Every Journey.
              </em>
            </h2>

            <p className="mb-3 max-w-[400px] text-[12px] leading-[1.45] text-white/85 lg:mb-3 lg:text-[#b7b1a4] lg:text-[13px] lg:leading-[1.5]">
              Everything you need to travel, deliver, or move your business is
              available in one app. Download the app and get started today.
            </p>

            {/* Store buttons */}
            <div className="mb-3 flex flex-wrap gap-2 lg:mb-3.5 lg:gap-3">
              <StoreButton store="google" />
              <StoreButton store="apple" />
            </div>

            {/* Stats — mobile: 3 full-width boxes; desktop: single card */}
            <div className="relative z-20 flex w-full shrink-0 flex-col gap-2 lg:hidden">
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${SHARED_ICONS}/icon-star.png`}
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
                    src={`${DELIVERY_ICONS}/icon-box.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="50K+"
                label="Trips Completed"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${TRIP_ICONS}/icon-clock.png`}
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
            <div className="relative z-20 hidden h-auto w-full shrink-0 rounded-[14px] border border-black/8 bg-white px-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.10)] lg:inline-flex lg:w-auto lg:max-w-[500px] lg:flex-row lg:items-center">
              <StatItem
                icon={
                  <Image
                    src={`${SHARED_ICONS}/icon-star.png`}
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
                className="mx-5 block h-8 w-px bg-black/10"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${DELIVERY_ICONS}/icon-box.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="50K+"
                label="Trips Completed"
              />
              <span
                className="mx-5 block h-8 w-px bg-black/10"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${TRIP_ICONS}/icon-clock.png`}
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

          {/* Chips over lower cover (phone / van zone) */}
          <div className="relative z-10 mt-auto min-h-0 w-full flex-1 px-2 pb-6 lg:mt-0 lg:min-h-[280px] lg:flex-1 lg:px-0 lg:pb-0">
            <div className="absolute right-1 top-[22%] flex flex-col gap-3 sm:right-[2%] lg:contents">
              <FloatChip
                className="relative lg:absolute lg:right-[2%] lg:top-[12%]"
                title="Live Tracking"
                subtitle="Track now"
                icon={
                  <Image
                    src={`${TRIP_ICONS}/icon-live-gps.png`}
                    alt=""
                    width={26}
                    height={26}
                    className="h-[26px] w-[26px] object-contain lg:h-[30px] lg:w-[30px]"
                  />
                }
              />
              <FloatChip
                className="relative lg:absolute lg:right-[2%] lg:top-[36%]"
                title="Safe & Secure"
                subtitle="Your safety"
                delay="0.8s"
                icon={
                  <Image
                    src={`${TRIP_ICONS}/icon-safe-shield.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain lg:h-[28px] lg:w-[28px]"
                  />
                }
              />
              <FloatChip
                className="relative lg:absolute lg:right-[2%] lg:top-[60%]"
                title="On-Time Trips"
                subtitle="Always"
                delay="1.6s"
                icon={
                  <Image
                    src={`${TRIP_ICONS}/icon-on-time.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain lg:h-[28px] lg:w-[28px]"
                  />
                }
              />
            </div>
          </div>
        </div>
      </div>
      </div>

      <style jsx global>{`
        @keyframes ytom-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .ytom-float {
          animation: ytom-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .ytom-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
