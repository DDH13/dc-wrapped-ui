// Small, data-honest charts in the Council Red style: square cells, flat bars, stepped lines.

/** A grid of squares: `groups` = [{count, color, label}], drawn in order. */
export function CellGrid({ groups, columns = 12, gap = 4, label, animate = true }) {
  const cells = groups.flatMap((g, gi) => Array.from({ length: g.count }, (_, i) => ({ color: g.color, key: `${gi}-${i}` })));
  return (
    <div
      role="img"
      aria-label={label}
      style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, gap }}
    >
      {cells.map((c, i) => (
        <span
          key={c.key}
          className={animate ? 'pop' : undefined}
          style={{ aspectRatio: '1', background: c.color, animationDelay: animate ? `${0.2 + i * 0.03}s` : undefined }}
        />
      ))}
    </div>
  );
}

/** Horizontal bar out of `max`, with an optional tick for the field average. */
export function MeterBar({ value, max, mark, color = 'var(--red)', height = 14, delay = 0, label }) {
  const pct = (v) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`;
  return (
    <div role="img" aria-label={label} style={{ position: 'relative', height, background: 'var(--line)' }}>
      <div className="grow" style={{ width: pct(value ?? 0), height: '100%', background: color, animationDelay: `${delay}s` }} />
      {mark != null && (
        <div
          aria-hidden="true"
          style={{ position: 'absolute', left: pct(mark), top: -5, bottom: -5, width: 2, background: 'var(--white)', marginLeft: -1 }}
        />
      )}
    </div>
  );
}

/** A row of 20 segments showing a percentile (0-100), the segment you sit in is red. */
export function PercentileStrip({ value, label }) {
  const filled = Math.round((value / 100) * 20);
  return (
    <div role="img" aria-label={label} style={{ display: 'grid', gridTemplateColumns: 'repeat(20, minmax(0, 1fr))', gap: 2, height: 12 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <span key={i} style={{ background: i < filled - 1 ? 'var(--edge)' : i === filled - 1 ? 'var(--red)' : 'var(--grid)' }} />
      ))}
    </div>
  );
}

/**
 * Stepped line chart over a few points: [{label, value}] left to right.
 * Square markers; the last point red. Labels under each point.
 */
export function StepChart({ points, min, max, height = 200, label, format = (v) => v.toFixed(1) }) {
  const W = 320;
  const H = height;
  const padT = 22;
  const padB = 34;
  const lo = min ?? Math.floor(Math.min(...points.map((p) => p.value)) - 1);
  const hi = max ?? Math.ceil(Math.max(...points.map((p) => p.value)) + 1);
  const n = points.length;
  const x = (i) => (n === 1 ? W / 2 : 14 + (i * (W - 28)) / (n - 1));
  const y = (v) => padT + (1 - (v - lo) / (hi - lo || 1)) * (H - padT - padB);
  let d = '';
  points.forEach((p, i) => {
    if (i === 0) d += `M${x(i)} ${y(p.value)}`;
    else {
      const mid = (x(i - 1) + x(i)) / 2;
      d += ` H${mid} V${y(p.value)} H${x(i)}`;
    }
  });
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={label} shapeRendering="crispEdges" style={{ display: 'block', overflow: 'visible' }}>
      {[0, 0.5, 1].map((t) => (
        <line key={t} x1="0" x2={W} y1={padT + t * (H - padT - padB)} y2={padT + t * (H - padT - padB)} stroke="var(--line)" />
      ))}
      <path d={d} fill="none" stroke="var(--red)" strokeWidth="4" />
      {points.map((p, i) => {
        const last = i === n - 1;
        return (
          <g key={i}>
            <rect x={x(i) - 6} y={y(p.value) - 6} width="12" height="12" fill={last ? 'var(--red)' : 'var(--white)'} stroke="var(--black)" strokeWidth="2" />
            <text x={x(i)} y={y(p.value) - 12} textAnchor="middle" fill="var(--white)" style={{ font: '700 13px var(--font-display)' }}>
              {format(p.value)}
            </text>
            <text x={x(i)} y={H - 12} textAnchor="middle" fill="var(--dim)" style={{ font: '500 11px var(--font-body)' }}>
              {p.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
