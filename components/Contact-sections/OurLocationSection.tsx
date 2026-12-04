"use client";

import dynamic from "next/dynamic";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import { OFFICE_ADDRESS, OFFICE_MAPS_LINK } from "@/lib/officeLocation";

const features = [
  OFFICE_ADDRESS,
  "Available nationwide via app",
  "Monday – Sunday · 24/7 support",
] as const;

const OfficeLocationMap = dynamic(() => import("./OfficeLocationMap"), { ssr: false });

function CheckIcon() {
  return (
    <svg
      className="h-3 w-3 text-[#0b0b0b]"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  );
}

function StatusCheckIcon() {
  return (
    <svg
      className="h-3.5 w-3.5 text-white"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 10.5 8 14l7.5-8" />
    </svg>
  );
}

/**
 * Our Location — Figma split + Traveling Partner map pin.
 */
export default function OurLocationSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FEFBF6] py-14 sm:py-16 lg:py-20">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 inline-flex items-center rounded-full bg-gradient-to-b from-[#FCE001] to-[#FDB813] px-3.5 py-1.5 sm:mb-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0b0b0b] sm:text-[11px]">
                Serving Across Pakistan
              </span>
            </div>

            <h2 className="mb-4 max-w-md font-poppins text-[clamp(30px,4.2vw,48px)] font-extrabold leading-[1.12] tracking-tight text-[#0b0b0b] sm:mb-5">
              Serving Across{" "}
              <span className="bg-gradient-to-b from-[#FCE001] to-[#FDB813] bg-clip-text font-medium italic text-transparent">
                Pakistan.
              </span>
            </h2>

            <p className="mb-7 max-w-md text-[14px] leading-relaxed text-[#5c5b55] sm:mb-8 sm:text-[15px] sm:leading-[1.7]">
              Traveling Partner helps riders, drivers, businesses, and delivery
              partners stay connected through one platform designed for everyday
              transportation and logistics.
            </p>

            <ul className="flex flex-col gap-3.5 sm:gap-4">
              {features.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-[#FCE001] to-[#FDB813] sm:h-7 sm:w-7">
                    <CheckIcon />
                  </span>
                  <span className="text-[14px] font-semibold text-[#0b0b0b] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Office map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="relative w-full"
          >
            <div className="relative isolate mx-auto aspect-[5/4] w-full max-w-[560px] overflow-hidden rounded-[28px] bg-[#e8e4da] shadow-[0_12px_40px_rgba(0,0,0,0.08)] sm:rounded-[32px] lg:ml-auto lg:mr-0 lg:max-w-none lg:rounded-[36px]">
              <OfficeLocationMap />

              <a
                href={OFFICE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-2 text-xs font-bold text-[#0b0b0b] shadow-sm hover:bg-[#fff6d0] sm:left-4 sm:top-4"
              >
                Open in Maps <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {/* Open Now — Figma floating card */}
              <div className="pointer-events-none absolute right-3 top-3 z-10 flex items-center gap-2.5 rounded-[12px] bg-white px-2.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:right-4 sm:top-4 sm:gap-3 sm:rounded-[14px] sm:px-3 sm:py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] bg-[#22c55e] sm:h-8 sm:w-8 sm:rounded-[9px]">
                  <StatusCheckIcon />
                </span>
                <span className="pr-0.5 text-left leading-tight">
                  <span className="block text-[13px] font-bold text-[#0b0b0b] sm:text-[14px]">
                    Open Now
                  </span>
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9a968c] sm:text-[10px]">
                    24/7 Support
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
