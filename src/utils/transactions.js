// Filtering helpers for the Transactions page.

export const TRANSACTION_TYPES = ['All', 'Money in', 'Money out'];

export function filterTransactions(
  transactions,
  { query = '', category = 'All', type = 'All', accountId = 'All' } = {},
) {
  const search = query.trim().toLowerCase();

  return transactions.filter((transaction) => {
    const matchesQuery =
      !search ||
      transaction.merchant.toLowerCase().includes(search) ||
      transaction.memo.toLowerCase().includes(search);
    const matchesCategory = category === 'All' || transaction.category === category;
    const matchesAccount = accountId === 'All' || transaction.accountId === accountId;
    const matchesType =
      type === 'All' ||
      (type === 'Money in' && transaction.amount > 0) ||
      (type === 'Money out' && transaction.amount < 0);

    return matchesQuery && matchesCategory && matchesAccount && matchesType;
  });
}

/** Groups transactions into [{ date, transactions }] while keeping their order. */
export function groupTransactionsByDate(transactions) {
  const groups = [];

  for (const transaction of transactions) {
    const lastGroup = groups[groups.length - 1];
    if (lastGroup && lastGroup.date === transaction.date) {
      lastGroup.transactions.push(transaction);
    } else {
      groups.push({ date: transaction.date, transactions: [transaction] });
    }
  }

  return groups;
}

export function sumAmounts(transactions) {
  let moneyIn = 0;
  let moneyOut = 0;
  for (const { amount } of transactions) {
    if (amount > 0) moneyIn += amount;
    else moneyOut += Math.abs(amount);
  }
  return {
    moneyIn: Math.round(moneyIn * 100) / 100,
    moneyOut: Math.round(moneyOut * 100) / 100,
  };
}
