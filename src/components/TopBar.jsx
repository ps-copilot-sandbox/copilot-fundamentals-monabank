import { STATEMENT_DATE, customer } from '../data/accounts.js';
import { formatDate } from '../utils/format.js';
import Mascot from './Mascot.jsx';

export default function TopBar({ title }) {
  const initials = `${customer.firstName[0]}${customer.lastName[0]}`;

  return (
    <header className="topbar">
      <a className="brand topbar__brand-mobile" href="#/dashboard" aria-label="Mona Bank home">
        <span className="brand__mark">
          <Mascot pose="classic" alt="" />
        </span>
        <span className="brand__name">Mona Bank</span>
      </a>
      <p className="topbar__date">
        <span className="visually-hidden">{title} · </span>
        {formatDate(STATEMENT_DATE, 'long')}
      </p>
      <div className="topbar__actions">
        <span className="demo-pill">
          <span className="demo-pill__dot" aria-hidden="true" />
          <span>Simulated data</span>
        </span>
        <span className="avatar" role="img" aria-label={`${customer.firstName} ${customer.lastName}`}>
          {initials}
        </span>
      </div>
    </header>
  );
}
