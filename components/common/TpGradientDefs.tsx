/**
 * Shared brand gradient for SVG icons (TP-1421). Rendered once in the root layout.
 * Reference it with `fill="url(#tp-gradient)"` / `stroke="url(#tp-gradient)"`, or the
 * `.tp-gradient-icon` utility. userSpaceOnUse + percentages follows each icon's own
 * viewBox, so straight lines (zero-height boxes) still paint.
 */
export default function TpGradientDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <linearGradient id="tp-gradient" gradientUnits="userSpaceOnUse" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FCE001" />
          <stop offset="100%" stopColor="#FDB813" />
        </linearGradient>
      </defs>
    </svg>
  );
}
