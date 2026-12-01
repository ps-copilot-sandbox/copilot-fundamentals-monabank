// Small helpers for describing support issues.

export const PRIORITY_ORDER = ['High', 'Medium', 'Low'];

/** Sorted list of the distinct values of one issue field, e.g. every category. */
export function getUniqueValues(issues, field) {
  return [...new Set(issues.map((issue) => issue[field]))].sort();
}

export function countIssuesBy(issues, field, value) {
  return issues.filter((issue) => issue[field] === value).length;
}

export function getIssueSummary(issues) {
  return {
    total: issues.length,
    open: countIssuesBy(issues, 'status', 'Open'),
    inProgress: countIssuesBy(issues, 'status', 'In Progress'),
    resolved: countIssuesBy(issues, 'status', 'Resolved'),
    highPriority: issues.filter(
      (issue) => issue.priority === 'High' && issue.status !== 'Resolved',
    ).length,
  };
}

/** Turns "In Progress" into "in-progress" so it can be used as a CSS modifier. */
export function toClassName(value) {
  return value.toLowerCase().replace(/\s+/g, '-');
}
