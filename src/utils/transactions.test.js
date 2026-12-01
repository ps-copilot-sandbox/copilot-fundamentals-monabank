import { describe, expect, it } from 'vitest';
import { filterTransactions, groupTransactionsByDate, sumAmounts } from './transactions.js';
import { getIssueSummary, getUniqueValues } from './issues.js';
import issueSeed from '../data/issue-seed.json';

const transactions = [
  { id: 'T3', date: '2026-11-03', merchant: 'Fresh Fork Market', memo: '', category: 'Groceries', amount: -50, accountId: 'checking' },
  { id: 'T2', date: '2026-11-03', merchant: 'Hubbub Studio', memo: 'Payroll', category: 'Income', amount: 2000, accountId: 'checking' },
  { id: 'T1', date: '2026-11-01', merchant: 'Interest earned', memo: '', category: 'Income', amount: 10, accountId: 'savings' },
];

describe('filterTransactions', () => {
  it('searches merchants and memos', () => {
    expect(filterTransactions(transactions, { query: 'payroll' }).map((t) => t.id)).toEqual(['T2']);
  });

  it('filters by money in or out and by account', () => {
    expect(filterTransactions(transactions, { type: 'Money out' }).map((t) => t.id)).toEqual(['T3']);
    expect(filterTransactions(transactions, { accountId: 'savings' }).map((t) => t.id)).toEqual(['T1']);
  });
});

describe('groupTransactionsByDate', () => {
  it('groups consecutive transactions that share a date', () => {
    const groups = groupTransactionsByDate(transactions);
    expect(groups.map((g) => [g.date, g.transactions.length])).toEqual([
      ['2026-11-03', 2],
      ['2026-11-01', 1],
    ]);
  });
});

describe('sumAmounts', () => {
  it('totals money in and money out separately', () => {
    expect(sumAmounts(transactions)).toEqual({ moneyIn: 2010, moneyOut: 50 });
  });
});

describe('issue helpers', () => {
  it('summarizes the seed data', () => {
    const summary = getIssueSummary(issueSeed);
    expect(summary.total).toBe(issueSeed.length);
    expect(summary.open + summary.inProgress + summary.resolved).toBe(summary.total);
  });

  it('lists each category once, sorted', () => {
    const categories = getUniqueValues(issueSeed, 'category');
    expect(categories).toEqual([...new Set(categories)].sort());
  });

  it('gives every seeded issue the required fields', () => {
    for (const issue of issueSeed) {
      expect(Object.keys(issue).sort()).toEqual(
        ['category', 'createdAt', 'description', 'id', 'priority', 'status', 'title'],
      );
    }
  });
});
