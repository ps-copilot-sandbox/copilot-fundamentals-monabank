import { Lightbulb, PiggyBank, TrendingDown, TrendingUp } from 'lucide-react';

const icons = {
  'spending-trend': TrendingDown,
  'top-category': Lightbulb,
  'savings-goal': PiggyBank,
};

export default function InsightCard({ insight, index = 0 }) {
  const Icon = insight.tone === 'caution' ? TrendingUp : (icons[insight.id] ?? Lightbulb);

  return (
    <article className={`insight insight--${insight.tone} animate-in`} style={{ '--delay': `${index * 80}ms` }}>
      <span className="insight__icon" aria-hidden="true">
        <Icon size={18} />
      </span>
      <h3>{insight.title}</h3>
      <p>{insight.body}</p>
    </article>
  );
}
