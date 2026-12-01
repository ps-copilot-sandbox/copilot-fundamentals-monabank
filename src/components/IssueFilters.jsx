import SearchField from './SearchField.jsx';
import SelectField from './SelectField.jsx';
import { ALL } from '../utils/filters.js';

function withAllOption(values, label) {
  return [{ value: ALL, label }, ...values];
}

/** Search box and dropdowns for the Support page. The parent owns the filter values. */
export default function IssueFilters({ filters, options, onChange }) {
  return (
    <div className="toolbar">
      <SearchField
        id="issue-search"
        label="Search support cases"
        placeholder="Search by title, description, or ID"
        value={filters.query}
        onChange={(value) => onChange('query', value)}
      />
      <SelectField
        id="issue-category"
        label="Category"
        value={filters.category}
        options={withAllOption(options.categories, 'All categories')}
        onChange={(value) => onChange('category', value)}
      />
      <SelectField
        id="issue-priority"
        label="Priority"
        value={filters.priority}
        options={withAllOption(options.priorities, 'All priorities')}
        onChange={(value) => onChange('priority', value)}
      />
      <SelectField
        id="issue-status"
        label="Status"
        value={filters.status}
        options={withAllOption(options.statuses, 'All statuses')}
        onChange={(value) => onChange('status', value)}
      />
    </div>
  );
}
