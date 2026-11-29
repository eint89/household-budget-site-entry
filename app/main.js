// Hearthbook entry point: a tiny hash router. Each route renders its page from the
// working state and binds that page's controls, so the address bar, the nav and the
// back button all agree with what is on screen.

import { state } from './state.js';
import {
  bindBudget, bindCommon, bindTransactions, budgetView, billsView, goalsView,
  overviewView, transactionsView,
} from './views.js';

const ROUTES = {
  '': { view: overviewView, bind: null },
  budget: { view: budgetView, bind: bindBudget },
  transactions: { view: transactionsView, bind: bindTransactions },
  bills: { view: billsView, bind: null },
  goals: { view: goalsView, bind: null },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return Object.prototype.hasOwnProperty.call(ROUTES, hash) ? hash : '';
}

function render(scrollTop = false) {
  const route = currentRoute();
  const { view, bind } = ROUTES[route];
  document.getElementById('app').innerHTML = view(state);
  document.querySelectorAll('.site-nav a').forEach((a) =>
    a.classList.toggle('active', a.dataset.route === route),
  );
  bindCommon(state, render);
  if (bind) bind(state, render);
  if (scrollTop) window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => render(true));
render(true);
