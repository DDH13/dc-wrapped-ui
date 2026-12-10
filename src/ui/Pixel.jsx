// Pixel art drawn from rectangles: the Council's red circle and black slash, redrawn on a
// grid so it stays crisp at any size.

function circleRows(r) {
  const rows = [];
  for (let y = 0; y < 2 * r; y++) {
    const yy = y + 0.5 - r;
    const w = Math.sqrt(r * r - yy * yy);
    const x0 = Math.round(r - w);
    const x1 = Math.round(r + w);
    rows.push(<rect key={y} x={x0} y={y} width={x1 - x0} height={1} />);
  }
  return rows;
}

const SLASH = [
  [13, 0, 4], [12, 4, 4], [11, 8, 4], [10, 12, 4],
  [9, 16, 4], [8, 20, 5], [7, 25, 5], [6, 30, 2],
];

export function PixelLogo({ size = 32, slash = 'var(--black)', circle = 'var(--red)', title, style, className }) {
  return (
    <svg
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
      style={{ flex: 'none', ...style }}
    >
      <g fill={circle}>{circleRows(16)}</g>
      <g fill={slash}>
        {SLASH.map(([x, y, h]) => <rect key={y} x={x} y={y} width={2} height={h} />)}
      </g>
    </svg>
  );
}

export function PixelCircle({ r = 16, size = 64, fill = 'var(--red)', style, className }) {
  return (
    <svg
      viewBox={`0 0 ${2 * r} ${2 * r}`}
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      className={className}
      style={{ flex: 'none', ...style }}
    >
      <g fill={fill}>{circleRows(r)}</g>
    </svg>
  );
}
