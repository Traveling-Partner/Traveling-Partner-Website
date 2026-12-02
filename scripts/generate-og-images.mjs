/**
 * Builds the 1200x630 link-preview (Open Graph) images in public/og/.
 *
 * Run once after changing a page's artwork or headline:
 *   node scripts/generate-og-images.mjs
 *
 * Output is committed, so the site build does not depend on this script.
 * Every image is an opaque JPEG under 300 KB (WhatsApp skips larger ones and
 * shows transparent PNGs on black).
 */
import fs from "fs";
import path from "path";
import sharp from "sharp";

const ROOT = process.cwd();
const IMG = (p) => path.join(ROOT, "public", "images", p);
const OUT = path.join(ROOT, "public", "og");
const W = 1200;
const H = 630;
const MAX_BYTES = 300 * 1024;

/** Page key → artwork and the two text lines on the card. */
const PAGES = {
  default: { art: "hero-man-figma-new.png", title: "One app,", accent: "every way to move.", sub: "Rides, delivery, logistics and trips across Pakistan" },
  home: { art: "hero-man-figma-new.png", title: "One app,", accent: "every way to move.", sub: "Rides, delivery, logistics and trips across Pakistan" },
  "taxi-ride": { art: "taxi-stand/taxi-hero-car-v3.png", title: "Taxi rides,", accent: "upfront fares.", sub: "Verified drivers and live tracking" },
  "pool-ride": { art: "pool-ride/pool-hero-car.png", title: "Share the ride,", accent: "split the fare.", sub: "Pool rides going your way" },
  delivery: { art: "delivery/delivery-hero-courier.png", title: "Send anything,", accent: "tracked live.", sub: "Parcels and documents delivered across the city" },
  logistic: { art: "logistic/hero-truck.png", title: "Move cargo,", accent: "on your schedule.", sub: "Trucks and freight for business and bulk loads" },
  tourism: { art: "trip/hero-suv.png", title: "Plan the trip,", accent: "enjoy the road.", sub: "Tours and intercity trips with trusted drivers" },
  about: { art: "about/hero-team.png", title: "About", accent: "Traveling Partner.", sub: "The team building Pakistan's everyday travel app" },
  blog: { art: "our-services/center-brand.png", title: "The Traveling", accent: "Partner Blog.", sub: "Travel guides, ride tips and company news" },
  help: { art: "our-services/center-brand.png", title: "Help", accent: "Center.", sub: "Answers on rides, payments, delivery and safety" },
  contact: { art: "our-services/center-brand.png", title: "Get in", accent: "touch.", sub: "Talk to the Traveling Partner team" },
  legal: { art: "our-services/center-brand.png", title: "Traveling", accent: "Partner.", sub: "Policies and terms" },
};

const escapeXml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function backgroundSvg({ title, accent, sub }) {
  // Brand cream → yellow wash with the site's #FCE001/#FDB813 gradient as accents.
  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFDF5"/>
      <stop offset="0.55" stop-color="#FFF6D6"/>
      <stop offset="1" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="brand" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FCE001"/>
      <stop offset="1" stop-color="#FDB813"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="#FDB813" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#FDB813" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="900" cy="360" r="330" fill="url(#glow)"/>
  <circle cx="900" cy="370" r="230" fill="url(#brand)" opacity="0.9"/>
  <g font-family="Segoe UI, Arial, sans-serif" font-weight="800">
    <text x="72" y="300" font-size="64" fill="#FDB813" letter-spacing="-1.5">${escapeXml(title)}</text>
    <text x="72" y="374" font-size="64" fill="#0B0B0B" letter-spacing="-1.5">${escapeXml(accent)}</text>
  </g>
  <text x="74" y="430" font-family="Segoe UI, Arial, sans-serif" font-size="26" font-weight="500" fill="#3D3D38">${escapeXml(sub)}</text>
  <rect x="72" y="500" width="300" height="56" rx="28" fill="#0B0B0B"/>
  <text x="222" y="536" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#FCE001">traveling-partner.com</text>
</svg>`);
}

async function art(file, maxW, maxH) {
  return sharp(IMG(file))
    .resize({ width: maxW, height: maxH, fit: "inside", withoutEnlargement: false })
    .png()
    .toBuffer({ resolveWithObject: true });
}

async function build(key, page) {
  const logo = await sharp(IMG("traveling-partner-logo.png"))
    .resize({ width: 300 })
    .png()
    .toBuffer();
  const { data: artBuf, info } = await art(page.art, 560, 520);
  const left = Math.round(900 - info.width / 2);
  const top = Math.round(Math.min(H - info.height - 10, 370 - info.height / 2 + 30));

  let quality = 86;
  let out;
  do {
    out = await sharp(backgroundSvg(page))
      .composite([
        { input: logo, left: 44, top: 28 },
        { input: artBuf, left, top },
      ])
      .flatten({ background: "#FFFDF5" })
      .jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:4:4" })
      .toBuffer();
    quality -= 6;
  } while (out.length > MAX_BYTES && quality > 50);

  fs.writeFileSync(path.join(OUT, `${key}.jpg`), out);
  console.log(`og/${key}.jpg  ${Math.round(out.length / 1024)} KB`);
}

fs.mkdirSync(OUT, { recursive: true });
for (const [key, page] of Object.entries(PAGES)) {
  await build(key, page);
}
