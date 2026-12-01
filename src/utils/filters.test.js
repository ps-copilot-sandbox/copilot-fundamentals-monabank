import { describe, expect, it } from 'vitest';
import { ALL, filterIssues, matchesField, matchesSearch } from './filters.js';

const issues = [
  {
    id: 'SUP-1',
    title: 'Duplicate charge from Café Octavia',
    description: 'Two identical charges posted for one order.',
    category: 'Billing',
    priority: 'High',
    status: 'Open',
  },
  {
    id: 'SUP-2',
    title: 'Replacement card delivery inquiry',
    description: 'The new card has not arrived yet.',
    category: 'Cards',
    priority: 'Medium',
    status: 'In Progress',
  },
  {
    id: 'SUP-3',
    title: 'Question about savings interest rate',
    description: 'Customer asked how the rate is calculated.',
    category: 'Accounts',
    priority: 'Low',
    status: 'Resolved',
  },
];

const noFilters = { query: '', category: ALL, priority: ALL, status: ALL };

describe('matchesSearch', () => {
  it('matches every issue when the query is empty', () => {
    expect(issues.every((issue) => matchesSearch(issue, ''))).toBe(true);
  });

  it('matches text in the title, description, or ID', () => {
    expect(matchesSearch(issues[0], 'Duplicate')).toBe(true);
    expect(matchesSearch(issues[1], 'arrived')).toBe(true);
    expect(matchesSearch(issues[2], 'SUP-3')).toBe(true);
  });

  it('does not match unrelated text', () => {
    expect(matchesSearch(issues[0], 'mortgage')).toBe(false);
  });
});

describe('matchesField', () => {
  it('treats "All" as matching any value', () => {
    expect(matchesField(issues[0], 'category', ALL)).toBe(true);
  });

  it('requires an exact value otherwise', () => {
    expect(matchesField(issues[0], 'category', 'Billing')).toBe(true);
    expect(matchesField(issues[0], 'category', 'Cards')).toBe(false);
  });
});

describe('filterIssues', () => {
  it('returns every issue when no filters are active', () => {
    expect(filterIssues(issues, noFilters)).toEqual(issues);
  });

  it('filters by category, priority, and status', () => {
    expect(filterIssues(issues, { ...noFilters, category: 'Cards' }).map((i) => i.id)).toEqual(['SUP-2']);
    expect(filterIssues(issues, { ...noFilters, priority: 'Low' }).map((i) => i.id)).toEqual(['SUP-3']);
    expect(filterIssues(issues, { ...noFilters, status: 'Open' }).map((i) => i.id)).toEqual(['SUP-1']);
  });

  it('combines search with the dropdown filters', () => {
    expect(filterIssues(issues, { ...noFilters, query: 'card', status: 'In Progress' }).map((i) => i.id)).toEqual(['SUP-2']);
    expect(filterIssues(issues, { ...noFilters, query: 'card', status: 'Resolved' })).toEqual([]);
  });

  it('does not change the original list', () => {
    const copy = structuredClone(issues);
    filterIssues(issues, { ...noFilters, priority: 'High' });
    expect(issues).toEqual(copy);
  });
});
