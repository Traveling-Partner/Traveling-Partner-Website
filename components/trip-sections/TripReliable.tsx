"use client";
import { StoreButton } from "@/components/common/ServiceStoreButtons";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

const cards = [
  {
    icon: "/images/trip/reliable/icon-quality.png",
    iconAlt: "Verified travel drivers",
    title: "Verified Travel Drivers",
    description:
      "Travel with drivers who complete the Traveling Partner’s verification process before joining the platform. From pickup to your destination, your journey stays connected through one booking.",
    featured: false,
  },
  {
    icon: "/images/trip/reliable/icon-time.png",
    iconAlt: "Flexible travel plans",
    title: "Flexible Travel Plans",
    description:
      "Planning a family trip, group tour or weekend getaway? Select the date, time and route that fits your travel plans.",
    featured: true,
  },
  {
    icon: "/images/trip/reliable/icon-cash.png",
    iconAlt: "Fare visibility",
    title: "Fare Visibility",
    description:
      "Review the applicable fare before confirming your booking, so you know the expected cost of your journey.",
    featured: false,
  },
] as const;

function DottedRings() {
  return (
    <div
      className="pointer-events-none absolute -right-10 -top-10 h-[220px] w-[220px] sm:-right-12 sm:-top-12 sm:h-[260px] sm:w-[260px]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 260" className="h-full w-full" fill="none">
        <circle
          cx="130"
          cy="130"
          r="78"
          stroke="rgba(0,0,0,0.12)"
          strokeWidth="1.25"
          strokeDasharray="2 5"
        />
        <circle
          cx="130"
          cy="130"
          r="102"
          stroke="rgba(0,0,0,0.10)"
          strokeWidth="1.25"
          strokeDasharray="2 6"
        />
        <circle
          cx="130"
          cy="130"
          r="124"
          stroke="rgba(0,0,0,0.08)"
          strokeWidth="1.25"
          strokeDasharray="2 7"
        />
      </svg>
    </div>
  );
}

export default function TripReliable() {
  return (
    <section className="relative w-full overflow-hidden bg-black py-16 sm:py-20 lg:py-24">
      {/* Figma glow background */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/images/trip/reliable/bg-reliable.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 42% 38% at 50% 42%, rgba(252,224,1,0.14), transparent 70%),
              radial-gradient(ellipse 28% 30% at 50% 72%, rgba(253,184,19,0.18), transparent 65%)
            `,
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 max-w-3xl text-center sm:mb-10 lg:mb-12"
        >
          <div className="mb-5 inline-flex items-center rounded-full bg-[#0b0b0b] px-4 py-1.5 sm:mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] tp-gradient-text sm:text-[11px]">
              Comfortable Travel
            </span>
          </div>

          <h2 className="mb-3 font-poppins text-[clamp(32px,5.2vw,52px)] font-extrabold leading-[1.12] tracking-tight text-white sm:mb-4">
            Sit Back.{" "}
            <span className="bg-tp-gradient bg-clip-text font-medium italic text-transparent">
              Enjoy the Journey.
            </span>
          </h2>

          <p className="font-poppins text-[15px] italic leading-relaxed text-white/75 sm:text-[17px] sm:leading-[1.55] md:text-[18px]">
            Sit back and enjoy the journey. Your driver handles the road while
            you focus on the places, people, and experiences ahead.
          </p>
        </motion.div>

        {/* Store buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mb-12 flex flex-col items-center justify-center gap-3 sm:mb-14 sm:flex-row sm:gap-4 lg:mb-16"
        >
          <StoreButton store="google" />
          <StoreButton store="apple" />
        </motion.div>

        {/* Feature cards */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:gap-5 md:grid-cols-3 lg:gap-6">
          {cards.map((card, index) => {
            const isFeatured = card.featured;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.1 + index * 0.07 }}
                className={`relative flex flex-col items-center overflow-hidden rounded-[28px] px-6 py-8 text-center sm:rounded-[32px] sm:px-7 sm:py-9 lg:px-8 lg:py-10 ${
                  isFeatured
                    ? "bg-tp-gradient shadow-[0_20px_60px_rgba(252,224,1,0.28)]"
                    : "border border-white/[0.06] bg-[#141414] shadow-[0_16px_40px_rgba(0,0,0,0.35)]"
                }`}
              >
                {isFeatured ? <DottedRings /> : null}

                <div className="relative z-[1] mb-5 h-[72px] w-[72px] sm:mb-6 sm:h-[80px] sm:w-[80px]">
                  <Image
                    src={card.icon}
                    alt={card.iconAlt}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>

                <h3
                  className={`relative z-[1] mb-2.5 font-poppins text-[18px] font-bold leading-tight tracking-tight sm:mb-3 sm:text-[19px] lg:text-[20px] ${
                    isFeatured ? "text-[#0b0b0b]" : "text-white"
                  }`}
                >
                  {card.title}
                </h3>

                <p
                  className={`relative z-[1] max-w-[280px] text-[13px] leading-[1.55] sm:text-[14px] sm:leading-[1.6] ${
                    isFeatured ? "text-[#0b0b0b]/75" : "text-white/60"
                  }`}
                >
                  {card.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
