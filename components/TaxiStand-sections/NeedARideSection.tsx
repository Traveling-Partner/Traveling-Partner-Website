"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const ASSETS = "/images/taxi-stand/need-a-ride";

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
          ? "flex w-full items-center gap-3.5 rounded-[16px] border border-white/10 bg-white/[0.13] px-3.5 py-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-md"
          : "flex items-center gap-3.5 px-1 py-3.5 lg:gap-2.5 lg:px-0 lg:py-0"
      }
    >
      <span className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-[#fce001]/30 bg-[#fce001]/15 lg:h-[36px] lg:w-[36px] lg:rounded-[10px] lg:border-[#fce001]/25 lg:bg-[#fce001]/12">
        {icon}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[17px] font-bold tracking-tight text-white lg:text-[15px]">
          {value}
        </span>
        <span className="mt-0.5 block text-[12px] text-white/50 lg:mt-0 lg:text-[12px]">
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
      className={`nar-float flex w-[140px] items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:w-[156px] lg:w-[180px] lg:gap-2.5 lg:py-1.5 lg:pl-1.5 lg:pr-3.5 ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full bg-tp-gradient lg:h-[40px] lg:w-[40px]">
        {icon}
      </span>
      <span className="min-w-0 flex-1 leading-tight">
        <span className="block truncate text-[13px] font-bold text-[#0b0b0b] lg:text-[14px]">
          {title}
        </span>
        <span className="block w-fit max-w-full truncate text-[8px] font-bold uppercase tracking-[0.14em] brand-gradient-text lg:text-[9px] lg:tracking-[0.16em]">
          {subtitle}
        </span>
      </span>
    </div>
  );
}

export default function NeedARideSection() {
  return (
    <section className="bg-[#FEFBF6] py-2 sm:py-3">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] bg-[#070604] sm:rounded-[28px]">
        {/* Background */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {/* Mobile/tablet: phone + car part of the cover, anchored to the bottom */}
          <div className="absolute inset-x-0 bottom-0 aspect-[560/579] lg:hidden">
            <Image
              src={`${ASSETS}/bg-taxi-city-v2.png`}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[85%_50%]"
            />
            <div
              className="absolute inset-x-0 top-0 h-1/5"
              style={{
                background:
                  "linear-gradient(180deg, rgba(7,6,4,0.35) 0%, rgba(7,6,4,0) 100%)",
              }}
            />
          </div>
          {/* Desktop: landscape city/taxi */}
          <Image
            src={`${ASSETS}/bg-taxi-city-v2.png`}
            alt=""
            fill
            sizes="100vw"
            className="hidden object-contain object-right opacity-90 lg:block"
          />
          {/* Desktop fades only — mobile art already includes black top */}
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #070604 0%, rgba(7,6,4,0.96) 26%, rgba(7,6,4,0.55) 44%, rgba(7,6,4,0) 62%)",
            }}
          />
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,6,4,0.55) 0%, rgba(7,6,4,0) 22%, rgba(7,6,4,0) 82%, rgba(7,6,4,0.45) 100%)",
            }}
          />
        </div>

        <div className="relative flex flex-col lg:min-h-[420px] lg:flex-row lg:items-center lg:gap-5 lg:px-10 lg:py-6 xl:px-12">
          {/* ── Content ── */}
          <div className="relative z-10 w-full px-6 pb-0 pt-5 sm:px-8 lg:w-[44%] lg:shrink-0 lg:px-0 lg:pb-0 lg:pt-0">
            {/* Badge */}
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#fce001]/80 px-3.5 py-1.5 lg:mb-3">
              <span className="relative flex h-[6px] w-[6px] items-center justify-center">
                <span className="absolute h-[12px] w-[12px] rounded-full bg-gradient-to-r from-[#FCE001] to-[#FDB813]/35 blur-[3px]" />
                <span className="relative h-[6px] w-[6px] rounded-full bg-tp-gradient" />
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.2em] tp-gradient-text lg:text-[10px]">
                Need a ride?
              </span>
            </div>

            {/* Heading */}
            <h2 className="mb-2 font-extrabold leading-[1.08] tracking-tight text-white lg:mb-2.5">
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                Tap it,
              </span>
              <em
                className="my-[2px] inline-block rounded-[7px] border border-[#fce001]/50 px-2 pb-0.5 text-[clamp(28px,7vw,34px)] bg-tp-gradient bg-clip-text font-medium italic text-transparent lg:my-[3px] lg:px-2.5 lg:text-[40px]"
                style={{ fontStyle: "italic" }}
              >
                ride it,
              </em>
              <span className="block text-[clamp(28px,7vw,34px)] lg:text-[40px]">
                arrive.
              </span>
            </h2>

            {/* Description */}
            <div className="mb-3 max-w-[400px] space-y-1 text-[13px] leading-[1.45] text-white/85 lg:mb-3 lg:text-[14px] lg:leading-[1.5] lg:text-[#b7b1a4]">
              <p>
                Going somewhere? Open the app, choose your destination, and
                you&apos;re ready to go. You&apos;ll see the fare before the ride
                starts, know who&apos;s picking you up, and follow your trip with
                real-time GPS tracking.
              </p>
              <p>
                Whether it&apos;s your daily commute or an airport transfer
                service, getting there shouldn&apos;t take more effort than
                opening an app.
              </p>
            </div>

            {/* Store buttons */}
            <div className="mb-3 grid grid-cols-2 gap-2 lg:mb-3 lg:flex lg:gap-3">
              <StoreButton store="google" />
              <StoreButton store="apple" />
            </div>

            {/* Stats — mobile: 3 full-width boxes; desktop: single card */}
            <div className="flex w-full flex-col gap-2.5 lg:hidden">
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-star.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="4.8★"
                label="Rating"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-car.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                }
                value="100K+"
                label="City Rides"
              />
              <StatItem
                boxed
                icon={
                  <Image
                    src={`${ASSETS}/icon-bolt.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="< 5 min"
                label="Pickup Time"
              />
            </div>
            <div className="hidden w-full rounded-[14px] border border-white/10 bg-[#171410]/85 px-4 py-2.5 backdrop-blur-sm lg:inline-flex lg:w-auto lg:max-w-[500px] lg:flex-row lg:items-center">
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-star.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="4.8★"
                label="Rating"
              />
              <span
                className="mx-5 block h-8 w-px bg-white/12"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-car.png`}
                    alt=""
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                }
                value="100K+"
                label="City Rides"
              />
              <span
                className="mx-5 block h-8 w-px bg-white/12"
                aria-hidden="true"
              />
              <StatItem
                icon={
                  <Image
                    src={`${ASSETS}/icon-bolt.png`}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                }
                value="< 5 min"
                label="Pickup Time"
              />
            </div>
          </div>

          {/* ── Visual: phone + chips ── */}
          <div className="relative z-10 mt-1 flex w-full items-center justify-center px-2 pb-5 lg:mt-0 lg:min-h-[400px] lg:flex-1 lg:px-0 lg:pb-0">
            <svg
              className="pointer-events-none absolute right-[2%] top-[2%] hidden h-[64%] w-[52%]"
              viewBox="0 0 340 400"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M60 8 C 190 -14, 300 60, 296 132 C 292 210, 180 250, 148 372"
                stroke="rgba(255,255,255,0.65)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="2 14"
              />
            </svg>

            <div className="nar-phone relative aspect-[375/739] w-[190px] sm:w-[200px] lg:w-[220px] xl:w-[235px]">
              <div
                className="pointer-events-none invisible absolute left-1/2 top-1/2 h-[110%] w-[160%] -translate-x-1/2 -translate-y-1/2 rounded-full"
                aria-hidden="true"
                style={{
                  background:
                    "radial-gradient(ellipse 50% 50% at 50% 55%, rgba(253,184,19,0.22), transparent 70%)",
                }}
              />
              <Image
                src={`${ASSETS}/phone-cutout.png`}
                alt="Traveling Partner app showing available rides"
                fill
                sizes="(max-width: 640px) 260px, 340px"
                className="invisible object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.6)]"
              />
            </div>

            <FloatChip
              className="absolute bottom-[calc((100vw-32px)*0.78)] right-[5%] sm:bottom-[calc((100vw-48px)*0.78)] lg:bottom-auto lg:right-[1%] lg:top-[10%]"
              title="Nearest Driver"
              subtitle="Under 5 min"
              icon={
                <Image
                  src={`${ASSETS}/icon-driver.png`}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain lg:h-[26px] lg:w-[26px]"
                />
              }
            />
            <FloatChip
              className="absolute bottom-[calc((100vw-32px)*0.19)] right-[5%] sm:bottom-[calc((100vw-48px)*0.19)] lg:bottom-auto lg:right-[1%] lg:top-[48%]"
              title="No Surge"
              subtitle="Fair Pricing"
              delay="1.4s"
              icon={
                <Image
                  src={`${ASSETS}/icon-no-surge.png`}
                  alt=""
                  width={24}
                  height={24}
                  className="h-6 w-6 object-contain lg:h-[26px] lg:w-[26px]"
                />
              }
            />
          </div>
        </div>
      </div>
      </div>

      <style jsx global>{`
        @keyframes nar-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .nar-float {
          animation: nar-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .nar-float {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
