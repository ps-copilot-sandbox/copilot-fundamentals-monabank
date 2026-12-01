import { useState } from 'react';
import { getCategory } from '../data/categories.js';
import { formatCurrency, formatPercent } from '../utils/format.js';

const SIZE = 220;
const STROKE = 22;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 4;

/** Donut chart of spending by category. `data` comes from getSpendingByCategory(). */
export default function SpendingDonut({ data, maxLegendItems = 5 }) {
  const [activeCategory, setActiveCategory] = useState(null);
  const total = data.reduce((sum, d) => sum + d.amount, 0);
  const active = data.find((d) => d.category === activeCategory);

  let offset = 0;
  const segments = data.map((d) => {
    const length = d.share * CIRCUMFERENCE;
    const segment = { ...d, length: Math.max(length - GAP, 0.5), offset };
    offset += length;
    return segment;
  });

  return (
    <div className="donut">
      <div className="donut__chart">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} role="img" aria-label={`Spending by category, total ${formatCurrency(total)}`}>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={STROKE} />
          <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
            {segments.map((s, i) => (
              <circle
                key={s.category}
                className={`donut__segment ${activeCategory && activeCategory !== s.category ? 'is-dimmed' : ''}`}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                stroke={getCategory(s.category).color}
                strokeWidth={STROKE}
                strokeLinecap="round"
                strokeDasharray={`${s.length} ${CIRCUMFERENCE}`}
                strokeDashoffset={-s.offset}
                style={{ '--delay': `${200 + i * 60}ms` }}
                onMouseEnter={() => setActiveCategory(s.category)}
                onMouseLeave={() => setActiveCategory(null)}
              />
            ))}
          </g>
        </svg>
        <div className="donut__center" aria-hidden="true">
          <small>{active ? active.category : 'Total spent'}</small>
          <strong className="numeric">{formatCurrency(active ? active.amount : total)}</strong>
          {active && <span>{formatPercent(active.share)}</span>}
        </div>
      </div>

      <ul className="donut__legend">
        {data.slice(0, maxLegendItems).map((d) => (
          <li
            key={d.category}
            className={activeCategory === d.category ? 'is-active' : ''}
            onMouseEnter={() => setActiveCategory(d.category)}
            onMouseLeave={() => setActiveCategory(null)}
          >
            <span className="donut__swatch" style={{ background: getCategory(d.category).color }} />
            <span className="donut__name">{d.category}</span>
            <span className="donut__share numeric">{formatPercent(d.share, { digits: 0 })}</span>
            <span className="donut__amount numeric">{formatCurrency(d.amount)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
