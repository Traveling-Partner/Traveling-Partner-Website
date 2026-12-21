"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export default function DeliveryHero() {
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
            className="delivery-hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-tp-gradient" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] tp-gradient-text sm:text-[11px]">
              Deliver Anything
            </span>
          </div>

          <h1
            className="delivery-hero-fade mb-4 text-[42px] font-extrabold leading-[1.05] tracking-tight text-[#0b0b0b] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
            style={{ animationDelay: "80ms" }}
          >
            <span className="block">Deliver</span>
            <span
              className="relative mt-1 inline-block origin-center rounded-[10.8px] border-b-[5px] border-r-[5px] border-black bg-tp-gradient px-3 py-1 shadow-[0_8px_24px_rgba(253,184,19,0.35)] sm:mt-1.5 sm:px-4 sm:py-1.5"
              style={{ transform: "rotate(-1.5deg)" }}
            >
              <em className="font-medium italic text-black">Anything.</em>
            </span>
          </h1>

          <p
            className="delivery-hero-fade mb-5 text-[13px] font-bold uppercase tracking-[0.18em] tp-gradient-text sm:text-sm sm:tracking-[0.22em]"
            style={{ animationDelay: "140ms" }}
          >
            Need to send something across town?
          </p>

          <div
            className="delivery-hero-fade mb-6 max-w-md space-y-1.5 text-[14px] leading-[1.45] text-[#4a4a45] sm:text-[15px] sm:leading-[1.55]"
            style={{ animationDelay: "200ms" }}
          >
            <p>
              It could be paperwork. A customer order. A birthday gift. Or
              something you forgot at home.
            </p>
            <p>
              Open the app, book a rider, and we&apos;ll handle the rest. You
              can follow your parcel from pickup to delivery, so you&apos;re
              never left wondering where it is.
            </p>
            <p>
              No complicated process. No hidden charges. Just delivery that
              works.
            </p>
          </div>

          <div
            className="delivery-hero-fade mb-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            style={{ animationDelay: "280ms" }}
          >
            <StoreButton store="google" serviceHero />
            <StoreButton store="apple" serviceHero />
          </div>

          <div
            className="delivery-hero-fade inline-flex items-center gap-2 rounded-full border border-dashed border-[#d4d0c6] bg-white px-3.5 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
            style={{ animationDelay: "360ms" }}
          >
            <Image
              src="/images/delivery/icon-package.png"
              alt=""
              width={18}
              height={18}
              className="h-4 w-4 shrink-0 object-contain"
            />
            <span className="text-[13px] text-[#4a4a45]">
              <span className="font-normal text-[#6f6e68]">
                Pickup to delivery ·
              </span>{" "}
              <strong className="font-bold text-[#0b0b0b]">
                No hidden charges
              </strong>
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          className="delivery-hero-image relative flex w-full justify-center lg:min-w-0 lg:flex-1 lg:justify-start"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative w-full max-w-[560px] lg:max-w-none">
            <div
              className="pointer-events-none absolute bottom-[6%] left-[14%] right-[10%] h-[16%] rounded-[100%] bg-black/18 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative aspect-[4/3] w-full sm:aspect-[612/480]">
              <Image
                src="/images/delivery/delivery-hero-courier.png"
                alt="Traveling Partner delivery courier"
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 620px"
                className="object-contain object-center drop-shadow-[0_28px_40px_rgba(0,0,0,0.18)]"
              />

            </div>

            {/* Floating: Trusted Couriers */}
            <div className="delivery-float absolute left-1 top-[6%] z-10 rounded-2xl bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:left-[2%] sm:top-[8%] sm:px-5 sm:py-3.5">
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                Trusted Couriers
              </p>
              <p className="text-lg font-extrabold leading-tight text-[#0b0b0b] sm:text-xl">
                2,400+
              </p>
            </div>

            {/* Floating: On-Time Delivery */}
            <div
              className="delivery-float absolute bottom-[10%] right-1 z-10 rounded-2xl bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:bottom-[12%] sm:right-[2%] sm:px-5 sm:py-3.5"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="w-fit text-[10px] font-semibold uppercase tracking-[0.12em] tp-gradient-text sm:text-[11px]">
                On-Time Delivery
              </p>
              <p className="flex items-center gap-1.5 text-2xl font-extrabold leading-none text-[#0b0b0b] sm:text-3xl">
                98%
                <span className="mt-1 h-2 w-2 rounded-full bg-tp-gradient shadow-[0_0_10px_rgba(252,224,1,0.8)]" />
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes delivery-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes delivery-fade-in {
          from {
            opacity: 0;
            transform: translateX(28px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes delivery-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .delivery-hero-fade {
          opacity: 0;
          animation: delivery-fade-up 0.55s ease-out forwards;
        }

        .delivery-hero-image {
          opacity: 0;
          animation: delivery-fade-in 0.7s ease-out forwards;
        }

        .delivery-float {
          animation: delivery-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .delivery-hero-fade,
          .delivery-hero-image,
          .delivery-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
