import { Landmark, PiggyBank } from 'lucide-react';
import { formatCurrency, formatPercent } from '../utils/format.js';

/** A compact account summary with a tiny sparkline of month-end balances. */
export default function AccountTile({ account, history }) {
  const Icon = account.type === 'Savings' ? PiggyBank : Landmark;
  const values = history.map((h) => h.balance);
  const min = Math.min(...values);
  const range = Math.max(...values) - min || 1;
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${28 - ((v - min) / range) * 24}`).join(' ');
  const change = values.at(-1) - values[0];

  return (
    <a className="account-tile" href="#/accounts">
      <span className="account-tile__icon" aria-hidden="true">
        <Icon size={18} />
      </span>
      <span className="account-tile__info">
        <span className="account-tile__name">{account.name}</span>
        <span className="account-tile__meta">
          •• {account.accountNumberLast4} · {formatPercent(account.apy, { digits: 2 })} APY
        </span>
      </span>
      <svg className="account-tile__spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
        <polyline points={points} />
      </svg>
      <span className="account-tile__balance">
        <span className="numeric">{formatCurrency(account.balance)}</span>
        <small className="numeric">{formatCurrency(change, { signed: true })} in 6 mo</small>
      </span>
    </a>
  );
}
