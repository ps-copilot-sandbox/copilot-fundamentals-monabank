import Badge from './Badge.jsx';
import Drawer from './Drawer.jsx';
import { formatDate } from '../utils/format.js';

/** Read-only details for one support case. */
export default function IssueDetail({ issue, onClose }) {
  return (
    <Drawer title={issue.id} onClose={onClose}>
      <div className="issue-detail__header">
        <div className="issue-detail__badges">
          <Badge tone={issue.status} dot>
            {issue.status}
          </Badge>
          <Badge tone={issue.priority}>{issue.priority} priority</Badge>
        </div>
        <h3 className="issue-detail__title">{issue.title}</h3>
        <p className="issue-detail__description">{issue.description}</p>
      </div>

      <dl className="detail-list">
        <div>
          <dt>Case ID</dt>
          <dd className="numeric">{issue.id}</dd>
        </div>
        <div>
          <dt>Category</dt>
          <dd>{issue.category}</dd>
        </div>
        <div>
          <dt>Priority</dt>
          <dd>{issue.priority}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{issue.status}</dd>
        </div>
        <div>
          <dt>Opened</dt>
          <dd>{formatDate(issue.createdAt, 'long')}</dd>
        </div>
      </dl>
    </Drawer>
  );
}
