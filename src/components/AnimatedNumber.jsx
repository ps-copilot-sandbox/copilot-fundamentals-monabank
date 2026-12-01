import { useEffect, useState } from 'react';
import { formatCurrency } from '../utils/format.js';

const DURATION_MS = 1400;
const easeOutExpo = (t) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/** Counts up to `value` when it first appears. Reduced-motion users see the final value. */
export default function AnimatedNumber({ value, format = formatCurrency }) {
  const [displayed, setDisplayed] = useState(() => (prefersReducedMotion() ? value : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplayed(value);
      return undefined;
    }

    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setDisplayed(value * easeOutExpo(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className="numeric">
      <span className="visually-hidden">{format(value)}</span>
      <span aria-hidden="true">{format(displayed)}</span>
    </span>
  );
}
