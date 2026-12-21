"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Logistics page hero — pixel-matched to Figma, same system as
 * Taxi Ride / Pool Ride / Delivery heroes.
 */
export default function LogisticsHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FEFBF6]">
      {/* Soft brand glows */}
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

      {/* Subtle editorial grid */}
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
            className="logistics-hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-tp-gradient" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-[11px]">
              Enterprise Logistics
            </span>
          </div>

          <h1
            className="logistics-hero-fade mb-4 flex flex-wrap items-end gap-1.5 text-[42px] font-extrabold leading-[1.05] tracking-tight text-[#0b0b0b] sm:gap-2 sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
            style={{ animationDelay: "80ms" }}
          >
            <span>Logistics</span>
            {/* Full-stop mark — same yellow sticker system as Taxi / Delivery heroes */}
            <span
              className="relative mb-[0.08em] ml-1 inline-flex h-[0.82em] w-[0.48em] shrink-0 origin-center items-end justify-center rounded-[10.8px] border-b-[5px] border-r-[5px] border-black bg-tp-gradient pb-[0.2em] shadow-[0_8px_24px_rgba(253,184,19,0.35)] sm:ml-1.5"
              style={{ transform: "rotate(-1.5deg)" }}
              aria-hidden="true"
            >
              <span className="h-[0.2em] w-[0.2em] rounded-full bg-black" />
            </span>
          </h1>

          <p
            className="logistics-hero-fade mb-5 text-[13px] font-bold uppercase tracking-[0.18em] tp-gradient-text sm:text-sm sm:tracking-[0.22em]"
            style={{ animationDelay: "140ms" }}
          >
            Delivering business, without slowing it down.
          </p>

          <div
            className="logistics-hero-fade mb-8 max-w-md space-y-2.5 text-[15px] leading-relaxed text-[#4a4a45] sm:text-base sm:leading-[1.7]"
            style={{ animationDelay: "200ms" }}
          >
            <p>
              Every business needs deliveries they can rely on. Whether
              you&apos;re moving stock between sites, sending orders to
              customers, or managing day-to-day operations, Traveling Partner
              gives you the tools to keep it all moving.
            </p>
            <p>
              Our enterprise logistics solutions are made for the business that
              relies on dependable transport, flexible fleet support and
              reliable deliveries every day.
            </p>
          </div>

          <div
            className="logistics-hero-fade mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "280ms" }}
          >
            <StoreButton store="google" serviceHero />
            <StoreButton store="apple" serviceHero />
          </div>

          <div
            className="logistics-hero-fade inline-flex items-center gap-2 rounded-full border border-dashed border-[#d4d0c6] bg-white px-3.5 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
            style={{ animationDelay: "360ms" }}
          >
            <Image
              src="/images/logistic/icon-freight-truck.png"
              alt=""
              width={20}
              height={14}
              className="h-3.5 w-auto shrink-0 object-contain"
            />
            <span className="text-[13px] text-[#4a4a45]">
              <span className="font-normal text-[#6f6e68]">
                Flexible fleet support ·
              </span>{" "}
              <strong className="font-bold text-[#0b0b0b]">
                Reliable deliveries
              </strong>
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          className="logistics-hero-image relative flex w-full justify-center lg:min-w-0 lg:flex-1 lg:justify-start"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative w-full max-w-[560px] lg:max-w-none">
            <div
              className="pointer-events-none absolute bottom-[8%] left-[12%] right-[8%] h-[14%] rounded-[100%] bg-black/16 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative aspect-[734/490] w-full">
              <Image
                src="/images/logistic/hero-truck.png"
                alt="Traveling Partner logistics truck — Move anything. Direct freight."
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 620px"
                className="object-contain object-center drop-shadow-[0_28px_40px_rgba(0,0,0,0.18)]"
              />

            </div>

            {/* Floating: Benefits */}
            <div className="logistics-float absolute left-1 top-[4%] z-10 rounded-2xl bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:left-[2%] sm:top-[6%] sm:px-5 sm:py-3.5">
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Benefits
              </p>
              <p className="w-fit text-2xl font-extrabold leading-none tp-gradient-text sm:text-3xl">
                6+
              </p>
            </div>

            {/* Floating: Service Uptime */}
            <div
              className="logistics-float absolute bottom-[2%] right-1 z-10 rounded-2xl bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:bottom-[3%] sm:right-[2%] sm:px-5 sm:py-3.5"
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
        @keyframes logistics-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes logistics-fade-in {
          from {
            opacity: 0;
            transform: translateX(28px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes logistics-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .logistics-hero-fade {
          opacity: 0;
          animation: logistics-fade-up 0.55s ease-out forwards;
        }

        .logistics-hero-image {
          opacity: 0;
          animation: logistics-fade-in 0.7s ease-out forwards;
        }

        .logistics-float {
          animation: logistics-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .logistics-hero-fade,
          .logistics-hero-image,
          .logistics-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
