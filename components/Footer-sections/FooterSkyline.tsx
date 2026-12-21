const SCENE_WIDTH = 2172;
const ROAD_Y = 273;
const LOOP_SECONDS = 26;

// Wheel centers and radii are in each vehicle image's original pixels.
const vehicles = [
  { name: "rickshaw", x: 456, width: 216, height: 173, scale: 0.40, axles: [25, 178], hubY: 148, radius: 19 },
  { name: "van", x: 945, width: 440, height: 226, scale: 0.39, axles: [113, 336], hubY: 188, radius: 29 },
  { name: "truck", x: 1320, width: 469, height: 215, scale: 0.47, axles: [71, 236, 328, 376, 424], hubY: 182, radius: 24 },
  { name: "land-cruiser", x: 1872, width: 450, height: 338, scale: 0.37, axles: [90, 350], hubY: 220, radius: 37 },
];

export default function FooterSkyline() {
  return (
    <svg className="tp-footer__skyline" viewBox="0 0 2172 298" aria-hidden="true">
      <image id="footer-skyline" href="/images/footer/pakistan-skyline.webp" y="-213" width="2172" height="724" />
      {/* Extend the adjacent trees and road across the taxi baked into the skyline. */}
      <svg x="942" y="199" width="162" height="88" viewBox="0 199 162 88" overflow="hidden">
        <defs>
          <radialGradient id="footer-road-fade">
            <stop offset="78%" stopColor="white" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="footer-road-mask">
            <ellipse cx="81" cy="248" rx="87" ry="47" fill="url(#footer-road-fade)" />
          </mask>
        </defs>
        <g mask="url(#footer-road-mask)">
          <rect width="162" y="199" height="88" fill="#fdfaf5" />
          <use href="#footer-skyline" transform="translate(1542 0) scale(-1.25 1)" />
        </g>
      </svg>
      <g className="tp-footer__traffic" style={{ animationDuration: `${LOOP_SECONDS}s` }}>
        <g id="footer-fleet">
          {vehicles.map(({ name, x, width, height, scale, axles, hubY, radius }) => {
            const y = ROAD_Y - (hubY + radius) * scale;
            const circumference = 2 * Math.PI * radius * scale;
            const wheelSeconds = LOOP_SECONDS * circumference / SCENE_WIDTH;
            return (
              <g key={name} transform={`translate(${x} ${y}) scale(${scale})`}>
                <image id={`footer-${name}`} href={`/images/footer/${name}.webp`} width={width} height={height} />
                {axles.map(hubX => (
                  <g key={hubX} transform={`translate(${hubX} ${hubY})`}>
                    <clipPath id={`rim-${name}-${hubX}`}>
                      <circle r={radius - 3} />
                    </clipPath>
                    <g clipPath={`url(#rim-${name}-${hubX})`}>
                      <g className="tp-footer__wheel" style={{ animationDuration: `${wheelSeconds}s` }}>
                        <use href={`#footer-${name}`} x={-hubX} y={-hubY} />
                      </g>
                    </g>
                  </g>
                ))}
              </g>
            );
          })}
        </g>
        <use href="#footer-fleet" x={SCENE_WIDTH} />
      </g>
    </svg>
  );
}
