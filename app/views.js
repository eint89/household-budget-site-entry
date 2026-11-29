// Hearthbook pages: one renderer per page, each returning the page's HTML from the
// working state, plus the bind function that makes its controls do what they say.
// Every number on every page comes from money.js — a renderer never adds anything up
// itself beyond picking which computed figures to show.

import { BILLS, BOOK_MONTH, CATEGORIES, GOALS, HOUSEHOLD, MONTHS } from './data.js';
import {
  billsMonthlyTotal, billsYearlyTotal, budgetRows, categoryById, fmtDate, fmtMoney,
  fmtMoney0, goalEta, goalProgress, goalsSummary, incomeForMonth, keptRate, livingSpent,
  ruleSplit, savedAmount, spentByCategory, spentByGroup, totalSpent, unassigned, upcomingBills,
} from './money.js';
import { compareBars, donutChart } from './charts.js';

const monthLabel = (id) => (MONTHS.find((m) => m.id === id) || {}).label || id;
const pct1 = (n) => `${n.toFixed(1)}%`;

const progressBar = (pct, color, status) =>
  `<div class="bar ${status === 'over' ? 'bar-over' : ''}"><span style="width:${Math.min(100, pct).toFixed(1)}%;background:${status === 'over' ? '#b3402a' : color}"></span></div>`;

// ---------------------------------------------------------------- overview

export function overviewView(state) {
  const month = state.month;
  const tx = state.transactions;
  const income = incomeForMonth(month, state.income);
  const living = livingSpent(month, tx);
  const saved = savedAmount(month, tx);
  const left = unassigned(month, tx, state.income);
  const byCat = spentByCategory(month, tx);
  const segments = CATEGORIES
    .filter((c) => c.id !== 'savings' && byCat[c.id] > 0)
    .map((c) => ({ name: c.name, value: byCat[c.id], color: c.color }));
  const legend = segments
    .map((s) => `<li><span class="dot" style="background:${s.color}"></span>${s.name}<b>${fmtMoney(s.value)}</b><i>${pct1((s.value / living) * 100)}</i></li>`)
    .join('');
  const rows = budgetRows(month, tx, state.budgets[month])
    .map((r) => `<div class="snap-row"><span>${r.category.name}</span>${progressBar(r.pct, r.category.color, r.status)}<b>${fmtMoney0(r.spent)} of ${fmtMoney0(r.budget)}</b></div>`)
    .join('');
  const groups = ['needs', 'wants', 'savings'].map((g) => ({
    name: g[0].toUpperCase() + g.slice(1),
    a: spentByGroup('2026-10', tx)[g],
    b: spentByGroup('2026-11', tx)[g],
    bText: fmtMoney0(spentByGroup('2026-11', tx)[g]),
  }));
  const upcoming = upcomingBills(24)
    .map((b) => `<li><span class="due">Due ${b.dueDay}${ordinal(b.dueDay)}</span><span>${b.name}</span><b>${fmtMoney(b.amount)}</b></li>`)
    .join('');
  const recent = [...tx]
    .filter((t) => t.month === month)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 6)
    .map((t) => `<li><span>${fmtDate(t.date)}</span><span>${t.label}</span><b>${fmtMoney(t.amount)}</b></li>`)
    .join('');
  return `
  <section class="page-head">
    <h1>${monthLabel(month)} at a glance</h1>
    <p class="lede">${HOUSEHOLD.name} — ${HOUSEHOLD.members}. Every figure below is added up from the
    transactions themselves, so the cards, the chart and the budget bars always agree.</p>
    ${monthSwitcher(state)}
  </section>
  <section class="cards">
    <div class="card"><span>Money in</span><strong>${fmtMoney(income)}</strong><small>two salaries + one freelance invoice</small></div>
    <div class="card"><span>Spent on living</span><strong>${fmtMoney(living)}</strong><small>across ${segments.length} categories</small></div>
    <div class="card"><span>Saved on purpose</span><strong>${fmtMoney(saved)}</strong><small>emergency + holiday transfers</small></div>
    <div class="card"><span>Not yet assigned</span><strong>${fmtMoney(left)}</strong><small>kept rate ${pct1(keptRate(month, tx, state.income))} of income</small></div>
  </section>
  <section class="grid-2">
    <div class="panel">
      <h2>Where the living money went</h2>
      <div class="donut-wrap">${donutChart(segments, 'spent on living', fmtMoney0(living))}<ul class="legend">${legend}</ul></div>
    </div>
    <div class="panel">
      <h2>Budget snapshot</h2>
      ${rows}
      <p class="note">Groceries is over its line — the warehouse runs landed in the same month.
      The full planner, with room to move money between categories, is on the
      <a href="#/budget">Budget page</a>.</p>
    </div>
  </section>
  <section class="grid-2">
    <div class="panel">
      <h2>Last month vs this month</h2>
      ${compareBars(groups, 'October', 'November')}
      <p class="note">Needs rose with the first heating bill of the season; wants fell after
      October's anniversary dinner. Savings held its line both months.</p>
    </div>
    <div class="panel">
      <h2>Coming up &amp; just spent</h2>
      <h3 class="mini">Bills still due this month</h3>
      <ul class="plain-list">${upcoming}</ul>
      <h3 class="mini">Most recent spending</h3>
      <ul class="plain-list">${recent}</ul>
    </div>
  </section>
  <section class="panel prose">
    <h2>How this budget works</h2>
    <p><strong>Give every dollar a job before the month starts.</strong> The Millers set a limit per
    category on the Budget page, then spend against it. Transfers to savings leave on the 1st and
    the 15th — saving is a bill the house pays itself, not whatever survives the month.</p>
    <p><strong>The 50/30/20 guide.</strong> A common yardstick: about 50% of income on needs, 30% on
    wants, 20% to savings. This house runs heavier on needs (rent and childcare are what they are)
    and lighter on wants, which is how the kept rate stays above 30%. Try your own income in the
    splitter on the Budget page.</p>
    <p><strong>Smooth the spiky bills.</strong> Insurance and heating swing by month, so the house
    budgets their average, not their worst month — the Bills page shows the steady monthly total
    and what it adds up to over a year.</p>
  </section>`;
}

