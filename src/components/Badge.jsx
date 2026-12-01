import { toClassName } from '../utils/issues.js';

/** A colored pill. `tone` picks the color, e.g. "Open", "High", or "Pending". */
export default function Badge({ tone, children, dot = false }) {
  return (
    <span className={`badge badge--${toClassName(tone)}`}>
      {dot && <span className="badge__dot" aria-hidden="true" />}
      {children}
    </span>
  );
}
