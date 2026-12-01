import { percentChange } from './finance.js';

// Everyday categories people can usually adjust, used for the "top category" insight.
const FLEXIBLE_CATEGORIES = ['Dining', 'Groceries', 'Shopping', 'Entertainment', 'Transport', 'Travel', 'Health', 'Subscriptions'];

/** Builds the short insight cards shown on the dashboard. */
export function buildInsights({ thisMonth, lastMonth, spendingByCategory, savingsBalance, savingsGoal, monthlySavingsGrowth }) {
  const insights = [];

  const spendingChange = percentChange(thisMonth.spending, lastMonth.spending);
  insights.push({
    id: 'spending-trend',
    tone: spendingChange <= 0 ? 'positive' : 'caution',
    title: spendingChange <= 0 ? 'Spending is trending down' : 'Spending is up this month',
    body: `You've spent ${Math.abs(Math.round(spendingChange * 100))}% ${spendingChange <= 0 ? 'less' : 'more'} than last month so far.`,
  });

  const topFlexible = spendingByCategory.find((item) => FLEXIBLE_CATEGORIES.includes(item.category));
  if (topFlexible) {
    insights.push({
      id: 'top-category',
      tone: 'neutral',
      title: `${topFlexible.category} leads everyday spending`,
      body: `${Math.round(topFlexible.share * 100)}% of this month's spending went to ${topFlexible.category.toLowerCase()}.`,
    });
  }

  const remaining = Math.max(savingsGoal.target - savingsBalance, 0);
  const monthsToGoal = monthlySavingsGrowth > 0 ? Math.ceil(remaining / monthlySavingsGrowth) : null;
  insights.push({
    id: 'savings-goal',
    tone: 'positive',
    title: remaining === 0 ? `${savingsGoal.name} complete` : `${savingsGoal.name} is on track`,
    body:
      remaining === 0
        ? 'You reached your savings goal. Time to plan the trip!'
        : monthsToGoal
          ? `At your current pace you'll reach your goal in about ${monthsToGoal} months.`
          : `You're ${Math.round((savingsBalance / savingsGoal.target) * 100)}% of the way to your goal.`,
  });

  return insights;
}
