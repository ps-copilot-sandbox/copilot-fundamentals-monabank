import { useId, useState } from 'react';
import { formatCurrency, formatDate } from '../utils/format.js';

const WIDTH = 640;
const HEIGHT = 240;
const PAD = { top: 20, right: 16, bottom: 32, left: 16 };

// Turns points into a smooth curve (a Catmull-Rom spline drawn with cubic Béziers).
function smoothPath(points) {
  return points.reduce((path, point, i) => {
    if (i === 0) return `M ${point.x} ${point.y}`;
    const p0 = points[i - 2] ?? points[i - 1];
    const p1 = points[i - 1];
    const p2 = point;
    const p3 = points[i + 1] ?? point;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    return `${path} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }, '');
}

/** A smooth balance-trend chart. `data` is a list of { month: 'YYYY-MM', balance }. */
export default function AreaChart({ data, label }) {
  const gradientId = useId();
  const [activeIndex, setActiveIndex] = useState(data.length - 1);

  const values = data.map((d) => d.balance);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const innerWidth = WIDTH - PAD.left - PAD.right;
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;

  const points = data.map((d, i) => ({
    x: PAD.left + (innerWidth * i) / Math.max(data.length - 1, 1),
    // Leave 15% headroom below the lowest value so the line never touches the axis.
    y: PAD.top + innerHeight - ((d.balance - min) / range) * innerHeight * 0.85 - innerHeight * 0.075,
  }));
  const line = smoothPath(points);
  const area = `${line} L ${points.at(-1).x} ${HEIGHT - PAD.bottom} L ${points[0].x} ${HEIGHT - PAD.bottom} Z`;
  const active = points[activeIndex];
  const activeData = data[activeIndex];

  return (
    <figure className="area-chart">
      <figcaption className="visually-hidden">
        {label}: {data.map((d) => `${formatDate(d.month, 'monthYear')} ${formatCurrency(d.balance)}`).join(', ')}
      </figcaption>
      <div className="area-chart__readout" aria-hidden="true">
        <span className="numeric">{formatCurrency(activeData.balance)}</span>
        <small>{formatDate(activeData.month, 'monthYear')}</small>
      </div>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="presentation" onMouseLeave={() => setActiveIndex(data.length - 1)}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((t) => (
          <line key={t} className="chart-grid" x1={PAD.left} x2={WIDTH - PAD.right} y1={PAD.top + innerHeight * t} y2={PAD.top + innerHeight * t} />
        ))}

        <path className="area-chart__fill" d={area} fill={`url(#${gradientId})`} />
        <path className="area-chart__line" d={line} pathLength="1" />

        <line className="area-chart__cursor" x1={active.x} x2={active.x} y1={PAD.top} y2={HEIGHT - PAD.bottom} />
        <circle className="area-chart__halo" cx={active.x} cy={active.y} r="12" />
        <circle className="area-chart__dot" cx={active.x} cy={active.y} r="5" />

        {data.map((d, i) => (
          <text key={d.month} className="chart-axis" x={points[i].x} y={HEIGHT - 8} textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'}>
            {formatDate(d.month, 'month')}
          </text>
        ))}

        {/* Invisible columns that pick the nearest month on hover. */}
        {points.map((p, i) => (
          <rect
            key={i}
            x={p.x - innerWidth / (data.length - 1) / 2}
            y={0}
            width={innerWidth / (data.length - 1)}
            height={HEIGHT}
            fill="transparent"
            onMouseEnter={() => setActiveIndex(i)}
          />
        ))}
      </svg>
    </figure>
  );
}
