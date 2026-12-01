import { useState } from 'react';
import { formatCurrency, formatDate } from '../utils/format.js';

const WIDTH = 720;
const HEIGHT = 260;
const PAD = { top: 16, right: 8, bottom: 30, left: 52 };

/** Grouped bars comparing income and spending. `data` comes from getMonthlyCashFlow(). */
export default function CashFlowChart({ data }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const max = Math.max(...data.flatMap((d) => [d.income, d.spending]));
  const ceiling = Math.ceil(max / 2500) * 2500;
  const innerWidth = WIDTH - PAD.left - PAD.right;
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;
  const slot = innerWidth / data.length;
  const barWidth = Math.min(26, slot / 3.4);
  const y = (value) => PAD.top + innerHeight - (value / ceiling) * innerHeight;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * ceiling);

  return (
    <figure className="cashflow-chart">
      <figcaption className="visually-hidden">
        Monthly income and spending:{' '}
        {data
          .map((d) => `${formatDate(d.month, 'monthYear')}: income ${formatCurrency(d.income)}, spending ${formatCurrency(d.spending)}`)
          .join('; ')}
      </figcaption>
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="presentation" onMouseLeave={() => setActiveIndex(null)}>
        <defs>
          <linearGradient id="bar-income" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6ee7b7" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="bar-spending" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3b4a45" />
            <stop offset="100%" stopColor="#1f2926" />
          </linearGradient>
        </defs>

        {ticks.map((tick) => (
          <g key={tick}>
            <line className="chart-grid" x1={PAD.left} x2={WIDTH - PAD.right} y1={y(tick)} y2={y(tick)} />
            <text className="chart-axis" x={PAD.left - 12} y={y(tick) + 4} textAnchor="end">
              {formatCurrency(tick, { compact: true })}
            </text>
          </g>
        ))}

        {data.map((d, i) => {
          const center = PAD.left + slot * i + slot / 2;
          const isDimmed = activeIndex !== null && activeIndex !== i;
          return (
            <g
              key={d.month}
              className={`cashflow-chart__group ${isDimmed ? 'is-dimmed' : ''}`}
              style={{ '--delay': `${i * 70}ms` }}
              onMouseEnter={() => setActiveIndex(i)}
            >
              <rect x={PAD.left + slot * i} y={PAD.top} width={slot} height={innerHeight} fill="transparent" />
              {activeIndex === i && (
                <rect className="cashflow-chart__highlight" x={center - slot / 2 + 6} y={PAD.top} width={slot - 12} height={innerHeight} rx="14" />
              )}
              <rect className="cashflow-chart__bar" x={center - barWidth - 3} y={y(d.income)} width={barWidth} height={y(0) - y(d.income)} rx="7" fill="url(#bar-income)" />
              <rect className="cashflow-chart__bar" x={center + 3} y={y(d.spending)} width={barWidth} height={y(0) - y(d.spending)} rx="7" fill="url(#bar-spending)" />
              <text className="chart-axis" x={center} y={HEIGHT - 8} textAnchor="middle">
                {formatDate(d.month, 'month')}
              </text>
            </g>
          );
        })}
      </svg>

      {activeIndex !== null && (
        <div
          className="chart-tooltip"
          style={{ left: `${((PAD.left + slot * activeIndex + slot / 2) / WIDTH) * 100}%` }}
          aria-hidden="true"
        >
          <strong>{formatDate(data[activeIndex].month, 'monthYear')}</strong>
          <span><i className="swatch swatch--income" />Income <b className="numeric">{formatCurrency(data[activeIndex].income)}</b></span>
          <span><i className="swatch swatch--spending" />Spending <b className="numeric">{formatCurrency(data[activeIndex].spending)}</b></span>
          <span className="chart-tooltip__net">Net <b className="numeric">{formatCurrency(data[activeIndex].net, { signed: true })}</b></span>
        </div>
      )}
    </figure>
  );
}
