// Display settings for each transaction category.
// `icon` is the name of a Lucide icon, mapped to a component in CategoryIcon.jsx.
export const categories = {
  Income: { color: '#34d399', icon: 'BadgeDollarSign' },
  Housing: { color: '#10b981', icon: 'House' },
  Groceries: { color: '#6ee7b7', icon: 'ShoppingBasket' },
  Dining: { color: '#fbbf24', icon: 'UtensilsCrossed' },
  Transport: { color: '#38bdf8', icon: 'TramFront' },
  Utilities: { color: '#a78bfa', icon: 'Zap' },
  Loans: { color: '#2dd4bf', icon: 'Car' },
  Insurance: { color: '#94a3b8', icon: 'ShieldCheck' },
  Subscriptions: { color: '#f472b6', icon: 'Repeat' },
  Shopping: { color: '#fb923c', icon: 'ShoppingBag' },
  Entertainment: { color: '#f87171', icon: 'Ticket' },
  Health: { color: '#a3e635', icon: 'HeartPulse' },
  Travel: { color: '#60a5fa', icon: 'Plane' },
  Fees: { color: '#cbd5e1', icon: 'Receipt' },
  Transfers: { color: '#64748b', icon: 'ArrowLeftRight' },
};

export function getCategory(name) {
  return categories[name] ?? { color: '#94a3b8', icon: 'CircleDollarSign' };
}
