import { useState } from 'react';
import { Eye, EyeOff, Info, Landmark, PiggyBank, Snowflake } from 'lucide-react';
import AreaChart from '../components/AreaChart.jsx';
import DebitCard from '../components/DebitCard.jsx';
import SegmentedControl from '../components/SegmentedControl.jsx';
import Switch from '../components/Switch.jsx';
import Badge from '../components/Badge.jsx';
import { STATEMENT_DATE, accounts, debitCard } from '../data/accounts.js';
import transactions from '../data/transactions.json';
import { getBalanceHistory, getRecentMonthKeys, percentChange } from '../utils/finance.js';
import { formatCurrency, formatDate, formatPercent } from '../utils/format.js';

const RANGES = { '3M': 3, '6M': 6 };
const accountIcons = { checking: Landmark, savings: PiggyBank };
const cardControls = [
  { id: 'online', label: 'Online purchases', hint: 'Shopping on websites and in apps' },
  { id: 'contactless', label: 'Contactless payments', hint: 'Tap to pay at card readers' },
  { id: 'international', label: 'International use', hint: 'Purchases outside the United States' },
];

export default function AccountsPage() {
  const [selectedId, setSelectedId] = useState(accounts[0].id);
  const [range, setRange] = useState('6M');
  const [frozen, setFrozen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [controls, setControls] = useState({ online: true, contactless: true, international: false });

  const account = accounts.find((item) => item.id === selectedId);
  const history = getBalanceHistory(transactions, account.id, account.balance, getRecentMonthKeys(STATEMENT_DATE, RANGES[range]));
  const change = percentChange(history.at(-1).balance, history[0].balance);

  return (
    <div className="page">
      <header className="page-heading">
        <div>
          <p className="eyebrow">Accounts &amp; cards</p>
          <h1>Your money, at a glance</h1>
          <p>Balances, trends, and card settings for your Mona Bank accounts.</p>
        </div>
      </header>

      <div className="account-switcher" role="group" aria-label="Choose an account">
        {accounts.map((item) => {
          const Icon = accountIcons[item.id];
          return (
            <button
              key={item.id}
              type="button"
              className="account-option"
              aria-pressed={item.id === selectedId}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="account-option__icon" aria-hidden="true">
                <Icon size={20} />
              </span>
              <span>
                <span className="account-option__name">{item.name}</span>
                <span className="account-option__meta">
                  {item.type} •• {item.accountNumberLast4}
                </span>
              </span>
              <span className="account-option__balance numeric">{formatCurrency(item.balance)}</span>
            </button>
          );
        })}
      </div>

      <div className="grid-12">
        <section className="card span-8 animate-in" aria-labelledby="trend-title">
          <div className="card__header">
            <div>
              <h2 id="trend-title" className="card__title">
                {account.name}
              </h2>
              <p className="card__subtitle balance-subtitle">
                Month-end balance
                <span className={`delta ${change < 0 ? 'delta--down' : ''}`}>
                  {formatPercent(change, { signed: true })} over {range === '3M' ? '3 months' : '6 months'}
                </span>
              </p>
            </div>
            <SegmentedControl label="Chart range" options={Object.keys(RANGES)} value={range} onChange={setRange} />
          </div>
          <AreaChart key={`${account.id}-${range}`} data={history} label={`${account.name} balance trend`} />
        </section>

        <section className="card span-4 animate-in" style={{ '--delay': '80ms' }} aria-labelledby="details-title">
          <div className="card__header">
            <h2 id="details-title" className="card__title">
              Account details
            </h2>
            <Badge tone="Active" dot>
              Active
            </Badge>
          </div>
          <dl className="detail-list">
            <div>
              <dt>Account type</dt>
              <dd>{account.type}</dd>
            </div>
            <div>
              <dt>Account number</dt>
              <dd className="numeric">•••• {account.accountNumberLast4}</dd>
            </div>
            <div>
              <dt>Annual percentage yield</dt>
              <dd className="numeric">{formatPercent(account.apy, { digits: 2 })}</dd>
            </div>
            <div>
              <dt>Opened</dt>
              <dd>{formatDate(account.openedOn, 'medium')}</dd>
            </div>
            <div>
              <dt>Statement date</dt>
              <dd>{formatDate(STATEMENT_DATE, 'medium')}</dd>
            </div>
          </dl>
        </section>

        <section className="card span-12 card-manager animate-in" style={{ '--delay': '140ms' }} aria-labelledby="card-title">
          <div className="card-manager__visual">
            <DebitCard card={debitCard} revealed={revealed && !frozen} frozen={frozen} />
            <div className="card-manager__actions">
              <button type="button" className="button" aria-pressed={revealed} disabled={frozen} onClick={() => setRevealed(!revealed)}>
                {revealed ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
                {revealed ? 'Hide number' : 'Show number'}
              </button>
              <button
                type="button"
                className={`button ${frozen ? 'button--primary' : ''}`}
                aria-pressed={frozen}
                onClick={() => setFrozen(!frozen)}
              >
                <Snowflake size={17} aria-hidden="true" />
                {frozen ? 'Unfreeze card' : 'Freeze card'}
              </button>
            </div>
          </div>

          <div className="card-manager__settings">
            <div className="card__header">
              <div>
                <h2 id="card-title" className="card__title">
                  Mona Debit card
                </h2>
                <p className="card__subtitle">Linked to Everyday Checking •• {debitCard.number.slice(-4)}</p>
              </div>
              <Badge tone={frozen ? 'Frozen' : 'Active'} dot>
                {frozen ? 'Frozen' : debitCard.status}
              </Badge>
            </div>

            <ul className="control-list">
              {cardControls.map((control) => (
                <li key={control.id} className="control-row">
                  <span>
                    <span className="control-row__label">{control.label}</span>
                    <span className="control-row__hint">{control.hint}</span>
                  </span>
                  <Switch
                    label={control.label}
                    checked={controls[control.id] && !frozen}
                    disabled={frozen}
                    onChange={(checked) => setControls((current) => ({ ...current, [control.id]: checked }))}
                  />
                </li>
              ))}
              <li className="control-row">
                <span>
                  <span className="control-row__label">Daily spending limit</span>
                  <span className="control-row__hint">Resets at midnight</span>
                </span>
                <strong className="numeric">{formatCurrency(debitCard.dailyLimit)}</strong>
              </li>
            </ul>

            <p className="notice">
              <Info size={16} aria-hidden="true" />
              {frozen
                ? 'Your card is frozen for this session. New purchases would be declined until you unfreeze it.'
                : 'Card settings are simulated and reset when you reload the page.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
