export const ADSENSE_CLIENT = "ca-pub-9237873671718047";
export const ADSENSE_PUBLISHER = "pub-9237873671718047";

export type AdVariant = "rect" | "banner" | "sidebar" | "infeed";

/** Google's sample publisher — used only for test ads, not live revenue. */
const ADSENSE_TEST_CLIENT = "ca-pub-3940256099942544";
const ADSENSE_TEST_SLOTS: Record<AdVariant, string> = {
  banner: "6300978111",
  rect: "6300978111",
  sidebar: "6300978111",
  infeed: "6300978111",
};

export type AdPlacement =
  | "homeA"
  | "homeB"
  | "homeC"
  | "service1"
  | "service2"
  | "blogInfeed"
  | "blogArticle"
  | "blogSidebar"
  | "blogFeatured"
  | "heroLeft"
  | "heroRight"
  | "heroBanner"
  | "help"
  | "tourism";

const PLACEMENT_VARIANT: Record<AdPlacement, AdVariant> = {
  homeA: "banner",
  homeB: "banner",
  homeC: "banner",
  service1: "banner",
  service2: "banner",
  blogInfeed: "infeed",
  blogArticle: "rect",
  blogSidebar: "sidebar",
  blogFeatured: "infeed",
  heroLeft: "sidebar",
  heroRight: "rect",
  heroBanner: "banner",
  help: "rect",
  tourism: "rect",
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
    dataLayer?: Record<string, unknown>[];
  }
}

const AD_FREE_PREFIXES = [
  "/privacy-policy",
  "/privacy",
  "/terms-conditions",
  "/contact",
  "/ride-location",
  "/trip",
];

function envFlag(value: string | undefined): boolean {
  if (value == null || value.trim() === "") return true;
  return !["0", "false", "off", "no"].includes(value.trim().toLowerCase());
}

export function areAdsEnabled(): boolean {
  return envFlag(process.env.NEXT_PUBLIC_ADS_ENABLED);
}

export function isAdSenseTest(): boolean {
  const value = process.env.NEXT_PUBLIC_ADSENSE_TEST;
  if (value == null || value.trim() === "") return false;
  return ["1", "true", "on", "yes"].includes(value.trim().toLowerCase());
}

function slotIdFor(placement: AdPlacement): string {
  switch (placement) {
    case "homeA":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_A ?? "").trim();
    case "homeB":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_B ?? "").trim();
    case "homeC":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_C ?? "").trim();
    case "service1":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_SERVICE_1 ?? "").trim();
    case "service2":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_SERVICE_2 ?? "").trim();
    case "blogInfeed":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_INFEED ?? "").trim();
    case "blogArticle":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_ARTICLE ?? "").trim();
    case "blogSidebar":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR ?? "").trim();
    case "blogFeatured":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_FEATURED ?? "").trim();
    case "heroLeft":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_LEFT ?? "").trim();
    case "heroRight":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_RIGHT ?? "").trim();
    case "heroBanner":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_BANNER ?? "").trim();
    case "help":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_HELP ?? "").trim();
    case "tourism":
      return (process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOURISM ?? "").trim();
    default:
      return "";
  }
}

export function getAdSenseClient(): string {
  return isAdSenseTest() ? ADSENSE_TEST_CLIENT : ADSENSE_CLIENT;
}

export function getAdPlacement(placement: AdPlacement): {
  variant: AdVariant;
  client: string;
  slotId: string;
  test: boolean;
} {
  const variant = PLACEMENT_VARIANT[placement];
  const liveSlot = slotIdFor(placement);
  const test = isAdSenseTest();
  return {
    variant,
    client: test ? ADSENSE_TEST_CLIENT : ADSENSE_CLIENT,
    slotId: test ? ADSENSE_TEST_SLOTS[variant] : liveSlot,
    test,
  };
}

export function isAdsAllowedPath(pathname: string | null | undefined): boolean {
  if (!areAdsEnabled()) return false;
  if (!pathname) return true;
  const path = pathname.endsWith("/") && pathname.length > 1 ? pathname.slice(0, -1) : pathname;
  return !AD_FREE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export type TourismSponsor = {
  name: string;
  text: string;
  url: string;
  logo: string;
};

export function getActiveTourismSponsor(now = Date.now()): TourismSponsor | null {
  const name = (process.env.NEXT_PUBLIC_TOURISM_SPONSOR_NAME ?? "").trim();
  const url = (process.env.NEXT_PUBLIC_TOURISM_SPONSOR_URL ?? "").trim();
  if (!name || !url) return null;

  const start = Date.parse(process.env.NEXT_PUBLIC_TOURISM_SPONSOR_START ?? "");
  const end = Date.parse(process.env.NEXT_PUBLIC_TOURISM_SPONSOR_END ?? "");
  if (Number.isFinite(start) && now < start) return null;
  if (Number.isFinite(end) && now > end) return null;

  return {
    name,
    text: (process.env.NEXT_PUBLIC_TOURISM_SPONSOR_TEXT ?? "").trim(),
    url,
    logo: (process.env.NEXT_PUBLIC_TOURISM_SPONSOR_LOGO ?? "").trim(),
  };
}

export function trackAdEvent(
  event: string,
  payload: Record<string, string | number | undefined> = {}
): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
}
