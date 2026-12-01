// Pure helpers that turn the transaction list into dashboard figures.

const roundCents = (value) => Math.round(value * 100) / 100;

export function getMonthKey(isoDate) {
  return isoDate.slice(0, 7);
}

// Moving money between your own accounts is neither income nor spending.
export function isTransfer(transaction) {
  return transaction.category === 'Transfers';
}

/** Returns the `count` month keys ("YYYY-MM") ending with the month of `endDate`. */
export function getRecentMonthKeys(endDate, count) {
  const [year, month] = endDate.split('-').map(Number);
  const keys = [];
  for (let offset = count - 1; offset >= 0; offset--) {
    const date = new Date(Date.UTC(year, month - 1 - offset, 1));
    keys.push(date.toISOString().slice(0, 7));
  }
  return keys;
}

export function summarizeMonth(transactions, monthKey) {
  let income = 0;
  let spending = 0;

  for (const transaction of transactions) {
    if (getMonthKey(transaction.date) !== monthKey || isTransfer(transaction)) continue;
    if (transaction.amount > 0) income += transaction.amount;
    else spending += Math.abs(transaction.amount);
  }

  return {
    month: monthKey,
    income: roundCents(income),
    spending: roundCents(spending),
    net: roundCents(income - spending),
  };
}

export function getMonthlyCashFlow(transactions, monthKeys) {
  return monthKeys.map((monthKey) => summarizeMonth(transactions, monthKey));
}

/** Spending for one month grouped by category, largest first. */
export function getSpendingByCategory(transactions, monthKey) {
  const totals = {};

  for (const transaction of transactions) {
    const isSpending = transaction.amount < 0 && !isTransfer(transaction);
    if (!isSpending || getMonthKey(transaction.date) !== monthKey) continue;
    totals[transaction.category] = (totals[transaction.category] ?? 0) + Math.abs(transaction.amount);
  }

  const grandTotal = Object.values(totals).reduce((sum, value) => sum + value, 0);

  return Object.entries(totals)
    .map(([category, amount]) => ({
      category,
      amount: roundCents(amount),
      share: grandTotal ? amount / grandTotal : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

/**
 * Rebuilds month-end balances for an account by working backwards from today's
 * balance and removing the transactions that happened after each month ended.
 */
export function getBalanceHistory(transactions, accountId, currentBalance, monthKeys) {
  return monthKeys.map((monthKey) => {
    const laterActivity = transactions
      .filter((t) => t.accountId === accountId && getMonthKey(t.date) > monthKey)
      .reduce((sum, t) => sum + t.amount, 0);

    return { month: monthKey, balance: roundCents(currentBalance - laterActivity) };
  });
}

/** Relative change from `previous` to `current`, e.g. 0.12 for +12%. */
export function percentChange(current, previous) {
  if (!previous) return 0;
  return (current - previous) / Math.abs(previous);
}
