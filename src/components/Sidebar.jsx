import Mascot from './Mascot.jsx';

export default function Sidebar({ pages, currentPage, openIssueCount }) {
  return (
    <aside className="sidebar">
      <a className="brand" href="#/dashboard" aria-label="Mona Bank home">
        <span className="brand__mark">
          <Mascot pose="classic" alt="" />
        </span>
        <span>
          <span className="brand__name">Mona Bank</span>
          <span className="brand__tag">Banking, the Octocat way</span>
        </span>
      </a>

      <nav aria-label="Main">
        <p className="nav__label">Menu</p>
        <div className="nav">
          {pages.map(({ id, label, icon: Icon }) => (
            <a
              key={id}
              className="nav__link"
              href={`#/${id}`}
              aria-current={currentPage === id ? 'page' : undefined}
            >
              <Icon size={19} strokeWidth={1.9} aria-hidden="true" />
              <span>{label}</span>
              {id === 'support' && openIssueCount > 0 && (
                <span className="nav__count" aria-label={`${openIssueCount} active cases`}>
                  {openIssueCount}
                </span>
              )}
            </a>
          ))}
        </div>
      </nav>

      <div className="sidebar__footer">
        <strong>Demo environment</strong>
        <p>Every account, card, and transaction here is simulated.</p>
        <Mascot pose="professor" alt="" />
      </div>
    </aside>
  );
}
