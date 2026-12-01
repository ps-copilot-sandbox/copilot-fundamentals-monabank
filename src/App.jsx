import { useEffect, useState } from 'react';
import { CreditCard, LayoutDashboard, LifeBuoy, ReceiptText } from 'lucide-react';
import Sidebar from './components/Sidebar.jsx';
import TopBar from './components/TopBar.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import TransactionsPage from './pages/TransactionsPage.jsx';
import AccountsPage from './pages/AccountsPage.jsx';
import SupportPage from './pages/SupportPage.jsx';
import issueSeed from './data/issue-seed.json';

// Each page has an address like "#/support". Hash links work without a server.
const pages = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ReceiptText },
  { id: 'accounts', label: 'Accounts & Cards', icon: CreditCard },
  { id: 'support', label: 'Support', icon: LifeBuoy },
];

function getPageFromHash() {
  const id = window.location.hash.replace('#/', '');
  return pages.some((page) => page.id === id) ? id : 'dashboard';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  // The support issues live here so every page sees the same list.
  const [issues] = useState(issueSeed);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(getPageFromHash());
      window.scrollTo({ top: 0 });
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openIssueCount = issues.filter((issue) => issue.status !== 'Resolved').length;
  const currentLabel = pages.find((page) => page.id === currentPage).label;

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Sidebar pages={pages} currentPage={currentPage} openIssueCount={openIssueCount} />

      <main id="main-content" className="app-main" tabIndex={-1}>
        <div className="app-content">
          <TopBar title={currentLabel} />
          {/* The key restarts the entrance animation whenever the page changes. */}
          <div key={currentPage}>
            {currentPage === 'dashboard' && <DashboardPage issues={issues} />}
            {currentPage === 'transactions' && <TransactionsPage />}
            {currentPage === 'accounts' && <AccountsPage />}
            {currentPage === 'support' && <SupportPage issues={issues} />}
          </div>
        </div>
      </main>
    </div>
  );
}