const ordinal = (d) => (d === 1 ? 'st' : d === 2 ? 'nd' : d === 3 ? 'rd' : 'th');

const monthSwitcher = (state) =>
  `<div class="switcher" role="group" aria-label="Choose month">${MONTHS.map(
    (m) => `<button type="button" data-month="${m.id}" class="${m.id === state.month ? 'active' : ''}">${m.label}</button>`,
  ).join('')}</div>`;

// ---------------------------------------------------------------- budget

export function budgetView(state) {
  const month = state.month;
  const tx = state.transactions;
  const rows = budgetRows(month, tx, state.budgets[month]);
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpentAll = totalSpent(month, tx);
  const income = state.ruleIncome ?? incomeForMonth(month, state.income);
  const split = ruleSplit(income);
  const actual = spentByGroup(month, tx);
  const body = rows
    .map((r) => `
    <tr>
      <td><span class="dot" style="background:${r.category.color}"></span>${r.category.name}</td>
      <td class="num"><input type="number" min="0" step="10" value="${r.budget}" data-budget="${r.category.id}" aria-label="Budget for ${r.category.name}"></td>
      <td class="num">${fmtMoney(r.spent)}</td>
      <td class="grow">${progressBar(r.pct, r.category.color, r.status)}</td>
      <td class="num ${r.left < 0 ? 'neg' : ''}">${fmtMoney(r.left)}</td>
      <td><span class="pill pill-${r.status.replace(' ', '-')}">${r.status}</span></td>
    </tr>`)
    .join('');
  return `
  <section class="page-head">
    <h1>The ${monthLabel(month)} budget</h1>
    <p class="lede">Limits the house set for itself, against what actually left the account.
    Change any limit and the totals, bars and statuses below rework themselves.</p>
    ${monthSwitcher(state)}
  </section>
  <section class="panel">
    <table class="budget-table">
      <thead><tr><th>Category</th><th class="num">Budget</th><th class="num">Spent</th><th>Used</th><th class="num">Left</th><th>Status</th></tr></thead>
      <tbody>${body}</tbody>
      <tfoot><tr><td>All categories</td><td class="num">${fmtMoney(totalBudget)}</td><td class="num">${fmtMoney(totalSpentAll)}</td><td></td><td class="num">${fmtMoney(totalBudget - totalSpentAll)}</td><td></td></tr></tfoot>
    </table>
    <p class="note">One line is red on purpose: groceries ran ${fmtMoney(rows.find((r) => r.category.id === 'groceries').spent - rows.find((r) => r.category.id === 'groceries').budget)}
    over after two warehouse runs in one month. The house covers it from the unassigned money on the
    Overview instead of borrowing from savings — that is what the unassigned pile is for.</p>
  </section>
  <section class="panel">
    <h2>The 50/30/20 splitter</h2>
    <p>Type a monthly take-home income and the rule splits it three ways. Underneath, this
    household's real ${monthLabel(month)} split, for comparison.</p>
    <label class="income-input">Monthly income <input type="number" id="rule-income" min="0" step="50" value="${income}"></label>
    <div class="split-cards">
      <div class="split"><span>Needs · 50%</span><strong>${fmtMoney(split.needs)}</strong><small>this house: ${fmtMoney(actual.needs)}</small></div>
      <div class="split"><span>Wants · 30%</span><strong>${fmtMoney(split.wants)}</strong><small>this house: ${fmtMoney(actual.wants)}</small></div>
      <div class="split"><span>Savings · 20%</span><strong>${fmtMoney(split.savings)}</strong><small>this house: ${fmtMoney(actual.savings)}</small></div>
    </div>
  </section>`;
}

