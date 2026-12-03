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
  | "blogList1"
  | "blogList2"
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
  blogList1: "infeed",
  blogList2: "infeed",
  blogArticle: "rect",
  blogSidebar: "sidebar",
  blogFeatured: "infeed",
  heroLeft: "sidebar",
  heroRight: "rect",
  heroBanner: "banner",
  help: "rect",
  tourism: "rect",
};

/** Units the social team created. One number is never used twice on the same page. */
const SLOT_DEFAULTS: Record<AdPlacement, string> = {
  heroLeft: "7637768005",
  heroRight: "3121093447",
  heroBanner: "1790544956",
  homeA: "1616440083",
  homeB: "3492628532",
  homeC: "2402908140",
  service1: "4051031735",
  service2: "2626269426",
  blogList1: "9494930108",
  blogList2: "3123807925",
  blogArticle: "8181848430",
  blogSidebar: "9702813667",
  blogFeatured: "2912054938",
  help: "7916969603",
  tourism: "4997281894",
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

function envSlot(value: string | undefined, fallback: string): string {
  const fromEnv = (value ?? "").trim();
  return fromEnv || fallback;
}

function slotIdFor(placement: AdPlacement): string {
  const fallback = SLOT_DEFAULTS[placement];
  switch (placement) {
    case "homeA":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_A, fallback);
    case "homeB":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_B, fallback);
    case "homeC":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HOME_C, fallback);
    case "service1":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SERVICE_1, fallback);
    case "service2":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_SERVICE_2, fallback);
    case "blogList1":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LIST_1, fallback);
    case "blogList2":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_LIST_2, fallback);
    case "blogArticle":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_ARTICLE, fallback);
    case "blogSidebar":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_SIDEBAR, fallback);
    case "blogFeatured":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_FEATURED, fallback);
    case "heroLeft":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_LEFT, fallback);
    case "heroRight":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_RIGHT, fallback);
    case "heroBanner":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HERO_BANNER, fallback);
    case "help":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_HELP, fallback);
    case "tourism":
      return envSlot(process.env.NEXT_PUBLIC_ADSENSE_SLOT_TOURISM, fallback);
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
  layoutKey?: string;
} {
  const variant = PLACEMENT_VARIANT[placement];
  const liveSlot = slotIdFor(placement);
  const test = isAdSenseTest();
  const layoutKey = placement === "blogList1"
    ? process.env.NEXT_PUBLIC_ADSENSE_LAYOUT_KEY_BLOG_LIST_1
    : placement === "blogList2"
      ? process.env.NEXT_PUBLIC_ADSENSE_LAYOUT_KEY_BLOG_LIST_2
      : undefined;
  return {
    variant,
    client: test ? ADSENSE_TEST_CLIENT : ADSENSE_CLIENT,
    slotId: test ? ADSENSE_TEST_SLOTS[variant] : liveSlot,
    test,
    layoutKey: test ? undefined : layoutKey?.trim() || undefined,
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
