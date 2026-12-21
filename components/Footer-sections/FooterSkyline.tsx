const SCENE_WIDTH = 2172;
const ROAD_Y = 273;
const LOOP_SECONDS = 26;

// Wheel centers and radii are in each vehicle image's original pixels.
const vehicles = [
  { name: "rickshaw", x: 442, width: 216, height: 173, scale: 0.54, axles: [25, 178], hubY: 148, radius: 19 },
  { name: "van", x: 945, width: 440, height: 226, scale: 0.39, axles: [113, 336], hubY: 188, radius: 29 },
  { name: "truck", x: 1320, width: 469, height: 215, scale: 0.47, axles: [71, 236, 328, 376, 424], hubY: 182, radius: 24 },
  { name: "land-cruiser", x: 1872, width: 450, height: 338, scale: 0.37, axles: [90, 350], hubY: 220, radius: 37 },
];

function wheelDuration(radius: number) {
  return `${LOOP_SECONDS * 2 * Math.PI * radius / SCENE_WIDTH}s`;
}

function Motorbike() {
  const scale = 0.31;
  const axles = [84, 289];
  const hubY = 205;
  const radius = 45;

  return (
    <g transform={`translate(32 ${ROAD_Y - (hubY + radius) * scale}) scale(${scale})`}>
      <defs>
        {/* Keep the photographed fork, suspension and chain in front of the spinning spokes. */}
        <mask id="footer-bike-frame" maskUnits="userSpaceOnUse" x="0" y="0" width="392" height="251">
          <rect width="392" height="251" fill="white" />
          {axles.map(x => <circle key={x} cx={x} cy={hubY} r="33" fill="black" />)}
          <path fill="white" d="M78 168H111L105 180 88 210H79L89 186 84 192 79 190Z
            M256 183L276 184 269 167 275 166 287 185H307L303 191H286L289 200 298 202 296 209 256 206Z" />
        </mask>
        <g id="footer-bike-rim">
          <circle r="32" fill="none" stroke="#242424" strokeWidth="5" />
          <circle r="32" fill="none" stroke="#c3c2be" strokeWidth="1.5" />
          {[0, 72, 144, 216, 288].map(angle => (
            <path key={angle} transform={`rotate(${angle})`} d="M-4 0L-2 -31H1L4 0Z" fill="#242424" stroke="#aaa" />
          ))}
          <circle r="12" fill="#262626" stroke="#aaa" strokeWidth="2" />
          <circle r="4" fill="#ccc" />
        </g>
      </defs>
      {axles.map(x => (
        <g key={x} transform={`translate(${x} ${hubY})`}>
          <g className="tp-footer__wheel" style={{ animationDuration: wheelDuration(radius * scale) }}>
            <use href="#footer-bike-rim" />
          </g>
        </g>
      ))}
      <image href="/images/footer/motorbike.webp" width="392" height="251" mask="url(#footer-bike-frame)" />
    </g>
  );
}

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
          <Motorbike />
          {vehicles.map(({ name, x, width, height, scale, axles, hubY, radius }) => {
            const y = ROAD_Y - (hubY + radius) * scale;
            return (
              <g key={name} transform={`translate(${x} ${y}) scale(${scale})`}>
                <image id={`footer-${name}`} href={`/images/footer/${name}.webp`} width={width} height={height} />
                {axles.map(hubX => (
                  <g key={hubX} transform={`translate(${hubX} ${hubY})`}>
                    <clipPath id={`rim-${name}-${hubX}`}>
                      <circle r={radius - 3} />
                    </clipPath>
                    <g clipPath={`url(#rim-${name}-${hubX})`}>
                      <g className="tp-footer__wheel" style={{ animationDuration: wheelDuration(radius * scale) }}>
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
