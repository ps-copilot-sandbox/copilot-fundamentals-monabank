const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

const compactCurrencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  notation: 'compact',
  maximumFractionDigits: 1,
});

/**
 * Formats a number as US dollars.
 * With `signed: true`, positive amounts get a leading "+" and negatives a "−".
 */
export function formatCurrency(amount, { signed = false, compact = false } = {}) {
  const formatter = compact ? compactCurrencyFormatter : currencyFormatter;
  const formatted = formatter.format(Math.abs(amount));
  if (amount < 0) return `−${formatted}`;
  if (signed && amount > 0) return `+${formatted}`;
  return formatted;
}

// Dates in the sample data are plain "YYYY-MM-DD" strings. Treating them as UTC
// keeps the displayed day identical in every time zone.
function toUtcDate(isoDate) {
  const [year, month, day = 1] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

const dateStyles = {
  short: { month: 'short', day: 'numeric' },
  medium: { month: 'short', day: 'numeric', year: 'numeric' },
  long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  month: { month: 'short' },
  monthYear: { month: 'long', year: 'numeric' },
};

export function formatDate(isoDate, style = 'medium') {
  return new Intl.DateTimeFormat('en-US', { ...dateStyles[style], timeZone: 'UTC' }).format(
    toUtcDate(isoDate),
  );
}

export function formatPercent(value, { signed = false, digits = 1 } = {}) {
  const formatted = `${Math.abs(value * 100).toFixed(digits)}%`;
  if (value < 0) return `−${formatted}`;
  if (signed && value > 0) return `+${formatted}`;
  return formatted;
}
