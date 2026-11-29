// Hearthbook working state: the page the reader is on reads from here. Transactions and
// budgets start as copies of the data.js inputs so the tools on the pages (add a
// transaction, edit a budget) can change the working copy without touching the record.

import { BUDGETS, INCOME, TRANSACTIONS } from './data.js';

export const state = {
  month: '2026-11',
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  income: INCOME.map((r) => ({ ...r })),
  budgets: JSON.parse(JSON.stringify(BUDGETS)),
  txCategory: 'all',
  txSearch: '',
  ruleIncome: null, // null = use the selected month's real income in the 50/30/20 tool
};
