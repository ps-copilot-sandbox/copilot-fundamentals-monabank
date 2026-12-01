import IssueCard from './IssueCard.jsx';
import EmptyState from './EmptyState.jsx';

/**
 * Renders the issues it is given. Filtering happens before this component
 * (see SupportPage.jsx and utils/filters.js), so this file only displays data.
 */
export default function IssueList({ issues, onSelectIssue, onClearFilters }) {
  if (issues.length === 0) {
    return (
      <EmptyState
        title="No support cases match"
        message="Try a different search term or clear the filters to see every case."
        action={
          <button type="button" className="button" onClick={onClearFilters}>
            Clear filters
          </button>
        }
      />
    );
  }

  return (
    <ul className="issue-list">
      {issues.map((issue, index) => (
        <li key={issue.id} className="animate-in" style={{ '--delay': `${Math.min(index, 8) * 40}ms` }}>
          <IssueCard issue={issue} onSelect={onSelectIssue} />
        </li>
      ))}
    </ul>
  );
}
