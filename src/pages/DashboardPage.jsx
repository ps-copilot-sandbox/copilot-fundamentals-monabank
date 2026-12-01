import { useState } from 'react';
import { ArrowDownLeft, ArrowRight, ArrowUpRight, ShieldCheck, Sparkles } from 'lucide-react';
import AnimatedNumber from '../components/AnimatedNumber.jsx';
import AccountTile from '../components/AccountTile.jsx';
import CashFlowChart from '../components/CashFlowChart.jsx';
import DebitCard from '../components/DebitCard.jsx';
import InsightCard from '../components/InsightCard.jsx';
import Mascot from '../components/Mascot.jsx';
import SpendingDonut from '../components/SpendingDonut.jsx';
import TransactionDetail from '../components/TransactionDetail.jsx';
import TransactionRow from '../components/TransactionRow.jsx';
import { STATEMENT_DATE, accounts, customer, debitCard, savingsGoal } from '../data/accounts.js';
import transactions from '../data/transactions.json';
import {
  getBalanceHistory,
  getMonthlyCashFlow,
  getRecentMonthKeys,
  getSpendingByCategory,
  percentChange,
} from '../utils/finance.js';
import { formatCurrency, formatDate, formatPercent } from '../utils/format.js';
import { buildInsights } from '../utils/insights.js';

const monthKeys = getRecentMonthKeys(STATEMENT_DATE, 6);
const cashFlow = getMonthlyCashFlow(transactions, monthKeys);
const thisMonth = cashFlow.at(-1);
const lastMonth = cashFlow.at(-2);
const spendingByCategory = getSpendingByCategory(transactions, thisMonth.month);

const balanceHistories = Object.fromEntries(
  accounts.map((account) => [account.id, getBalanceHistory(transactions, account.id, account.balance, monthKeys)]),
);
const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
const totalLastMonth = accounts.reduce((sum, account) => sum + balanceHistories[account.id].at(-2).balance, 0);
const balanceChange = percentChange(totalBalance, totalLastMonth);

const savings = accounts.find((account) => account.id === 'savings');
const savingsHistory = balanceHistories.savings;
const monthlySavingsGrowth = (savingsHistory.at(-1).balance - savingsHistory[0].balance) / (savingsHistory.length - 1);
const savingsProgress = Math.min(savings.balance / savingsGoal.target, 1);

const spentToday = transactions
  .filter((t) => t.date === STATEMENT_DATE && t.amount < 0 && t.method.includes(debitCard.number.slice(-4)))
  .reduce((sum, t) => sum + Math.abs(t.amount), 0);

const insights = buildInsights({
  thisMonth,
  lastMonth,
  spendingByCategory,
  savingsBalance: savings.balance,
  savingsGoal,
  monthlySavingsGrowth,
});