// ---------------------------------------------------------------- transactions

export function transactionsView(state) {
  const month = state.month;
  const all = state.transactions
    .filter((t) => t.month === month)
    .sort((a, b) => b.date.localeCompare(a.date));
  const filtered = all.filter(
    (t) =>
      (state.txCategory === 'all' || t.category === state.txCategory) &&
      t.label.toLowerCase().includes(state.txSearch.toLowerCase()),
  );
  const total = filtered.reduce((s, t) => s + t.amount, 0);
  const chips = [{ id: 'all', name: 'All' }, ...CATEGORIES]
    .map((c) => `<button type="button" data-chip="${c.id}" class="${state.txCategory === c.id ? 'active' : ''}">${c.name}</button>`)
    .join('');
  const rowsHtml = filtered
    .map((t) => `<tr><td>${fmtDate(t.date)}</td><td>${t.label}</td><td>${categoryById(t.category).name}</td><td class="num">${fmtMoney(t.amount)}</td></tr>`)
    .join('');
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join('');
  return `
  <section class="page-head">
    <h1>Transactions — ${monthLabel(month)}</h1>
    <p class="lede">Every payment in or out of the house account this month, newest first.
    Filter by category, search by name, or add one the bank feed missed — the totals and the
    Overview update with it.</p>
    ${monthSwitcher(state)}
  </section>
  <section class="panel">
    <div class="chips">${chips}</div>
    <div class="tx-tools">
      <input type="search" id="tx-search" placeholder="Search — try “market”" value="${state.txSearch}" aria-label="Search transactions">
      <span class="tx-total">${filtered.length} shown · <b>${fmtMoney(total)}</b></span>
    </div>
    <table class="tx-table">
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${rowsHtml || '<tr><td colspan="4">Nothing matches that filter this month.</td></tr>'}</tbody>
    </table>
  </section>
  <section class="panel">
    <h2>Add a transaction</h2>
    <form id="tx-form" class="tx-form">
      <label>Date <input type="date" name="date" required value="${month}-24"></label>
      <label>What <input type="text" name="label" required placeholder="e.g. Hardware store — light bulbs"></label>
      <label>Category <select name="category">${options}</select></label>
      <label>Amount <input type="number" name="amount" min="0.01" step="0.01" required placeholder="0.00"></label>
      <button type="submit">Add to ${monthLabel(month)}</button>
    </form>
  </section>`;
}

// ---------------------------------------------------------------- bills

export function billsView(state) {
  const rowsHtml = BILLS.map(
    (b) => `<tr><td>${b.name}</td><td>${categoryById(b.category).name}</td><td class="num">${b.dueDay}${ordinal(b.dueDay)}</td><td class="num">${fmtMoney(b.amount)}</td><td>${b.autopay ? 'Autopay' : 'Paid by hand'}</td></tr>`,
  ).join('');
  return `
  <section class="page-head">
    <h1>Bills &amp; the standing schedule</h1>
    <p class="lede">The charges that arrive whether the month was careful or not. Knowing the
    fixed floor is what makes the rest of the budget honest.</p>
  </section>
  <section class="cards">
    <div class="card"><span>Fixed bills a month</span><strong>${fmtMoney(billsMonthlyTotal())}</strong><small>${BILLS.length} standing charges</small></div>
    <div class="card"><span>Fixed bills a year</span><strong>${fmtMoney(billsYearlyTotal())}</strong><small>the same schedule, twelve times</small></div>
    <div class="card"><span>On autopay</span><strong>${BILLS.filter((b) => b.autopay).length} of ${BILLS.length}</strong><small>water is paid by hand — it gets read first</small></div>
  </section>
  <section class="panel">
    <table class="tx-table">
      <thead><tr><th>Bill</th><th>Category</th><th class="num">Due</th><th class="num">Amount</th><th>How it is paid</th></tr></thead>
      <tbody>${rowsHtml}</tbody>
      <tfoot><tr><td colspan="3">Total</td><td class="num">${fmtMoney(billsMonthlyTotal())}</td><td></td></tr></tfoot>
    </table>
    <p class="note">The electric and heating lines are the household's averages, not their worst
    months: December's heating bill will beat the average, and the quieter spring months pay it
    back. Budgeting the average keeps the plan steady instead of lurching bill to bill.</p>
  </section>`;
}

