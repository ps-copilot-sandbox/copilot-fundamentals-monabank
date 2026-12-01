import { describe, expect, it } from 'vitest';
import { formatCurrency, formatDate, formatPercent } from './format.js';

describe('formatCurrency', () => {
  it('formats US dollars', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });

  it('uses a minus sign for negative amounts and an optional plus sign', () => {
    expect(formatCurrency(-12)).toBe('−$12.00');
    expect(formatCurrency(12, { signed: true })).toBe('+$12.00');
  });
});

describe('formatDate', () => {
  it('shows the same calendar day in every time zone', () => {
    expect(formatDate('2026-11-01', 'medium')).toBe('Nov 1, 2026');
  });
});

describe('formatPercent', () => {
  it('formats ratios as percentages', () => {
    expect(formatPercent(0.041)).toBe('4.1%');
    expect(formatPercent(0.25, { signed: true })).toBe('+25.0%');
  });
});
