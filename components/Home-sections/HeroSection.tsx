"use client";

import CircleButtonArrow from "@/components/common/CircleButtonArrow";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import ServiceStoreButtons from "@/components/common/ServiceStoreButtons";
import {
  HERO_FRAME_HEIGHT,
  HERO_FRAME_WIDTH,
  heroBottomFadeStyle,
} from "@/lib/heroBackground";
import { HeroBodyCopy } from "@/lib/homeContentEmphasis";
import { HeroBackgroundRoot } from "@/components/Home-sections/HeroBackground";
import HeroMobileSection from "@/components/Home-sections/HeroMobileSection";

const FW = HERO_FRAME_WIDTH;
const FH = HERO_FRAME_HEIGHT;

const pct = (px: number, base: number) => `${(px / base) * 100}%`;

function ExploreServicesButton({
  className = "",
}: {
  className?: string;
}): React.ReactElement {
  return (
    <Link
      href="#services"
      className={`group relative box-border flex h-full w-full items-center justify-between gap-[8cqh] overflow-hidden rounded-[100px] border-[1.78cqh] border-[#0b0b0b] bg-[#0b0b0b] pl-[11cqw] pr-[4.9cqw] transition-all duration-300 hover:border-transparent hover:bg-tp-gradient focus-visible:border-transparent focus-visible:bg-tp-gradient ${className}`}
    >
      <span className="min-w-0 whitespace-nowrap font-poppins text-[20cqh] font-semibold leading-none text-white transition-colors duration-300 group-hover:text-[#0b0b0b] group-focus-visible:text-[#0b0b0b]">
        Explore Services
      </span>
      <span className="flex h-[67.9cqh] w-[67.9cqh] shrink-0 items-center justify-center rounded-full bg-tp-gradient text-[26.8cqh] font-bold leading-none text-[#0b0b0b] transition-all duration-300 group-hover:bg-none group-hover:bg-[#0b0b0b] group-hover:translate-x-0.5 group-focus-visible:bg-none group-focus-visible:bg-[#0b0b0b]">
        <CircleButtonArrow className="group-hover:tp-gradient-icon group-focus-visible:tp-gradient-icon" />
      </span>
    </Link>
  );
}

function ExploreServicesButtonCompact({
  className = "",
}: {
  className?: string;
}): React.ReactElement {
  return (
    <Link
      href="#services"
      className={`group inline-flex h-[54px] w-[320px] max-w-full items-center justify-between gap-2 overflow-hidden rounded-[100px] border border-[#0b0b0b] bg-[#0b0b0b] py-2 pl-5 pr-2.5 shadow-[0_8px_24px_rgba(11,11,11,0.18)] transition-all duration-300 hover:border-transparent hover:bg-tp-gradient focus-visible:border-transparent focus-visible:bg-tp-gradient sm:h-[56px] sm:gap-2.5 sm:pl-[22px] sm:pr-[9px] ${className}`}
    >
      <span className="min-w-0 whitespace-nowrap font-poppins text-[13px] font-semibold leading-none text-white transition-colors duration-300 group-hover:text-[#0b0b0b] group-focus-visible:text-[#0b0b0b] sm:text-[13.5px]">
        Explore Services
      </span>
      <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-tp-gradient text-[15px] font-bold leading-none text-[#0b0b0b] transition-all duration-300 group-hover:bg-none group-hover:bg-[#0b0b0b] group-hover:translate-x-0.5 group-focus-visible:bg-none group-focus-visible:bg-[#0b0b0b] sm:h-[38px] sm:w-[38px] sm:text-[15px]">
        <CircleButtonArrow className="group-hover:tp-gradient-icon group-focus-visible:tp-gradient-icon" />
      </span>
    </Link>
  );
}

function HeroHeadline({
  className = "",
  size = "mobile",
  align = "left",
}: {
  className?: string;
  size?: "mobile" | "tablet";
  align?: "left" | "center";
}): React.ReactElement {
  const mobileSize = "clamp(1.75rem, 8.2vw, 2.125rem)";
  const tabletSize = "clamp(1.85rem, 4.2vw, 2.75rem)";
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <p
      className={`font-poppins font-semibold leading-[0.98] tracking-[-0.03em] ${alignClass} ${className}`}
      style={{ fontSize: size === "tablet" ? tabletSize : mobileSize }}
      aria-hidden="true"
    >
      <span className={`block w-fit tp-gradient-text ${align === "center" ? "mx-auto" : ""}`}>One App,</span>
      <span className="block text-[#0b0b0b]">Every way</span>
      <span className="block text-[#0b0b0b]">to move.</span>
    </p>
  );
}

