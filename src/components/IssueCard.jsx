import Badge from './Badge.jsx';
import { formatDate } from '../utils/format.js';

/** One support case in the list. Clicking it opens the read-only detail drawer. */
export default function IssueCard({ issue, onSelect }) {
  return (
    <button type="button" className={`issue-card issue-card--${issue.priority.toLowerCase()}`} onClick={() => onSelect(issue)}>
      <span className="issue-card__top">
        <span className="issue-card__id numeric">{issue.id}</span>
        <Badge tone={issue.status} dot>
          {issue.status}
        </Badge>
      </span>
      <span className="issue-card__title">{issue.title}</span>
      <span className="issue-card__description">{issue.description}</span>
      <span className="issue-card__meta">
        <Badge tone={issue.priority}>{issue.priority} priority</Badge>
        <span className="issue-card__category">{issue.category}</span>
        <span className="issue-card__date">Opened {formatDate(issue.createdAt, 'medium')}</span>
      </span>
    </button>
  );
}
