/*
 * The one drawn figure: an open book in lines. Twelve firm lines on the left page, the fold, and the same twelve on the right
 * page, dotted and kept open. The same shape as the placeholder mark (brand-assets/scripts/draw-pages.py).
 */
const REACH = [0.88, 1, 0.8, 0.95, 0.86, 0.46, 0.97, 0.83, 1, 0.76, 0.92, 0.38];
const GAP = 15;
const WIDTH = 118;
const STEP = 17;

export default function FacingPages() {
  return (
    <svg viewBox="-138 -20 276 227" className="facing-pages" aria-hidden="true" focusable="false">
      {REACH.map((reach, i) => (
        <path key={`left-${i}`} d={`M${(-GAP - WIDTH * reach).toFixed(1)} ${i * STEP}H${-GAP}`} />
      ))}
      {REACH.map((reach, i) => (
        <path key={`right-${i}`} className="dotted" d={`M${GAP} ${i * STEP}H${(GAP + WIDTH * reach).toFixed(1)}`} />
      ))}
      <path className="fold" d={`M0 ${-STEP * 0.9}V${STEP * 11.9}`} />
    </svg>
  );
}