// ---------------------------------------------------------------- goals

export function goalsView(state) {
  const summary = goalsSummary(BOOK_MONTH);
  const cards = GOALS.map((g) => {
    const pct = goalProgress(g);
    const eta = goalEta(g, BOOK_MONTH);
    return `
    <article class="goal">
      <h3>${g.name}</h3>
      <p class="goal-note">${g.note}</p>
      ${progressBar(pct, '#38618c', pct >= 100 ? 'done' : '')}
      <div class="goal-figures">
        <span><b>${fmtMoney(g.saved)}</b> saved of ${fmtMoney(g.target)}</span>
        <span>${pct.toFixed(0)}%</span>
      </div>
      <p class="goal-eta">${eta.months === 0 ? 'Goal reached — money moved to the next goal on the list.' : `At ${fmtMoney(g.monthly)} a month it lands in <b>${eta.label}</b> (${eta.months} more ${eta.months === 1 ? 'payment' : 'payments'}).`}</p>
    </article>`;
  }).join('');
  return `
  <section class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">Four pots, each with a job. The finish month on every card is counted from
    what is saved and what goes in monthly — raise the monthly amount and the date moves.</p>
  </section>
  <section class="cards">
    <div class="card"><span>Saved across goals</span><strong>${fmtMoney(summary.totalSaved)}</strong><small>of ${fmtMoney(summary.totalTarget)} targeted</small></div>
    <div class="card"><span>Going in monthly</span><strong>${fmtMoney(summary.monthly)}</strong><small>across ${GOALS.length} goals</small></div>
    <div class="card"><span>Goals reached</span><strong>${summary.reached} of ${GOALS.length}</strong><small>the sofa, October's casualty, is replaced</small></div>
  </section>
  <section class="goal-grid">${cards}</section>
  <section class="panel prose">
    <h2>Why the emergency fund comes first</h2>
    <p>Every plan in this book leans on the emergency fund: it is what lets a dentist copay or a
    dead car battery stay a line in a table instead of a debt. The house fills it to six months of
    essentials before the fun goals get a raise — the holiday trip's monthly amount only goes up
    once the fund is full.</p>
  </section>`;
}

// ---------------------------------------------------------------- bindings

export function bindCommon(state, rerender) {
  document.querySelectorAll('[data-month]').forEach((btn) =>
    btn.addEventListener('click', () => {
      state.month = btn.dataset.month;
      rerender();
    }),
  );
}

export function bindBudget(state, rerender) {
  document.querySelectorAll('[data-budget]').forEach((input) =>
    input.addEventListener('change', () => {
      const value = Math.max(0, Number(input.value) || 0);
      state.budgets[state.month][input.dataset.budget] = value;
      rerender();
    }),
  );
  const rule = document.getElementById('rule-income');
  if (rule)
    rule.addEventListener('change', () => {
      state.ruleIncome = Math.max(0, Number(rule.value) || 0);
      rerender();
    });
}

export function bindTransactions(state, rerender) {
  document.querySelectorAll('[data-chip]').forEach((chip) =>
    chip.addEventListener('click', () => {
      state.txCategory = chip.dataset.chip;
      rerender();
    }),
  );
  const search = document.getElementById('tx-search');
  if (search)
    search.addEventListener('input', () => {
      state.txSearch = search.value;
      rerender();
      const el = document.getElementById('tx-search');
      el.focus();
      el.setSelectionRange(el.value.length, el.value.length);
    });
  const form = document.getElementById('tx-form');
  if (form)
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const fd = new FormData(form);
      const amount = Number(fd.get('amount'));
      if (!amount || amount <= 0) return;
      state.transactions.push({
        month: state.month,
        date: String(fd.get('date')),
        label: String(fd.get('label')),
        category: String(fd.get('category')),
        amount,
      });
      rerender();
    });
}
