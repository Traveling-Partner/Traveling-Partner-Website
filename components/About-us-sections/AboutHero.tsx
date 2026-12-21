"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

function PakistanFlag({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 36 24" aria-hidden="true">
      <rect width="36" height="24" rx="2" fill="#01411C" />
      <rect width="9" height="24" fill="#fff" />
      <circle cx="21.5" cy="12" r="5.2" fill="#fff" />
      <circle cx="23.2" cy="11.2" r="4.2" fill="#01411C" />
      <path
        fill="#fff"
        d="M26.8 7.2l.55 1.55 1.65.05-1.3 1 .45 1.6-1.35-.9-1.35.9.45-1.6-1.3-1 1.65-.05z"
      />
    </svg>
  );
}

/**
 * About Us hero — 1:1 Figma match, same system as
 * Taxi / Pool / Delivery / Logistics / Trip heroes.
 */
export default function AboutHero() {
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

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 pb-14 pt-[100px] sm:px-6 md:pb-16 md:pt-[120px] lg:flex-row lg:items-center lg:gap-6 lg:px-8 lg:pb-20 lg:pt-[130px] xl:gap-8 xl:pb-24 xl:pt-[140px]">
        {/* Left content */}
        <div className="w-full max-w-xl lg:max-w-[440px] lg:shrink-0">
          <div
            className="about-hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-tp-gradient" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-[11px]">
              Trusted Across Pakistan
            </span>
          </div>

          <h1
            className="about-hero-fade mb-4 text-[42px] font-extrabold leading-[1.05] tracking-tight text-[#0b0b0b] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
            style={{ animationDelay: "80ms" }}
          >
            About{" "}
            <span
              className="relative inline-block origin-center rounded-[10.8px] border-b-[5px] border-r-[5px] border-black bg-tp-gradient px-3 py-1 shadow-[0_8px_24px_rgba(253,184,19,0.35)] sm:px-4 sm:py-1.5"
              style={{ transform: "rotate(-1.5deg)" }}
            >
              <em className="font-medium italic text-black">Us.</em>
            </span>
          </h1>

          <p
            className="about-hero-fade mb-5 text-[13px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-sm sm:tracking-[0.18em]"
            style={{ animationDelay: "140ms" }}
          >
            More than a ride. A better way to move.
          </p>

          <p
            className="about-hero-fade mb-8 max-w-md text-[15px] leading-relaxed text-[#4a4a45] sm:text-base sm:leading-[1.7]"
            style={{ animationDelay: "200ms" }}
          >
            Every day, people need to get somewhere. Some are heading to work.
            Others are visiting family, sending an important parcel, or keeping
            their business running. Traveling Partner started with a simple idea
            to make everyday transportation easier. By bringing rides,
            deliveries, and logistics into one platform, we help people travel
            with confidence, drivers earn with flexibility, and businesses keep
            moving. Everything we build is focused on making every journey and
            delivery simpler, safer, and more reliable.
          </p>

          <div
            className="about-hero-fade mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "280ms" }}
          >
            <StoreButton store="google" />
            <StoreButton store="apple" />
          </div>

          <div
            className="about-hero-fade inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-dashed border-[#d4d0c6] bg-white px-3.5 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
            style={{ animationDelay: "360ms" }}
          >
            <PakistanFlag className="h-4 w-6 shrink-0 rounded-[2px] shadow-sm" />
            <span className="text-[12px] text-[#4a4a45] sm:text-[13px]">
              <span className="font-normal text-[#6f6e68]">
                Community · Commission-Free ·
              </span>{" "}
              <strong className="font-bold text-[#0b0b0b]">
                Made for Pakistan
              </strong>
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          className="about-hero-image relative flex w-full justify-center lg:min-w-0 lg:flex-1 lg:justify-end lg:pr-6 xl:pr-10"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative w-full max-w-[400px] sm:max-w-[440px] lg:max-w-[480px] xl:max-w-[520px]">
            <div className="relative aspect-square w-full overflow-hidden rounded-[28px] sm:rounded-[32px] lg:rounded-[36px]">
              <Image
                src="/images/about/hero-team.png"
                alt="Traveling Partner team across Pakistan"
                fill
                priority
                sizes="(max-width: 768px) 90vw, 500px"
                className="object-cover object-center"
              />
              {/* Soft bottom fade into cream — matches Figma vignette */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#FEFBF6] via-[#FEFBF6]/55 to-transparent"
                aria-hidden="true"
              />
            </div>

            {/* Floating: Services */}
            <div className="about-float absolute -left-3 -top-2 z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:-left-4 sm:-top-3 sm:px-5 sm:py-3.5 lg:-left-5 lg:-top-4">
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Services
              </p>
              <p className="w-fit text-2xl font-extrabold leading-none tp-gradient-text sm:text-3xl">
                5+
              </p>
            </div>

            {/* Floating: Zero Commission */}
            <div
              className="about-float absolute -right-1 bottom-[6%] z-10 rounded-2xl bg-white px-4 py-3 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:bottom-[8%] sm:right-0 sm:px-5 sm:py-3.5"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Zero Commission
              </p>
              <p className="w-fit text-2xl font-extrabold leading-none tp-gradient-text sm:text-3xl">
                0%
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes about-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes about-fade-in {
          from {
            opacity: 0;
            transform: translateX(28px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes about-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .about-hero-fade {
          opacity: 0;
          animation: about-fade-up 0.55s ease-out forwards;
        }

        .about-hero-image {
          opacity: 0;
          animation: about-fade-in 0.7s ease-out forwards;
        }

        .about-float {
          animation: about-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .about-hero-fade,
          .about-hero-image,
          .about-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