export default function DashboardPage({ issues }) {
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const activeCases = issues.filter((issue) => issue.status !== 'Resolved').length;

  return (
    <div className="page dashboard">
      <h1 className="visually-hidden">Dashboard</h1>

      <section className="grid-12" aria-label="Overview">
        <div className="hero span-8">
          <div className="hero__glow" aria-hidden="true" />
          <div className="hero__content">
            <p className="eyebrow animate-in">
              <Sparkles size={14} aria-hidden="true" /> {customer.tier}
            </p>
            <h2 className="hero__greeting animate-in" style={{ '--delay': '60ms' }}>
              Good to see you, {customer.firstName}.
            </h2>
            <p className="hero__lede animate-in" style={{ '--delay': '120ms' }}>
              Here's where your money stands as of {formatDate(STATEMENT_DATE, 'medium')}.
            </p>

            <div className="hero__balance animate-in" style={{ '--delay': '180ms' }}>
              <span className="hero__label">Total balance</span>
              <span className="hero__amount">
                <AnimatedNumber value={totalBalance} />
              </span>
              <span className={`delta ${balanceChange < 0 ? 'delta--down' : ''}`}>
                {balanceChange >= 0 ? <ArrowUpRight size={14} aria-hidden="true" /> : <ArrowDownLeft size={14} aria-hidden="true" />}
                {formatPercent(balanceChange, { signed: true })} since last month
              </span>
            </div>

            <div className="hero__stats animate-in" style={{ '--delay': '240ms' }}>
              <div className="hero-stat">
                <span className="hero-stat__icon hero-stat__icon--in" aria-hidden="true">
                  <ArrowDownLeft size={16} />
                </span>
                <span>
                  <span className="hero-stat__label">Money in · {formatDate(thisMonth.month, 'month')}</span>
                  <span className="hero-stat__value">
                    <AnimatedNumber value={thisMonth.income} />
                  </span>
                </span>
              </div>
              <div className="hero-stat">
                <span className="hero-stat__icon" aria-hidden="true">
                  <ArrowUpRight size={16} />
                </span>
                <span>
                  <span className="hero-stat__label">Money out · {formatDate(thisMonth.month, 'month')}</span>
                  <span className="hero-stat__value">
                    <AnimatedNumber value={thisMonth.spending} />
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="hero__mascot" aria-hidden="true">
            <div className="hero__orb" />
            <Mascot pose="jetpack" alt="" className="hero__octocat" />
            <div className="hero__chip hero__chip--goal">
              <span>{savingsGoal.name}</span>
              <strong className="numeric">{formatPercent(savingsProgress, { digits: 0 })}</strong>
            </div>
            <div className="hero__chip hero__chip--secure">
              <ShieldCheck size={14} /> Protected
            </div>
          </div>
        </div>

        <div className="card card-panel span-4 animate-in" style={{ '--delay': '120ms' }}>
          <div className="card__header">
            <div>
              <h2 className="card__title">Mona Debit</h2>
              <p className="card__subtitle">Linked to Everyday Checking</p>
            </div>
            <a className="text-link" href="#/accounts">
              Manage <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <DebitCard card={debitCard} />
          <dl className="card-facts">
            <div>
              <dt>Status</dt>
              <dd>
                <span className="status-dot" aria-hidden="true" /> {debitCard.status}
              </dd>
            </div>
            <div>
              <dt>Daily limit</dt>
              <dd className="numeric">{formatCurrency(debitCard.dailyLimit)}</dd>
            </div>
            <div>
              <dt>Spent today</dt>
              <dd className="numeric">{formatCurrency(spentToday)}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="grid-12" aria-label="Activity">
        <div className="card span-8 animate-in" style={{ '--delay': '160ms' }}>
          <div className="card__header">
            <div>
              <h2 className="card__title">Cash flow</h2>
              <p className="card__subtitle">Income and spending over the last six months, excluding transfers</p>
            </div>
            <div className="chart-legend" aria-hidden="true">
              <span>
                <i className="swatch swatch--income" /> Income
              </span>
              <span>
                <i className="swatch swatch--spending" /> Spending
              </span>
            </div>
          </div>
          <CashFlowChart data={cashFlow} />
          <div className="cashflow-summary">
            <div>
              <span>6-month income</span>
              <strong className="numeric">{formatCurrency(cashFlow.reduce((s, m) => s + m.income, 0))}</strong>
            </div>
            <div>
              <span>6-month spending</span>
              <strong className="numeric">{formatCurrency(cashFlow.reduce((s, m) => s + m.spending, 0))}</strong>
            </div>
            <div>
              <span>Net saved</span>
              <strong className="numeric amount--positive">
                {formatCurrency(cashFlow.reduce((s, m) => s + m.net, 0), { signed: true })}
              </strong>
            </div>
          </div>
        </div>

        <div className="card span-4 animate-in" style={{ '--delay': '220ms' }}>
          <div className="card__header">
            <div>
              <h2 className="card__title">Where it went</h2>
              <p className="card__subtitle">{formatDate(thisMonth.month, 'monthYear')} spending by category</p>
            </div>
          </div>
          <SpendingDonut data={spendingByCategory} />
        </div>
      </section>

      <section className="grid-12" aria-label="Accounts and recent activity">
        <div className="card span-7 animate-in" style={{ '--delay': '260ms' }}>
          <div className="card__header">
            <div>
              <h2 className="card__title">Recent transactions</h2>
              <p className="card__subtitle">Your latest account activity</p>
            </div>
            <a className="text-link" href="#/transactions">
              View all <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <ul className="txn-list">
            {transactions.slice(0, 6).map((transaction) => (
              <li key={transaction.id}>
                <TransactionRow transaction={transaction} onSelect={setSelectedTransaction} />
              </li>
            ))}
          </ul>
        </div>

        <div className="stack span-5">
          <div className="card animate-in" style={{ '--delay': '300ms' }}>
            <div className="card__header">
              <div>
                <h2 className="card__title">Accounts</h2>
                <p className="card__subtitle">Balances and six-month trend</p>
              </div>
            </div>
            <div className="account-tiles">
              {accounts.map((account) => (
                <AccountTile key={account.id} account={account} history={balanceHistories[account.id]} />
              ))}
            </div>
          </div>

          <div className="card goal-card animate-in" style={{ '--delay': '340ms' }}>
            <div className="goal-card__text">
              <p className="eyebrow">Savings goal</p>
              <h2 className="card__title">{savingsGoal.name}</h2>
              <p className="goal-card__amounts numeric">
                <strong>{formatCurrency(savings.balance)}</strong> of {formatCurrency(savingsGoal.target)}
              </p>
              <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(savingsProgress * 100)} aria-label={`${savingsGoal.name} progress`}>
                <div className="progress__bar" style={{ width: `${savingsProgress * 100}%` }} />
              </div>
            </div>
            <Mascot pose="classic" alt="" className="goal-card__mascot" />
          </div>
        </div>
      </section>

      <section aria-labelledby="insights-title" className="insights-section">
        <div className="section-title">
          <h2 id="insights-title">Insights from Mona</h2>
          <p>Friendly observations based on your recent activity.</p>
        </div>
        <div className="insights">
          {insights.map((insight, index) => (
            <InsightCard key={insight.id} insight={insight} index={index} />
          ))}
          <a className="insight insight--support animate-in" href="#/support" style={{ '--delay': '240ms' }}>
            <Mascot pose="riveter" alt="" className="insight__mascot" />
            <h3>{activeCases} active support cases</h3>
            <p>Track disputes, refunds, and card questions in one place.</p>
            <span className="text-link">
              Open support <ArrowRight size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </section>

      {selectedTransaction && (
        <TransactionDetail transaction={selectedTransaction} onClose={() => setSelectedTransaction(null)} />
      )}
    </div>
  );
}
