import CategoryIcon from './CategoryIcon.jsx';
import Badge from './Badge.jsx';
import { formatCurrency, formatDate } from '../utils/format.js';

export default function TransactionRow({ transaction, onSelect, showDate = true }) {
  const { merchant, category, amount, date, status } = transaction;
  const isDeposit = amount > 0;

  return (
    <button type="button" className="txn-row" onClick={() => onSelect?.(transaction)}>
      <CategoryIcon category={category} />
      <span>
        <span className="txn-row__merchant">{merchant}</span>
        <span className="txn-row__meta">
          {category}
          {status === 'Pending' && <Badge tone="Pending">Pending</Badge>}
        </span>
      </span>
      <span className={`txn-row__amount numeric ${isDeposit ? 'amount--positive' : ''}`}>
        {formatCurrency(amount, { signed: true })}
        {showDate && <small>{formatDate(date, 'short')}</small>}
      </span>
    </button>
  );
}
