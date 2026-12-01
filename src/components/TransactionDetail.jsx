import { Info } from 'lucide-react';
import Drawer from './Drawer.jsx';
import CategoryIcon from './CategoryIcon.jsx';
import Badge from './Badge.jsx';
import { accounts } from '../data/accounts.js';
import { formatCurrency, formatDate } from '../utils/format.js';

export default function TransactionDetail({ transaction, onClose }) {
  const account = accounts.find((item) => item.id === transaction.accountId);
  const isDeposit = transaction.amount > 0;

  return (
    <Drawer title="Transaction details" onClose={onClose}>
      <div className="txn-hero">
        <CategoryIcon category={transaction.category} />
        <p className="txn-hero__merchant">{transaction.merchant}</p>
        <p className={`txn-hero__amount numeric ${isDeposit ? 'amount--positive' : ''}`}>
          {formatCurrency(transaction.amount, { signed: true })}
        </p>
        <Badge tone={transaction.status === 'Pending' ? 'Pending' : 'Resolved'} dot>
          {transaction.status}
        </Badge>
      </div>

      <dl className="detail-list">
        <div>
          <dt>Date</dt>
          <dd>{formatDate(transaction.date, 'long')}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{transaction.category}</dd>
        </div>
        <div>
          <dt>Account</dt>
          <dd>
            {account.name} •• {account.accountNumberLast4}
          </dd>
        </div>
        <div>
          <dt>Payment method</dt>
          <dd>{transaction.method}</dd>
        </div>
        {transaction.memo && (
          <div>
            <dt>Note</dt>
            <dd>{transaction.memo}</dd>
          </div>
        )}
        <div>
          <dt>Reference</dt>
          <dd className="numeric">{transaction.id}</dd>
        </div>
      </dl>

      <p className="notice">
        <Info size={16} aria-hidden="true" />
        This is simulated activity for a demo. Questions about a charge can be tracked on the Support page.
      </p>
    </Drawer>
  );
}
