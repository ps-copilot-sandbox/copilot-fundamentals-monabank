// All people, accounts, and numbers in Mona Bank are fictional sample data.

// The "current date" for the demo. Using a fixed date keeps every figure deterministic.
export const STATEMENT_DATE = '2026-11-28';

export const customer = {
  firstName: 'Mona',
  lastName: 'Octocat',
  memberSince: '2019',
  tier: 'Mona Bank Premier',
};

export const accounts = [
  {
    id: 'checking',
    name: 'Everyday Checking',
    type: 'Checking',
    balance: 19482.64,
    accountNumberLast4: '4821',
    routingNumber: '000000000',
    openedOn: '2019-04-12',
    apy: 0.0005,
  },
  {
    id: 'savings',
    name: 'High-Yield Savings',
    type: 'Savings',
    balance: 38915.2,
    accountNumberLast4: '7390',
    routingNumber: '000000000',
    openedOn: '2020-01-08',
    apy: 0.041,
  },
];

export const debitCard = {
  holderName: 'MONA OCTOCAT',
  // A non-functional, obviously fictional card number used only for display.
  number: '4000 0012 3456 4821',
  expires: '09/29',
  network: 'Debit',
  linkedAccountId: 'checking',
  status: 'Active',
  dailyLimit: 2500,
};

export const savingsGoal = {
  name: 'Octo-cation fund',
  target: 45000,
};
