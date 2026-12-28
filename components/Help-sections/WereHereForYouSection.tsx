"use client";

import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HELP_ICONS } from "@/lib/helpAssets";

const ASSETS = "/images/help/were-here-for-you";

const CONTACT_CARDS = [
  {
    icon: HELP_ICONS.email,
    label: "EMAIL SUPPORT",
    value: "info@traveling-partner.com",
    href: "mailto:info@traveling-partner.com",
  },
  {
    icon: HELP_ICONS.phone,
    label: "PHONE SUPPORT",
    value: "+92 325 2111261",
    href: "tel:+923252111261",
  },
  {
    icon: HELP_ICONS.chat,
    label: "CONTACT FORM",
    value: "Send us a message",
    href: "/contact",
  },
] as const;

function ChevronRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-[16px] bg-white px-3.5 py-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-0.5 sm:gap-3.5 sm:rounded-[18px] sm:px-4 sm:py-3.5"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-[12px] sm:h-11 sm:w-11">
        <Image
          src={icon}
          alt=""
          width={44}
          height={44}
          className="h-full w-full object-contain"
        />
      </span>
      <span className="min-w-0 flex-1">
        <span className="inline-block rounded-full bg-[#0b0b0b] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] sm:text-[10px]">
          <span className="tp-gradient-text">{label}</span>
        </span>
        <span className="mt-0.5 block break-words text-[13px] font-bold text-[#0b0b0b] sm:text-[14px]">
          {value}
        </span>
      </span>
      <ChevronRightIcon className="h-4 w-4 shrink-0 text-[#d0ccc2] transition-colors group-hover:text-[#0b0b0b]" />
    </Link>
  );
}

function ContactCards({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      {CONTACT_CARDS.map((card) => (
        <ContactCard
          key={card.label}
          icon={card.icon}
          label={card.label}
          value={card.value}
          href={card.href}
        />
      ))}
    </div>
  );
}

function SectionCopy({
  badgeClassName = "",
  headingClassName = "",
  bodyClassName = "",
}: {
  badgeClassName?: string;
  headingClassName?: string;
  bodyClassName?: string;
}) {
  return (
    <>
      <div
        className={`inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3 py-1.5 ring-1 ring-inset ring-[#fce001]/80 sm:gap-2.5 sm:px-3.5 sm:py-1.5 ${badgeClassName}`}
      >
        <span className="relative flex h-[6px] w-[6px] items-center justify-center">
          <span className="absolute h-[11px] w-[11px] rounded-full bg-gradient-to-r from-[#FCE001] to-[#FDB813]/35 blur-[2px]" />
          <span className="relative h-[6px] w-[6px] rounded-full bg-tp-gradient" />
        </span>
        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-white sm:text-[10px]">
          Still Need Help?
        </span>
      </div>

      <h2
        className={`font-extrabold tracking-tight text-white ${headingClassName}`}
      >
        Didn&apos;t find what you were looking for?
      </h2>

      <p className={`text-[#c8c2b6] ${bodyClassName}`}>
        Send us a message and our team will review your request as soon as
        possible.
      </p>
    </>
  );
}

function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <StoreButton store="google" />
      <StoreButton store="apple" />
    </div>
  );
}

/**
 * Help Center bottom CTA — 1:1 Figma “We're Here For You” match.
 * Visual only: does not touch FAQ / search / accordion logic.
 */
export default function WereHereForYouSection() {
  return (
    <section className="bg-[#FEFBF6] px-4 pb-16 pt-4 sm:px-6 sm:pb-20 sm:pt-6 lg:px-8 lg:pb-24 lg:pt-8">
      {/* ——— Mobile ——— */}
      <div className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-[28px] bg-[#060605] sm:rounded-[32px] lg:hidden">
        <div className="relative z-10 px-5 pb-2 pt-9 sm:px-6 sm:pt-10">
          <SectionCopy
            badgeClassName="mb-5"
            headingClassName="mb-3.5 text-[30px] leading-[1.12] sm:text-[32px]"
            bodyClassName="mb-6 max-w-[320px] text-[13px] leading-[1.65]"
          />
          <StoreButtons className="mb-2 flex flex-wrap gap-2.5" />
        </div>

        <div className="relative mx-auto w-[88%] max-w-[340px]">
          <Image
            src={`${ASSETS}/bg-question-mobile-v2.webp`}
            alt=""
            width={720}
            height={320}
            sizes="340px"
            className="pointer-events-none block h-auto w-full select-none"
            priority
          />
        </div>

        <div className="relative z-10 px-5 pb-8 pt-2 sm:px-6">
          <ContactCards className="flex flex-col gap-3" />
        </div>
      </div>

      {/* ——— Desktop ——— native cover aspect 1024×232 — no zoom ——— */}
      <div className="relative mx-auto hidden w-full max-w-7xl overflow-hidden rounded-[28px] bg-[#060605] lg:block min-h-[280px] xl:rounded-[32px] xl:min-h-[300px]">
        <Image
          src={`${ASSETS}/bg-question-desktop-v2.webp`}
          alt=""
          fill
          sizes="1280px"
          className="object-cover object-center"
          priority
        />

        <div className="relative z-10 flex h-full items-center justify-between px-8 py-6 xl:px-12 xl:py-7">
          {/* Left copy */}
          <div className="w-[28%] max-w-[300px] shrink-0">
            <SectionCopy
              badgeClassName="mb-3.5"
              headingClassName="mb-2.5 text-[28px] leading-[1.08] xl:text-[32px]"
              bodyClassName="mb-4 max-w-[280px] text-[12px] leading-[1.55] xl:mb-5 xl:text-[13px]"
            />
            <StoreButtons className="flex flex-wrap gap-2.5" />
          </div>

          {/* Center spacer keeps art visible at natural scale */}
          <div className="w-[36%] shrink-0" aria-hidden="true" />

          {/* Right contact cards */}
          <div className="w-[28%] max-w-[300px] shrink-0">
            <ContactCards className="flex flex-col gap-2.5 xl:gap-3" />
          </div>
        </div>
      </div>
    </section>
  );
}
