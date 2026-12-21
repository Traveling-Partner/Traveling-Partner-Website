"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function PeopleIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

/**
 * Trip page hero — pixel-matched to Figma, same system as
 * Taxi Ride / Pool Ride / Delivery / Logistics heroes.
 */
export default function TripHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FEFBF6]">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 55% 45% at 8% 92%, rgba(253,184,19,0.22), transparent 70%),
            radial-gradient(ellipse 45% 40% at 92% 12%, rgba(252,224,1,0.2), transparent 65%),
            radial-gradient(ellipse 40% 35% at 88% 88%, rgba(253,184,19,0.12), transparent 70%)
          `,
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 hidden opacity-40 lg:block"
        aria-hidden="true"
        style={{
          backgroundImage: `
            linear-gradient(to right, transparent calc(50% - 0.5px), rgba(0,0,0,0.06) calc(50% - 0.5px), rgba(0,0,0,0.06) calc(50% + 0.5px), transparent calc(50% + 0.5px)),
            linear-gradient(to bottom, transparent calc(58% - 0.5px), rgba(0,0,0,0.05) calc(58% - 0.5px), rgba(0,0,0,0.05) calc(58% + 0.5px), transparent calc(58% + 0.5px))
          `,
        }}
      />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 pb-14 pt-[100px] sm:px-6 md:pb-16 md:pt-[120px] lg:flex-row lg:items-start lg:gap-6 lg:px-8 lg:pb-20 lg:pt-[130px] xl:gap-8 xl:pb-24 xl:pt-[140px]">
        {/* Left content */}
        <div className="w-full max-w-xl lg:max-w-[420px] lg:shrink-0">
          <div
            className="trip-hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-tp-gradient" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-[11px]">
              Travel Farther
            </span>
          </div>

          <h1
            className="trip-hero-fade mb-4 flex flex-wrap items-end gap-1.5 text-[42px] font-extrabold leading-[1.05] tracking-tight text-[#0b0b0b] sm:gap-2 sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
            style={{ animationDelay: "80ms" }}
          >
            <span>Tourism</span>
            <span
              className="relative mb-[0.08em] ml-1 inline-flex h-[0.82em] w-[0.48em] shrink-0 origin-center items-end justify-center rounded-[10.8px] border-b-[5px] border-r-[5px] border-black bg-tp-gradient pb-[0.2em] shadow-[0_8px_24px_rgba(253,184,19,0.35)] sm:ml-1.5"
              style={{ transform: "rotate(-1.5deg)" }}
              aria-hidden="true"
            >
              <span className="h-[0.2em] w-[0.2em] rounded-full bg-black" />
            </span>
          </h1>

          <p
            className="trip-hero-fade mb-5 w-fit text-[13px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-sm sm:tracking-[0.18em]"
            style={{ animationDelay: "140ms" }}
          >
            Travel farther. Travel easier.
          </p>

          <p
            className="trip-hero-fade mb-8 max-w-md space-y-3 text-[15px] leading-relaxed text-[#4a4a45] sm:text-base sm:leading-[1.7]"
            style={{ animationDelay: "200ms" }}
          >
            <span className="block">
              Traveling Partner makes tourism travel in Pakistan easier to plan.
              Whether you&apos;re heading to the northern areas, planning a
              family holiday, arranging a group tour, or taking a weekend
              getaway, you can book travel through one platform.
            </span>
            <span className="block">
              Choose your route, set your travel plans, and travel with verified
              drivers. From short escapes to longer journeys, Traveling Partner
              helps you arrange comfortable and reliable tourism transport across
              Pakistan.
            </span>
          </p>

          <div
            className="trip-hero-fade mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "280ms" }}
          >
            <StoreButton store="google" serviceHero />
            <StoreButton store="apple" serviceHero />
          </div>

          <div
            className="trip-hero-fade inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-dashed border-[#d4d0c6] bg-white px-3.5 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
            style={{ animationDelay: "360ms" }}
          >
            <PeopleIcon className="h-4 w-4 shrink-0 tp-gradient-icon" />
            <span className="text-[12px] text-[#4a4a45] sm:text-[13px]">
              <span className="font-normal text-[#6f6e68]">
                Verified travel drivers · Transparent fares ·
              </span>{" "}
              <strong className="font-bold text-[#0b0b0b]">
                Flexible plans
              </strong>
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          className="trip-hero-image relative flex w-full justify-center lg:min-w-0 lg:flex-1 lg:justify-start"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative w-full max-w-[560px] lg:max-w-none">
            <div
              className="pointer-events-none absolute bottom-[6%] left-[14%] right-[10%] h-[14%] rounded-[100%] bg-black/14 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative aspect-square w-full sm:aspect-[5/4]">
              <Image
                src="/images/trip/hero-suv-yellow.webp"
                alt="Traveling Partner trip SUV"
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 620px"
                className="object-contain object-center drop-shadow-[0_28px_40px_rgba(0,0,0,0.16)]"
              />
            </div>

            {/* Floating: Trusted Travelers */}
            <div className="trip-float absolute left-0 top-[8%] z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:left-[2%] sm:top-[10%] sm:px-5 sm:py-3.5">
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Trusted Travelers
              </p>
              <p className="w-fit text-2xl font-extrabold leading-none tp-gradient-text sm:text-3xl">
                10K+
              </p>
            </div>

            {/* Floating: Service Uptime */}
            <div
              className="trip-float absolute bottom-[8%] right-0 z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:bottom-[10%] sm:right-[2%] sm:px-5 sm:py-3.5"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Service Uptime
              </p>
              <p className="w-fit text-2xl font-extrabold leading-none tp-gradient-text sm:text-3xl">
                24/7
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes trip-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes trip-fade-in {
          from {
            opacity: 0;
            transform: translateX(28px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes trip-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .trip-hero-fade {
          opacity: 0;
          animation: trip-fade-up 0.55s ease-out forwards;
        }

        .trip-hero-image {
          opacity: 0;
          animation: trip-fade-in 0.7s ease-out forwards;
        }

        .trip-float {
          animation: trip-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .trip-hero-fade,
          .trip-hero-image,
          .trip-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
