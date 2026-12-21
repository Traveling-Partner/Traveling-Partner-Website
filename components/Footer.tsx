"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import NewsletterSection from "./Footer-sections/NewsletterSection";
import "./Footer-sections/Footer.css";
import { SOCIAL_LINKS } from "@/lib/socialLinks";
import { StoreButton } from "@/components/common/ServiceStoreButtons";

const FOOTER_LINKS = {
  company: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  services: [
    { label: "Taxi Ride", href: "/taxi-ride" },
    { label: "Pool Ride", href: "/pool-ride" },
    { label: "Delivery", href: "/delivery" },
    { label: "Logistics", href: "/logistic" },
    { label: "Tourism", href: "/tourism" },
  ],
  support: [
    { label: "Help Center", href: "/help" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-conditions" },
  ],
} as const;

const FOOTER_IMAGES = {
  duns: "/images/footer/duns-badge.png",
} as const;

function getHrefPath(href: string): string {
  const path = href.split("#")[0] || "/";
  return path === "" ? "/" : path;
}

function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  if (!id) return;
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function FooterNavLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
}): React.ReactElement {
  const pathname = usePathname();
  const targetPath = getHrefPath(href);
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const current = pathname || "/";
    const isSamePage =
      current === targetPath ||
      (targetPath === "/" && current === "/");

    if (!isSamePage) return;

    if (hash) {
      event.preventDefault();
      scrollToHash(hash);
      return;
    }

    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}

export default function Footer(): React.ReactElement | null {
  const pathname = usePathname();
  // The public live-trip tracking experience is a focused, distraction-free
  // screen - skip the full marketing footer entirely on these routes.
  const isLiveTripRoute =
    pathname === "/trip/track" || pathname.startsWith("/ride-location");
  if (isLiveTripRoute) return null;

  return (
    <footer className="tp-footer">
      <div className="tp-footer__inner">
        <NewsletterSection />
        <nav aria-label="Footer" className="tp-footer__directory">
          <div className="tp-footer__brand">
            <FooterNavLink href="/" className="tp-footer__logo">
              <Image
                src="/images/traveling-partner-logo.png"
                alt="Traveling Partner"
                width={440}
                height={260}
              />
            </FooterNavLink>
            <p>
              Revolutionizing urban mobility across Pakistan. Fast, safe, and reliable rides
              at your fingertips with zero commission.
            </p>
          </div>
          <div className="tp-footer__link-groups" id="footer-links">
            {Object.entries(FOOTER_LINKS).map(([group, links]) => (
              <div key={group} className={`tp-footer__links tp-footer__links--${group}`}>
                <h3>{group}</h3>
                <ul>
                  {links.map(({ label, href }) => (
                    <li key={href}><FooterNavLink href={href}>{label}</FooterNavLink></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <section className="tp-footer__apps" aria-labelledby="footer-app-title">
            <h3 id="footer-app-title">Get the app</h3>
            <StoreButton store="google" />
            <StoreButton store="apple" />
          </section>
        </nav>
      </div>
      <div className="tp-footer__skyline" aria-hidden="true">
        <Image src="/images/footer/pakistan-skyline.webp" alt="" width={2172} height={724} />
      </div>
      <div className="tp-footer__inner">
        <div className="tp-footer__base">
          <p>© {new Date().getFullYear()} Traveling Partner. All rights reserved.</p>
          <Image
            src={FOOTER_IMAGES.duns}
            alt="Dun & Bradstreet D-U-N-S Registered"
            width={192}
            height={149}
          />
          <div className="tp-footer__socials">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${social.label}`}
              >
                <social.icon color={social.color} aria-hidden="true" />
              </a>
            ))}
          </div>
          <button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
            })}
          >
            <ArrowUp aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
