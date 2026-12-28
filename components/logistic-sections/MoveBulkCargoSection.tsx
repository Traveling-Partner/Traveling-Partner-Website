"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const ASSETS = "/images/logistic/move-bulk-cargo";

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
          ? "flex w-full items-center gap-3 rounded-[14px] border border-black/10 bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
          : "flex items-center gap-3 px-1 py-2.5 lg:gap-2.5 lg:px-0 lg:py-0"
      }
    >
      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] border border-[#fce001]/50 bg-[#fce001]/30 lg:h-[34px] lg:w-[34px] lg:rounded-[10px] lg:border-[#fce001]/40 lg:bg-[#fce001]/25">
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
      className={`mbc-float flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.18)] lg:gap-2.5 lg:py-1.5 lg:pl-1.5 lg:pr-4 ${className}`}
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

export default function MoveBulkCargoSection() {
  return (
    <section className="bg-[#FEFBF6] py-4 sm:py-6">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] bg-[#0b0b0b] sm:rounded-[28px]">
        {/* Background — same shell as Ready to Send */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Mobile/tablet: phone + map part of the cover, anchored to the bottom */}
          <div className="absolute inset-x-0 bottom-0 aspect-[474/529] lg:hidden">
            <Image
              src={`${ASSETS}/bg-truck-map-v3.webp`}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-right"
            />
            <div
              className="absolute inset-x-0 top-0 h-1/4"
              style={{
                background:
                  "linear-gradient(180deg, #0b0b0b 0%, rgba(11,11,11,0) 100%)",
              }}
            />
          </div>
          {/* Desktop background */}
          <div className="absolute inset-y-0 right-0 hidden aspect-[1024/662] lg:block">
            <Image
              src={`${ASSETS}/bg-truck-map-v3.webp`}
              alt=""
              fill
              sizes="(max-width: 1280px) 60vw, 700px"
              className="object-contain object-right"
            />
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-5 lg:px-10 lg:py-6 xl:px-12">
          {/* ── Content ── */}
          <div className="relative z-10 w-full px-6 pb-0 pt-7 sm:px-8 lg:w-[46%] lg:shrink-0 lg:px-0 lg:pb-0 lg:pt-0">
            {/* Badge */}
            <div className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5 ring-1 ring-inset ring-[#fce001]/80 lg:mb-3">
              <span className="relative flex h-[6px] w-[6px] items-center justify-center">
                <span className="absolute h-[12px] w-[12px] rounded-full bg-gradient-to-r from-[#FCE001] to-[#FDB813]/35 blur-[3px]" />
                <span className="relative h-[6px] w-[6px] rounded-full bg-tp-gradient" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] tp-gradient-text lg:text-[10px]">
                Business deliveries
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-2.5 font-extrabold leading-[1.06] tracking-tight text-white lg:mb-3">
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                Load it,
              </span>
              <em
                className="my-[2px] inline-block rounded-[7px] border-b-[3px] border-r-[3px] border-black bg-tp-gradient px-2 pb-0.5 text-[clamp(28px,7vw,34px)] font-medium italic text-[#0b0b0b] lg:my-[3px] lg:px-2.5 lg:text-[40px]"
                style={{ fontStyle: "italic" }}
              >
                move it,
              </em>
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                delivered.
              </span>
            </h2>

            <div className="mb-3 max-w-[400px] space-y-1 text-[12px] leading-[1.45] text-white/85 lg:mb-3 lg:text-[13px] lg:leading-[1.5] lg:text-[#b7b1a4]">
              <p>Business deliveries without the back and forth.</p>
              <p>
                Some businesses send five deliveries a day. Others send
                hundreds. Whatever your workload looks like, Traveling Partner
                helps you keep things moving without making logistics another
                job to manage.
              </p>
              <p>
                Track every shipment. Know where your drivers are. Keep your
                customers updated.
              </p>
              <p>Download the app today.</p>
            </div>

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
                    src={`${ASSETS}/icon-truck.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="200+"
                label="Business Clients"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-box.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="10K+"
                label="Tons Delivered"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-globe.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="Nationwide"
                label="Coverage"
              />
            </div>
            <div className="relative z-20 hidden h-auto w-full shrink-0 rounded-[14px] border border-black/8 bg-white px-4 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.10)] lg:inline-flex lg:w-auto lg:max-w-[500px] lg:flex-row lg:items-center">
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-truck.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="200+"
                label="Business Clients"
              />
              <span
                className="mx-4 block h-7 w-px bg-black/10"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-box.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="10K+"
                label="Tons Delivered"
              />
              <span
                className="mx-4 block h-7 w-px bg-black/10"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-globe.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="Nationwide"
                label="Coverage"
              />
            </div>
          </div>

          {/* Visual + chips — same height shell as Ready to Send */}
          <div className="relative z-10 mt-2 flex w-full items-center justify-center px-2 pb-6 lg:mt-0 lg:min-h-[260px] lg:flex-1 lg:px-0 lg:pb-0">
            <div
              className="relative aspect-[474/529] w-full lg:hidden"
              aria-hidden="true"
            />
          </div>

          {/* Badges — same box as the cover image, so they stay clear of the truck at every width */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 aspect-[474/529] lg:inset-y-0 lg:left-auto lg:right-0 lg:aspect-[1024/662]">
            <FloatChip
              className="absolute bottom-[66%] right-1 sm:right-[4%] lg:right-[46px] xl:right-[54px]"
              title="Live GPS"
              subtitle="Track now"
              icon={
                <Image
                  src={`${ASSETS}/icon-live-gps.png`}
                  alt=""
                  width={30}
                  height={30}
                  className="h-[26px] w-[26px] object-contain lg:h-[30px] lg:w-[30px]"
                />
              }
            />
            <FloatChip
              className="absolute top-[62%] right-1 sm:right-[4%] lg:right-[46px] xl:right-[54px]"
              title="No Fees"
              subtitle="Direct deal"
              delay="1.4s"
              icon={
                <Image
                  src={`${ASSETS}/icon-no-fee.png`}
                  alt=""
                  width={30}
                  height={30}
                  className="h-[26px] w-[26px] object-contain lg:h-[30px] lg:w-[30px]"
                />
              }
            />
          </div>
        </div>
      </div>
      </div>

      <style jsx global>{`
        @keyframes mbc-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .mbc-float {
          animation: mbc-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .mbc-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
