import { useState } from 'react';
import { CircleDot, Clock, CircleCheck, Flame } from 'lucide-react';
import IssueFilters from '../components/IssueFilters.jsx';
import IssueList from '../components/IssueList.jsx';
import IssueDetail from '../components/IssueDetail.jsx';
import Mascot from '../components/Mascot.jsx';
import { ALL, filterIssues } from '../utils/filters.js';
import { PRIORITY_ORDER, getIssueSummary, getUniqueValues } from '../utils/issues.js';

const emptyFilters = { query: '', category: ALL, priority: ALL, status: ALL };

/**
 * The Support page. Issue data arrives from App.jsx as the `issues` prop,
 * is filtered with filterIssues(), and is rendered by <IssueList>.
 */
export default function SupportPage({ issues }) {
  const [filters, setFilters] = useState(emptyFilters);
  const [selectedIssueId, setSelectedIssueId] = useState(null);

  function updateFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  const visibleIssues = filterIssues(issues, filters);
  const selectedIssue = issues.find((issue) => issue.id === selectedIssueId);
  const summary = getIssueSummary(issues);
  const filterOptions = {
    categories: getUniqueValues(issues, 'category'),
    priorities: PRIORITY_ORDER,
    statuses: ['Open', 'In Progress', 'Resolved'],
  };

  const stats = [
    { label: 'Open', value: summary.open, icon: CircleDot, tone: 'open' },
    { label: 'In progress', value: summary.inProgress, icon: Clock, tone: 'in-progress' },
    { label: 'Resolved', value: summary.resolved, icon: CircleCheck, tone: 'resolved' },
    { label: 'High priority', value: summary.highPriority, icon: Flame, tone: 'high' },
  ];

  return (
    <div className="page">
      <header className="page-heading support-heading">
        <div>
          <p className="eyebrow">Support</p>
          <h1>Support cases</h1>
          <p>Track questions about charges, cards, deposits, and your account. {summary.total} cases on file.</p>
        </div>
        <Mascot pose="riveter" alt="" className="support-heading__mascot" />
      </header>

      <section className="issue-stats" aria-label="Case summary">
        {stats.map(({ label, value, icon: Icon, tone }, index) => (
          <div key={label} className={`issue-stat issue-stat--${tone} animate-in`} style={{ '--delay': `${index * 60}ms` }}>
            <span className="issue-stat__icon" aria-hidden="true">
              <Icon size={18} />
            </span>
            <span className="issue-stat__value numeric">{value}</span>
            <span className="issue-stat__label">{label}</span>
          </div>
        ))}
      </section>

      <div className="card">
        <IssueFilters filters={filters} options={filterOptions} onChange={updateFilter} />
        <p className="issue-count" role="status">
          Showing {visibleIssues.length} of {issues.length} cases
        </p>
        <IssueList
          issues={visibleIssues}
          onSelectIssue={(issue) => setSelectedIssueId(issue.id)}
          onClearFilters={() => setFilters(emptyFilters)}
        />
      </div>

      {selectedIssue && <IssueDetail issue={selectedIssue} onClose={() => setSelectedIssueId(null)} />}
    </div>
  );
}
