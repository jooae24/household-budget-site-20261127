// Router and controls for the DanaRumah budget site. Hash routes only, no network:
// #/ (dashboard), #/transactions, #/planner, #/goals, #/reports.
// State lives in memory for the session: transactions, budgets and goal balances
// all update live when the household adds, deletes or edits anything.

import { TRANSACTIONS, CATEGORIES, GOALS } from './data.js';
import { VIEWS } from './views.js';

const state = {
  month: '2026-11',
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  budgets: Object.fromEntries(CATEGORIES.map((c) => [c.name, c.budget])),
  goals: GOALS.map((g) => ({ ...g })),
  goalId: 'emergency',
  simMonthly: 750,
  simRate: 4,
  search: '',
  filterCat: 'All',
  nextId: 100,
};
const viewEl = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav a')];

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  return VIEWS[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  viewEl.innerHTML = VIEWS[route](state);
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + route));
  const names = { '/': 'Dashboard', '/transactions': 'Transactions', '/planner': 'Budget planner', '/goals': 'Savings goals', '/reports': 'Reports' };
  document.title = `${names[route]} — DanaRumah household budget`;
  window.scrollTo(0, 0);
  bindControls();
}

function bindControls() {
  const monthSelect = document.getElementById('month-select');
  if (monthSelect) {
    monthSelect.addEventListener('change', () => {
      state.month = monthSelect.value;
      render();
    });
  }

  const form = document.getElementById('add-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const date = document.getElementById('f-date').value;
      const desc = document.getElementById('f-desc').value.trim();
      const cat = document.getElementById('f-cat').value;
      const amount = Number(document.getElementById('f-amount').value);
      const type = document.getElementById('f-type').value;
      const msg = document.getElementById('add-msg');
      if (!date || !desc || !Number.isFinite(amount) || amount <= 0) {
        msg.textContent = 'Fill in a date, a description and an amount above AR 0.';
        return;
      }
      state.transactions.push({ id: state.nextId++, date, desc, cat, type, amount: Math.round(amount) });
      state.month = date.slice(0, 7);
      state.search = '';
      state.filterCat = 'All';
      render();
      const after = document.getElementById('add-msg');
      if (after) after.textContent = `Added: ${desc} — AR ${Math.round(amount)} (${cat}). Totals updated everywhere.`;
    });
  }

  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.transactions = state.transactions.filter((t) => t.id !== Number(btn.dataset.del));
      render();
    });
  });

  const search = document.getElementById('tx-search');
  if (search) {
    search.addEventListener('input', () => {
      state.search = search.value;
      const pos = search.selectionStart;
      render();
      const again = document.getElementById('tx-search');
      if (again) {
        again.focus();
        again.setSelectionRange(pos, pos);
      }
    });
  }
  const catFilter = document.getElementById('tx-cat');
  if (catFilter) {
    catFilter.addEventListener('change', () => {
      state.filterCat = catFilter.value;
      render();
    });
  }

  document.querySelectorAll('.budget-input').forEach((input) => {
    input.addEventListener('change', () => {
      const value = Math.max(0, Number(input.value) || 0);
      state.budgets[input.dataset.budget] = Math.round(value);
      render();
    });
  });

  document.querySelectorAll('[data-goal]').forEach((card) => {
    card.addEventListener('click', (ev) => {
      if (ev.target.closest('[data-contribute]')) return;
      state.goalId = card.dataset.goal;
      const goal = state.goals.find((g) => g.id === state.goalId);
      state.simMonthly = goal.monthly;
      render();
    });
  });
  document.querySelectorAll('[data-contribute]').forEach((btn) => {
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const goal = state.goals.find((g) => g.id === btn.dataset.contribute);
      goal.saved = Math.min(goal.target, goal.saved + 100);
      state.transactions.push({ id: state.nextId++, date: '2026-11-27', desc: `Extra to ${goal.name.toLowerCase()}`, cat: 'Savings', type: 'expense', amount: 100 });
      render();
    });
  });

  const simMonthly = document.getElementById('sim-monthly');
  if (simMonthly) {
    simMonthly.addEventListener('input', () => {
      state.simMonthly = Number(simMonthly.value);
      render();
    });
  }
  const simRate = document.getElementById('sim-rate');
  if (simRate) {
    simRate.addEventListener('input', () => {
      state.simRate = Number(simRate.value);
      render();
    });
  }
}

window.addEventListener('hashchange', render);
render();
