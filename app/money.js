// Hearthbook arithmetic: every figure the site shows is computed here from the raw rows in
// data.js. Nothing in the app hard-codes a total — change a transaction and every card,
// chart and table that depends on it changes too.

import { BILLS, BUDGETS, CATEGORIES, GOALS, INCOME, TRANSACTIONS } from './data.js';

export const fmtMoney = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmtMoney0 = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 });

export const fmtDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id);

export const incomeForMonth = (month, income = INCOME) =>
  income.filter((r) => r.month === month).reduce((sum, r) => sum + r.amount, 0);

export const transactionsForMonth = (month, transactions = TRANSACTIONS) =>
  transactions.filter((t) => t.month === month);

export const spentByCategory = (month, transactions = TRANSACTIONS) => {
  const totals = {};
  for (const c of CATEGORIES) totals[c.id] = 0;
  for (const t of transactionsForMonth(month, transactions)) totals[t.category] += t.amount;
  return totals;
};

export const totalSpent = (month, transactions = TRANSACTIONS) =>
  transactionsForMonth(month, transactions).reduce((sum, t) => sum + t.amount, 0);

// Living spend excludes transfers to savings: money moved, not money gone.
export const livingSpent = (month, transactions = TRANSACTIONS) => {
  const byCat = spentByCategory(month, transactions);
  return totalSpent(month, transactions) - (byCat.savings || 0);
};

export const savedAmount = (month, transactions = TRANSACTIONS) =>
  spentByCategory(month, transactions).savings || 0;

export const unassigned = (month, transactions = TRANSACTIONS, income = INCOME) =>
  incomeForMonth(month, income) - totalSpent(month, transactions);

// Share of income the household kept (saved on purpose + not yet spent), as a percentage.
export const keptRate = (month, transactions = TRANSACTIONS, income = INCOME) => {
  const inc = incomeForMonth(month, income);
  if (inc === 0) return 0;
  return ((inc - livingSpent(month, transactions)) / inc) * 100;
};

// One row per category: budget, spent, left, percent used and a status word.
export const budgetRows = (month, transactions = TRANSACTIONS, budgetMap = null) => {
  const budgets = budgetMap || BUDGETS[month] || {};
  const byCat = spentByCategory(month, transactions);
  return CATEGORIES.map((c) => {
    const budget = budgets[c.id] || 0;
    const spent = byCat[c.id] || 0;
    const pct = budget > 0 ? (spent / budget) * 100 : 0;
    return {
      category: c,
      budget,
      spent,
      left: budget - spent,
      pct,
      status: pct > 100 ? 'over' : pct >= 99.95 ? 'at limit' : pct >= 85 ? 'close' : 'on track',
    };
  });
};

export const spentByGroup = (month, transactions = TRANSACTIONS) => {
  const byCat = spentByCategory(month, transactions);
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const c of CATEGORIES) groups[c.group] += byCat[c.id] || 0;
  return groups;
};

// The 50/30/20 split for any income: what the rule suggests for needs, wants and savings.
export const ruleSplit = (income) => ({
  needs: income * 0.5,
  wants: income * 0.3,
  savings: income * 0.2,
});

export const billsMonthlyTotal = (bills = BILLS) => bills.reduce((sum, b) => sum + b.amount, 0);

export const billsYearlyTotal = (bills = BILLS) => billsMonthlyTotal(bills) * 12;

// Bills still to come in the book's current month, given the last day money moved (the 24th).
export const upcomingBills = (afterDay, bills = BILLS) =>
  bills.filter((b) => b.dueDay > afterDay).sort((a, b) => a.dueDay - b.dueDay);

export const goalProgress = (goal) => Math.min(100, (goal.saved / goal.target) * 100);

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Months of contributions still needed, and the calendar month the goal lands in.
export const goalEta = (goal, book) => {
  const remaining = goal.target - goal.saved;
  if (remaining <= 0) return { months: 0, label: 'Reached' };
  if (goal.monthly <= 0) return { months: Infinity, label: 'No monthly amount set' };
  const months = Math.ceil(remaining / goal.monthly);
  const idx = book.month - 1 + months;
  const label = `${MONTH_NAMES[idx % 12]} ${book.year + Math.floor(idx / 12)}`;
  return { months, label };
};

export const goalsSummary = (book, goals = GOALS) => ({
  totalSaved: goals.reduce((s, g) => s + g.saved, 0),
  totalTarget: goals.reduce((s, g) => s + g.target, 0),
  monthly: goals.reduce((s, g) => s + g.monthly, 0),
  reached: goals.filter((g) => goalProgress(g) >= 100).length,
});
