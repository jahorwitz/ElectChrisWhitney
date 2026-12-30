/**
 * The Starrucca Viaduct in Lanesboro, drawn to fit any width. It is the site's main motif:
 * the hero scene, the pillars section and the postage stamp all use it.
 */
type Props = {
  /** Where the arches begin and how many there are, in the SVG's own units. */
  x: number;
  arches: number;
  /** Distance from one pier to the next. */
  span: number;
  /** Top of the deck, and the bottom of the piers. */
  top: number;
  bottom: number;
};

export function Viaduct({ x, arches, span, top, bottom }: Props) {
  const pier = span * 0.24;
  const opening = span - pier;
  const radius = opening / 2;
  const springLine = top + span * 0.2 + radius;
  const width = arches * span + pier;

  const holes = Array.from({ length: arches }, (_, i) => {
    const left = x + pier + i * span;
    return `M${left} ${bottom}V${springLine}a${radius} ${radius} 0 0 1 ${opening} 0V${bottom}Z`;
  }).join('');
  const stone = `M${x} ${top}h${width}V${bottom}H${x}Z${holes}`;

  return (
    <g>
      {/* The same shape nudged sideways shows the thickness of the stone inside each arch. */}
      <path
        className="viaduct__depth"
        d={stone}
        fillRule="evenodd"
        transform={`translate(${pier * 0.42})`}
      />
      <path className="viaduct__stone" d={stone} fillRule="evenodd" />
      <rect
        className="viaduct__cap"
        x={x - 4}
        y={top - span * 0.05}
        width={width + 8}
        height={span * 0.09}
      />
      <rect
        className="viaduct__rail"
        x={x - 4}
        y={top - span * 0.1}
        width={width + 8}
        height={span * 0.05}
      />
    </g>
  );
}
