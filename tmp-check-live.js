const fs = require("fs");
const h = fs.readFileSync(process.env.TEMP + "/live-page.js", "utf8");
const layout = fs.readFileSync(process.env.TEMP + "/live-layout.js", "utf8");
function around(text, needle, n = 3) {
  const out = [];
  let i = 0;
  while ((i = text.indexOf(needle, i)) !== -1 && out.length < n) {
    out.push(text.slice(Math.max(0, i - 80), i + 120).replace(/\s+/g, " "));
    i += needle.length;
  }
  return out;
}
console.log("--- layout script bits ---");
around(layout, "adsbygoogle").forEach((s) => console.log(s));
console.log("--- page slot bits ---");
around(h, "data-ad-slot").forEach((s) => console.log(s));
console.log("--- page client bits ---");
around(h, "ca-pub-9237873671718047", 2).forEach((s) => console.log(s));
