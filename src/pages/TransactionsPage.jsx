import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, ListFilter } from 'lucide-react';
import EmptyState from '../components/EmptyState.jsx';
import SearchField from '../components/SearchField.jsx';
import SegmentedControl from '../components/SegmentedControl.jsx';
import SelectField from '../components/SelectField.jsx';
import TransactionDetail from '../components/TransactionDetail.jsx';
import TransactionRow from '../components/TransactionRow.jsx';
import { accounts } from '../data/accounts.js';
import transactions from '../data/transactions.json';
import { formatCurrency, formatDate } from '../utils/format.js';
import {
  TRANSACTION_TYPES,
  filterTransactions,
  groupTransactionsByDate,
  sumAmounts,
} from '../utils/transactions.js';

const PAGE_SIZE = 40;
const categoryOptions = ['All', ...new Set(transactions.map((t) => t.category))].map((value) => ({
  value,
  label: value === 'All' ? 'All categories' : value,
}));
const accountOptions = [
  { value: 'All', label: 'All accounts' },
  ...accounts.map((account) => ({ value: account.id, label: account.name })),
];
const emptyFilters = { query: '', category: 'All', type: 'All', accountId: 'All' };

export default function TransactionsPage() {
  const [filters, setFilters] = useState(emptyFilters);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
    setVisibleCount(PAGE_SIZE);
  }

  const results = filterTransactions(transactions, filters);
  const totals = sumAmounts(results);
  const groups = groupTransactionsByDate(results.slice(0, visibleCount));
  const hasFilters = JSON.stringify(filters) !== JSON.stringify(emptyFilters);

  return (
    <div className="page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Activity</p>
          <h1>Transactions</h1>
          <p>Every deposit, purchase, and transfer across your Mona Bank accounts.</p>
        </div>
      </header>

      <section className="summary-strip" aria-label="Totals for the current filters">
        <div className="summary-stat animate-in">
          <span className="summary-stat__icon summary-stat__icon--in" aria-hidden="true">
            <ArrowDownLeft size={18} />
          </span>
          <span>
            <span className="summary-stat__label">Money in</span>
            <strong className="numeric amount--positive">{formatCurrency(totals.moneyIn, { signed: true })}</strong>
          </span>
        </div>
        <div className="summary-stat animate-in" style={{ '--delay': '60ms' }}>
          <span className="summary-stat__icon" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
          <span>
            <span className="summary-stat__label">Money out</span>
            <strong className="numeric">{formatCurrency(-totals.moneyOut)}</strong>
          </span>
        </div>
        <div className="summary-stat animate-in" style={{ '--delay': '120ms' }}>
          <span className="summary-stat__icon" aria-hidden="true">
            <ListFilter size={18} />
          </span>
          <span>
            <span className="summary-stat__label">Showing</span>
            <strong className="numeric">
              {results.length} <small>of {transactions.length}</small>
            </strong>
          </span>
        </div>
      </section>

      <div className="card">
        <div className="toolbar">
          <SearchField
            id="transaction-search"
            label="Search transactions"
            placeholder="Search merchants or notes"
            value={filters.query}
            onChange={(value) => updateFilter('query', value)}
          />
          <SelectField
            id="transaction-category"
            label="Category"
            value={filters.category}
            options={categoryOptions}
            onChange={(value) => updateFilter('category', value)}
          />
          <SelectField
            id="transaction-account"
            label="Account"
            value={filters.accountId}
            options={accountOptions}
            onChange={(value) => updateFilter('accountId', value)}
          />
          <SegmentedControl
            label="Transaction type"
            options={TRANSACTION_TYPES}
            value={filters.type}
            onChange={(value) => updateFilter('type', value)}
          />
        </div>

        <p className="visually-hidden" role="status">
          {results.length} transactions found
        </p>

        {results.length === 0 ? (
          <EmptyState
            title="No transactions found"
            message="Try a different search term or clear the filters to see all activity."
            action={
              <button type="button" className="button" onClick={() => setFilters(emptyFilters)}>
                Clear filters
              </button>
            }
          />
        ) : (
          <div className="txn-groups">
            {groups.map((group) => (
              <section key={group.date} className="txn-group" aria-labelledby={`day-${group.date}`}>
                <h2 id={`day-${group.date}`} className="txn-group__date">
                  {formatDate(group.date, 'long')}
                </h2>
                <ul className="txn-list">
                  {group.transactions.map((transaction) => (
                    <li key={transaction.id}>
                      <TransactionRow transaction={transaction} onSelect={setSelectedTransaction} showDate={false} />
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}

        {results.length > visibleCount && (
          <div className="load-more">
            <button type="button" className="button" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              Show more transactions
            </button>
          </div>
        )}
        {hasFilters && results.length > 0 && (
          <div className="load-more">
            <button type="button" className="button button--ghost" onClick={() => setFilters(emptyFilters)}>
              Clear filters
            </button>
          </div>
        )}
      </div>

      {selectedTransaction && (
        <TransactionDetail transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
      )}
    </div>
  );
}