function HeroSubtext({
  className = "",
  align = "left",
}: {
  className?: string;
  align?: "left" | "center";
}): React.ReactElement {
  const alignClass = align === "center" ? "text-center" : "text-left";

  return (
    <div
      className={`font-poppins text-[13px] leading-[1.55] text-[#3d3d38] sm:text-[14px] sm:leading-[1.57] ${alignClass} ${className}`}
    >
      <p>
        <HeroBodyCopy />
      </p>
    </div>
  );
}

function HeroManWithCard({
  className = "",
  maxWidth = "360px",
  variant = "default",
}: {
  className?: string;
  maxWidth?: string;
  variant?: "default" | "mobile";
}): React.ReactElement {
  const isMobile = variant === "mobile";

  return (
    <div
      className={`relative mx-auto w-full overflow-hidden ${
        isMobile ? "aspect-[585/652]" : "aspect-[585/812]"
      } ${className}`}
      style={{ maxWidth }}
    >
      <Image
        src="/images/hero-man-figma-new.webp"
        alt="Traveling Partner app user"
        fill
        className={
          isMobile
            ? "object-cover"
            : "object-cover object-[42%_18%]"
        }
        style={
          isMobile
            ? {
                objectPosition: "66% 0%",
                transform: "scale(1.34) translateX(23%)",
                transformOrigin: "68% 9%",
              }
            : undefined
        }
        sizes={
          isMobile
            ? "(max-width: 768px) 92vw, 400px"
            : "(max-width: 1024px) 45vw, 400px"
        }
      />
      <div
        className={
          isMobile
            ? "absolute bottom-[5%] left-[1.5%] z-[3] w-[65%] max-w-[258px]"
            : "absolute bottom-[6%] left-0 w-[58%] max-w-[320px] max-w-full"
        }
      >
        <Image
          src="/images/hero-active-drivers-card.webp"
          alt="2,847 active drivers, up 12.4 percent"
          width={518}
          height={366}
          className="h-auto w-full drop-shadow-[0_12px_40px_rgba(11,11,11,0.1)]"
        />
      </div>
      {isMobile ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-[118px]" aria-hidden>
          <div
            className="absolute inset-0 backdrop-blur-[11.95px]"
            style={{
              ...heroBottomFadeStyle,
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 22%, black 68%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.28) 22%, black 68%)",
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

function HeroBottomFade({ className = "" }: { className?: string }): React.ReactElement {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20 md:h-24 ${className}`}
      aria-hidden
    >
      <div
        className="absolute inset-0 backdrop-blur-[11.95px]"
        style={{
          ...heroBottomFadeStyle,
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 30%, black 70%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 30%, black 70%)",
        }}
      />
    </div>
  );
}

export default function HeroSection(): React.ReactElement {
  return (
    <>
    <h1 className="sr-only">One App, Every way to move.</h1>
    <HeroBackgroundRoot className="w-full">
      <div className="relative mx-auto w-full max-w-[1920px] overflow-hidden">
        {/* Desktop — Figma canvas (1024px+) */}
        <div
          className="relative mx-auto hidden w-full overflow-hidden lg:block"
          style={{ height: 0, paddingBottom: pct(FH, FW) }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <div
              className="absolute overflow-hidden"
              style={{
                left: pct(346.18, FW),
                top: pct(323.09, FH),
                width: pct(584.73, FW),
                height: pct(811.64, FH),
              }}
            >
              <Image
                src="/images/hero-man-figma-new.webp"
                alt="Traveling Partner app user"
                width={967}
                height={1209}
                priority
                fetchPriority="high"
                className="pointer-events-none absolute max-w-none object-cover"
                style={{
                  left: pct(-152.73, 584.73),
                  top: pct(-84.36, 811.64),
                  width: pct(966.98, 584.73),
                  height: pct(1208.73, 811.64),
                }}
                sizes="(max-width: 1920px) 35vw, 585px"
              />
            </div>

            <p
              className="absolute -translate-y-1/2 font-poppins font-semibold"
              aria-hidden="true"
              style={{
                left: pct(558.55, FW),
                top: pct(256.73, FH),
                width: pct(1226, FW),
                fontSize: "clamp(52px, 6.97vw, 133.82px)",
                lineHeight: "0.98",
                letterSpacing: "-4.68px",
              }}
            >
              <span className="block w-fit whitespace-nowrap tp-gradient-text">One App,</span>
            </p>

            <p
              className="absolute -translate-y-1/2 font-poppins font-semibold text-[#0b0b0b]"
              aria-hidden="true"
              style={{
                left: pct(919, FW),
                top: pct(551, FH),
                width: pct(865.45, FW),
                fontSize: "clamp(52px, 6.97vw, 133.82px)",
                lineHeight: "0.98",
                letterSpacing: "-4.68px",
              }}
            >
              <span className="block whitespace-nowrap">Every way</span>
              <span className="block whitespace-nowrap">to move.</span>
            </p>

            <div
              className="absolute -translate-y-1/2 font-poppins text-[#3d3d38]"
              style={{
                left: pct(930.91, FW),
                top: pct(826, FH),
                width: pct(560, FW),
                fontSize: "clamp(14px, 1.14vw, 21.82px)",
                lineHeight: "1.55",
              }}
            >
              <p>
                <HeroBodyCopy />
              </p>
            </div>

            <div
              className="absolute z-[2]"
              style={{
                left: pct(193.45, FW),
                bottom: pct(65.27, FH),
                width: pct(378.18, FW),
              }}
            >
              <Image
                src="/images/hero-active-drivers-card.webp"
                alt="2,847 active drivers, up 12.4 percent"
                width={518}
                height={366}
                className="h-auto w-full drop-shadow-[0_23px_70px_rgba(11,11,11,0.1),0_6px_17px_rgba(11,11,11,0.06)]"
              />
            </div>

            <div
              className="pointer-events-none absolute inset-x-0 z-[1]"
              style={{ top: pct(980, FH), height: pct(155, FH) }}
              aria-hidden
            >
              <div
                className="absolute inset-0 backdrop-blur-[11.95px]"
                style={{
                  ...heroBottomFadeStyle,
                  WebkitMaskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 18%, black 40%)",
                  maskImage:
                    "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 18%, black 40%)",
                }}
              />
            </div>

            <div
              className="absolute z-[12] [container-type:size]"
              style={{
                left: pct(930.91, FW),
                top: pct(916, FH),
                width: pct(460, FW),
                height: pct(81.45, FH),
              }}
            >
              <ExploreServicesButton />
              <ServiceStoreButtons homeHero className="absolute left-0 top-full mt-[14cqh] w-max" />
            </div>
          </div>
        </div>

        {/* Tablet — 768px to 1023px */}
        <div className="relative hidden min-h-0 overflow-hidden px-6 pb-8 pt-[100px] md:block lg:hidden">
          <div className="mx-auto flex max-w-[430px] flex-col items-center">
            <div className="flex w-full max-w-[350px] flex-col items-center text-center">
              <HeroHeadline size="tablet" align="center" />
              <HeroSubtext className="mt-4 max-w-[318px]" align="center" />
              <div className="mt-5 w-full">
                <ExploreServicesButtonCompact className="min-w-full" />
                <ServiceStoreButtons homeHero className="mt-2.5 h-[56px]" />
              </div>
            </div>
            <div className="-mx-6 mt-7 w-[calc(100%+48px)]">
              <HeroManWithCard maxWidth="100%" variant="mobile" />
            </div>
          </div>
        </div>

        {/* Phone — Figma mobile 390px frame */}
        <HeroMobileSection />
      </div>
    </HeroBackgroundRoot>
    </>
  );
}
