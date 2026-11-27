// App bootstrap: state, hash routing, and the nav shell.
// State lives in memory and is saved to localStorage when the browser
// allows it; a failure there (private mode, file://) is ignored and the
// in-memory state is used instead.

import { BILLS, BUDGETS, GOALS, HOUSEHOLD, TRANSACTIONS } from './data.js';
import {
  renderBills,
  renderBudgets,
  renderCalculator,
  renderDashboard,
  renderGoals,
  renderTransactions,
} from './pages.js';

const STORAGE_KEY = 'alvarez-budget-v1';

function loadState() {
  const base = {
    transactions: structuredClone(TRANSACTIONS),
    budgets: { ...BUDGETS },
    goals: structuredClone(GOALS),
    bills: structuredClone(BILLS),
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (Array.isArray(saved.transactions)) base.transactions = saved.transactions;
      if (saved.budgets) base.budgets = { ...BUDGETS, ...saved.budgets };
      if (Array.isArray(saved.goals)) base.goals = saved.goals;
      if (Array.isArray(saved.bills)) base.bills = saved.bills;
    }
  } catch {
    // Storage unavailable — keep the in-memory defaults.
  }
  base.save = () => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          transactions: base.transactions,
          budgets: base.budgets,
          goals: base.goals,
          bills: base.bills,
        }),
      );
    } catch {
      // Ignore storage failures.
    }
  };
  return base;
}

const state = loadState();

const ROUTES = [
  { hash: '#/', label: 'Dashboard', render: renderDashboard },
  { hash: '#/transactions', label: 'Transactions', render: renderTransactions },
  { hash: '#/budgets', label: 'Budgets', render: renderBudgets },
  { hash: '#/goals', label: 'Savings goals', render: renderGoals },
  { hash: '#/bills', label: 'Bills', render: renderBills },
  { hash: '#/calculator', label: 'Calculators', render: renderCalculator },
];

const root = document.querySelector('#page');
const nav = document.querySelector('#main-nav');

function currentRoute() {
  const h = window.location.hash || '#/';
  return ROUTES.find((r) => r.hash === h) || ROUTES[0];
}

function render() {
  const route = currentRoute();
  nav.querySelectorAll('a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === route.hash);
    if (a.getAttribute('href') === route.hash) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  route.render(root, state, render);
  window.scrollTo(0, 0);
}

nav.innerHTML = ROUTES.map(
  (r) => `<a href="${r.hash}">${r.label}</a>`,
).join('');
document.querySelector('#household-name').textContent = HOUSEHOLD.name;
document.querySelector('#household-sub').textContent = `${HOUSEHOLD.members} · ${HOUSEHOLD.month}`;
window.addEventListener('hashchange', render);
render();
