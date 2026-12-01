// Filtering for the Support page's issue list.
// Every filter is a small function so it is easy to read, test, and change.

export const ALL = 'All';

/** True when the issue's title, description, or ID contains the search text. */
export function matchesSearch(issue, query) {
  if (!query) return true;

  return (
    issue.title.includes(query) ||
    issue.description.includes(query) ||
    issue.id.includes(query)
  );
}

export function matchesField(issue, field, value) {
  return value === ALL || issue[field] === value;
}

/**
 * Returns the issues that match every active filter.
 * `filters` looks like: { query: 'refund', category: 'All', priority: 'High', status: 'All' }
 */
export function filterIssues(issues, filters) {
  const { query = '', category = ALL, priority = ALL, status = ALL } = filters;

  return issues.filter(
    (issue) =>
      matchesSearch(issue, query) &&
      matchesField(issue, 'category', category) &&
      matchesField(issue, 'priority', priority) &&
      matchesField(issue, 'status', status),
  );
}
