"use client";

import ServiceStoreButtons from "@/components/common/ServiceStoreButtons";

import Image from "next/image";

function MapPinIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z" />
    </svg>
  );
}


export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#FEFBF6]">
      {/* Soft brand glows */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 55% 45% at 8% 92%, rgba(253,184,19,0.22), transparent 70%),
            radial-gradient(ellipse 45% 40% at 92% 12%, rgba(252,224,1,0.18), transparent 65%),
            radial-gradient(ellipse 40% 35% at 88% 88%, rgba(253,184,19,0.12), transparent 70%)
          `,
        }}
      />

      {/* Subtle editorial grid lines */}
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
            className="taxi-hero-fade mb-5 inline-flex items-center gap-2 rounded-full bg-[#0b0b0b] px-3.5 py-1.5"
            style={{ animationDelay: "0ms" }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-b from-[#FCE001] to-[#FDB813]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#fce001] sm:text-[11px]">
              Available in all cities
            </span>
          </div>

          <h1
            className="taxi-hero-fade mb-4 text-[42px] font-extrabold leading-[1.05] tracking-tight text-[#0b0b0b] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px]"
            style={{ animationDelay: "80ms" }}
          >
            Taxi{" "}
            <span
              className="relative inline-block origin-center rounded-[10.8px] border-b-[5px] border-r-[5px] border-black bg-gradient-to-b from-[#FCE001] to-[#FDB813] px-3 py-1 font-medium text-black shadow-[0_8px_24px_rgba(253,184,19,0.35)] sm:px-4 sm:py-1.5"
              style={{ transform: "rotate(-1.5deg)" }}
            >
              Ride.
            </span>
          </h1>

          <p
            className="taxi-hero-fade mb-5 text-[13px] font-bold uppercase tracking-[0.18em] text-[#fdb813] sm:text-sm sm:tracking-[0.22em]"
            style={{ animationDelay: "140ms" }}
          >
            Connect and commute—your way.
          </p>

          <p
            className="taxi-hero-fade mb-8 max-w-md text-[14px] leading-[1.5] text-[#4a4a45] sm:text-[15px] sm:leading-[1.55]"
            style={{ animationDelay: "200ms" }}
          >
            Need to get somewhere? Open the app, enter your destination, and
            we&apos;ll connect you with a verified driver nearby. You&apos;ll
            know the fare before your trip begins, and booking only takes a few
            taps. With our zero commission model for drivers, everyone gets a
            better experience when they ride with a Traveling Partner.
          </p>

          <div className="taxi-hero-fade mb-6" style={{ animationDelay: "280ms" }}>
            <ServiceStoreButtons />
          </div>

          <div
            className="taxi-hero-fade inline-flex items-center gap-2 rounded-full border border-dashed border-[#d4d0c6] bg-white px-3.5 py-2 shadow-[0_4px_14px_rgba(0,0,0,0.04)]"
            style={{ animationDelay: "360ms" }}
          >
            <MapPinIcon className="h-4 w-4 text-[#e53935]" />
            <span className="text-[13px] text-[#4a4a45]">
              <span className="font-normal text-[#6f6e68]">Available in</span>{" "}
              <strong className="font-bold text-[#0b0b0b]">All Cities</strong>
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          className="taxi-hero-image relative flex w-full justify-center lg:min-w-0 lg:flex-1 lg:justify-start"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative w-full max-w-[560px] lg:max-w-none">
            {/* Contact shadow */}
            <div
              className="pointer-events-none absolute bottom-[6%] left-[12%] right-[8%] h-[18%] rounded-[100%] bg-black/20 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative aspect-[602/415] w-full">
              <Image
                src="/images/taxi-stand/taxi-hero-car-v3.png"
                alt="Traveling Partner taxi"
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 50vw, 620px"
                className="object-contain object-center drop-shadow-[0_28px_40px_rgba(0,0,0,0.18)]"
              />

              {/* Glow dot below front bumper */}
              <div className="pointer-events-none absolute left-[40%] top-[70%] z-[5] h-14 w-12 -translate-x-1/2 sm:left-[42%] sm:top-[69%] sm:h-16 sm:w-12 md:h-20 md:w-12 lg:left-[43%] lg:top-[69%]">
                <Image
                  src="/images/taxi-stand/glow-dot.png"
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Floating: Available in All Cities */}
            <div className="taxi-float absolute left-1 top-[8%] z-10 rounded-2xl bg-white px-3 py-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.10)] sm:left-[2%] sm:top-[10%] sm:px-5 sm:py-3.5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fdb813] sm:text-[11px]">
                Available in
              </p>
              <p className="text-lg font-extrabold leading-tight text-[#0b0b0b] sm:text-xl">
                <em className="bg-gradient-to-b from-[#FCE001] to-[#FDB813] bg-clip-text font-medium italic text-transparent">All</em> Cities
              </p>
            </div>

            {/* Floating: Commission 0% */}
            <div
              className="taxi-float absolute bottom-[14%] right-1 z-10 rounded-2xl bg-gradient-to-b from-[#FCE001] to-[#FDB813] px-3 py-2.5 shadow-[0_12px_32px_rgba(253,184,19,0.45)] sm:bottom-[16%] sm:right-[4%] sm:px-5 sm:py-3.5"
              style={{ animationDelay: "1.2s" }}
            >
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/95 sm:text-[11px]">
                Commission
              </p>
              <p className="text-2xl font-extrabold leading-none text-white sm:text-3xl">
                0%
              </p>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes taxi-fade-up {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes taxi-fade-in {
          from {
            opacity: 0;
            transform: translateX(28px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes taxi-float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        .taxi-hero-fade {
          opacity: 0;
          animation: taxi-fade-up 0.55s ease-out forwards;
        }

        .taxi-hero-image {
          opacity: 0;
          animation: taxi-fade-in 0.7s ease-out forwards;
        }

        .taxi-float {
          animation: taxi-float 4.5s ease-in-out infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .taxi-hero-fade,
          .taxi-hero-image,
          .taxi-float {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
