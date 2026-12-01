import { describe, expect, it } from 'vitest';
import {
  getBalanceHistory,
  getRecentMonthKeys,
  getSpendingByCategory,
  percentChange,
  summarizeMonth,
} from './finance.js';

const transactions = [
  { date: '2026-11-15', category: 'Income', amount: 3000, accountId: 'checking' },
  { date: '2026-11-10', category: 'Groceries', amount: -120.5, accountId: 'checking' },
  { date: '2026-11-08', category: 'Dining', amount: -40, accountId: 'checking' },
  { date: '2026-11-05', category: 'Transfers', amount: -500, accountId: 'checking' },
  { date: '2026-10-20', category: 'Groceries', amount: -80, accountId: 'checking' },
];

describe('getRecentMonthKeys', () => {
  it('returns months in order and crosses year boundaries', () => {
    expect(getRecentMonthKeys('2026-02-10', 3)).toEqual(['2025-12', '2026-01', '2026-02']);
  });
});

describe('summarizeMonth', () => {
  it('totals income and spending and ignores transfers', () => {
    expect(summarizeMonth(transactions, '2026-11')).toEqual({
      month: '2026-11',
      income: 3000,
      spending: 160.5,
      net: 2839.5,
    });
  });
});

describe('getSpendingByCategory', () => {
  it('groups spending by category, largest first', () => {
    const result = getSpendingByCategory(transactions, '2026-11');
    expect(result.map((item) => item.category)).toEqual(['Groceries', 'Dining']);
    expect(result[0].amount).toBe(120.5);
    expect(result[0].share + result[1].share).toBeCloseTo(1);
  });
});

describe('getBalanceHistory', () => {
  it('works backwards from the current balance', () => {
    const history = getBalanceHistory(transactions, 'checking', 10000, ['2026-10', '2026-11']);
    // October's closing balance is today's balance minus November's net activity (+2339.50).
    expect(history).toEqual([
      { month: '2026-10', balance: 7660.5 },
      { month: '2026-11', balance: 10000 },
    ]);
  });
});

describe('percentChange', () => {
  it('returns the relative change', () => {
    expect(percentChange(110, 100)).toBeCloseTo(0.1);
    expect(percentChange(90, 100)).toBeCloseTo(-0.1);
  });

  it('returns 0 when there is no previous value', () => {
    expect(percentChange(50, 0)).toBe(0);
  });
});
