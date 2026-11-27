// Page renderers for the DanaRumah household budget site. Each view is a pure
// function of the shared state and the data tables; main.js wires up the controls.

import { HOUSEHOLD, MONTHS, CATEGORIES, TRANSACTIONS, GOALS, RULE_503020, NEEDS_CATS, WANTS_CATS, monthTotals, categoryTotals, monthsToGoal, goalGrowth } from './data.js';
import { fmt, donutChart, barChart, growthChart } from './charts.js';

function money(n) {
  return 'AR ' + fmt(n);
}

function kpiCard(label, value, sub, tone) {
  return `<div class="kpi${tone ? ' ' + tone : ''}"><span class="kpi-label">${label}</span><span class="kpi-value">${value}</span><span class="kpi-sub">${sub}</span></div>`;
}

function monthSelect(month) {
  const opts = MONTHS.map((m) => `<option value="${m.key}"${m.key === month ? ' selected' : ''}>${m.label}</option>`).join('');
  return `<label class="month-pick">Month <select id="month-select" aria-label="Choose month">${opts}</select></label>`;
}

function catRow(cat, spent) {
  const pct = cat.budget > 0 ? Math.round((spent / cat.budget) * 100) : 0;
  const over = cat.budget > 0 && spent > cat.budget;
  const barPct = cat.budget > 0 ? Math.min(100, pct) : 0;
  return `<tr><td><span class="dot" style="background:${cat.colour}"></span>${cat.name}</td>
    <td class="num">${money(spent)}</td><td class="num">${cat.budget > 0 ? money(cat.budget) : '—'}</td>
    <td class="num ${over ? 'over' : ''}">${cat.budget > 0 ? pct + '%' : '—'}</td>
    <td><span class="bar-track"><span class="bar-fill" style="width:${barPct}%;background:${over ? '#b91c1c' : cat.colour}"></span></span></td></tr>`;
}

export function renderDashboard(state) {
  const m = state.month;
  const label = MONTHS.find((x) => x.key === m).label;
  const t = monthTotals(m, state.transactions);
  const cats = categoryTotals(m, state.transactions);
  const donut = donutChart({ parts: CATEGORIES.filter((c) => c.name !== 'Savings' && cats[c.name] > 0).map((c) => ({ value: cats[c.name], colour: c.colour })), centreLabel: 'Spent in ' + label.split(' ')[0], centreValue: money(t.spent) });
  const legend = CATEGORIES.filter((c) => c.name !== 'Savings' && cats[c.name] > 0).map((c) => `<li><span class="dot" style="background:${c.colour}"></span>${c.name} — ${money(cats[c.name])}</li>`).join('');
  const trend = barChart({ labels: MONTHS.map((x) => x.label.split(' ')[0]), values: MONTHS.map((x) => x.spent), colour: '#0f766e', title: 'Spending June–November 2026', decimals: 0 });
  const budgetRows = CATEGORIES.filter((c) => c.budget > 0).map((c) => catRow(c, cats[c.name])).join('');
  const recent = [...state.transactions].filter((x) => x.date.startsWith(m) && x.type === 'expense').sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
    .map((x) => `<li><span>${x.date.slice(5)} · ${x.desc}</span><strong>−${money(x.amount)}</strong></li>`).join('');
  const goal = GOALS[0];
  const goalPct = Math.round((goal.saved / goal.target) * 100);
  return `
  <section class="hero"><div><h1>${label}: AR ${fmt(t.left)} left</h1>
  <p class="lede">${HOUSEHOLD.name} — ${HOUSEHOLD.members}. Take-home pay ${money(HOUSEHOLD.income)} a month; ${money(t.spent)} spent so far in ${label.toLowerCase()}, ${money(t.left)} still in the account.</p></div>${monthSelect(m)}</section>
  <div class="kpi-grid">
    ${kpiCard('Take-home pay', money(t.income), 'Rani ' + money(2900) + ' · Budi ' + money(1950), '')}
    ${kpiCard('Spent', money(t.spent), t.count + ' transactions in ' + label.split(' ')[0], '')}
    ${kpiCard('Left to spend', money(t.left), 'of ' + money(t.income) + ' income', t.left < 0 ? 'bad' : 'good')}
    ${kpiCard('Already saved', money(cats.Savings || 0), 'emergency fund, 1 November', 'good')}
  </div>
  <div class="grid-2">
    <article class="card"><h2>Where the money went — ${label}</h2><div class="donut-wrap">${donut}<ul class="legend">${legend}</ul></div></article>
    <article class="card"><h2>Spending, June–November 2026</h2>${trend}<p>November is the cheapest month so far: ${money(3980)} to 26 November, against ${money(4390)} in September, the dearest.</p></article>
  </div>
  <div class="grid-2">
    <article class="card"><h2>Budget vs actual — ${label}</h2>
      <table class="tbl"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget</th><th class="num">Used</th><th></th></tr></thead><tbody>${budgetRows}</tbody></table>
      <p><a class="more" href="#/planner">Change the budgets →</a></p></article>
    <article class="card"><h2>Latest spending</h2><ul class="recent">${recent}</ul>
      <p><a class="more" href="#/transactions">All transactions →</a></p>
      <h2 class="goal-head">Emergency fund: ${goalPct}% there</h2>
      <div class="goal-bar"><span style="width:${goalPct}%"></span></div>
      <p>${money(goal.saved)} of ${money(goal.target)} — ${money(goal.target - goal.saved)} to go at ${money(goal.monthly)} a month.</p>
      <p><a class="more" href="#/goals">Savings goals →</a></p></article>
  </div>`;
}

export function renderTransactions(state) {
  const m = state.month;
  const label = MONTHS.find((x) => x.key === m).label;
  const q = (state.search || '').toLowerCase();
  const cat = state.filterCat || 'All';
  let list = state.transactions.filter((x) => x.date.startsWith(m));
  if (cat !== 'All') list = list.filter((x) => x.cat === cat);
  if (q) list = list.filter((x) => x.desc.toLowerCase().includes(q) || x.cat.toLowerCase().includes(q));
  list = [...list].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  const rows = list.map((x) => `<tr><td>${x.date}</td><td>${x.desc}</td><td><span class="dot" style="background:${(CATEGORIES.find((c) => c.name === x.cat) || { colour: '#64748b' }).colour}"></span>${x.cat}</td><td class="num ${x.type}">${x.type === 'income' ? '+' : '−'}${money(x.amount)}</td><td>${x.type === 'expense' ? `<button class="del" data-del="${x.id}" aria-label="Delete ${x.desc}">Delete</button>` : ''}</td></tr>`).join('');
  const catOpts = ['All', ...CATEGORIES.map((c) => c.name), 'Income'].map((c) => `<option${c === cat ? ' selected' : ''}>${c}</option>`).join('');
  return `
  <header class="page-head"><div><h1>Transactions</h1><p class="lede">Every arun in and out for ${label}. Add one below — the totals, charts and budgets update at once. Delete any expense with its Delete button.</p></div>${monthSelect(m)}</header>
  <article class="card"><h2>Add a transaction</h2>
    <form id="add-form" class="add-form">
      <label>Date <input type="date" id="f-date" value="2026-11-27" required></label>
      <label>Description <input type="text" id="f-desc" placeholder="e.g. Weekly market" maxlength="60" required></label>
      <label>Category <select id="f-cat">${CATEGORIES.filter((c) => c.name !== 'Income').map((c) => `<option>${c.name}</option>`).join('')}</select></label>
      <label>Amount (AR) <input type="number" id="f-amount" min="1" max="100000" step="1" placeholder="120" required></label>
      <label>Type <select id="f-type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <button type="submit" class="btn">Add transaction</button>
    </form><p id="add-msg" class="form-msg" role="status"></p></article>
  <article class="card"><div class="card-top"><h2>${list.length} transactions — ${label}</h2>
    <div class="filters"><input id="tx-search" type="search" placeholder="Search transactions…" value="${state.search || ''}" aria-label="Search transactions">
    <select id="tx-cat" aria-label="Filter by category">${catOpts}</select></div></div>
    <table class="tbl"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>${rows || '<tr><td colspan="5" class="empty">No transactions match. Clear the search or pick another category.</td></tr>'}</tbody></table></article>`;
}

export function renderPlanner(state) {
  const m = state.month;
  const label = MONTHS.find((x) => x.key === m).label;
  const t = monthTotals(m, state.transactions);
  const cats = categoryTotals(m, state.transactions);
  const budgets = state.budgets;
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  const rows = CATEGORIES.filter((c) => c.name !== 'Other').map((c) => {
    const spent = cats[c.name] || 0;
    const b = budgets[c.name];
    const pct = b > 0 ? Math.round((spent / b) * 100) : 0;
    const over = b > 0 && spent > b;
    return `<tr><td><span class="dot" style="background:${c.colour}"></span>${c.name}</td>
      <td class="num">${money(spent)}</td>
      <td><input class="budget-input" type="number" min="0" max="100000" step="10" value="${b}" data-budget="${c.name}" aria-label="Budget for ${c.name}"></td>
      <td class="num ${over ? 'over' : ''}">${b > 0 ? pct + '%' : '—'}</td>
      <td class="num ${spent - b > 0 ? 'over' : ''}">${spent - b > 0 ? '+' : ''}${money(spent - b)}</td>
      <td><span class="bar-track"><span class="bar-fill" style="width:${Math.min(100, pct)}%;background:${over ? '#b91c1c' : c.colour}"></span></span></td></tr>`;
  }).join('');
  const needs = NEEDS_CATS.reduce((a, c) => a + (cats[c] || 0), 0);
  const wants = WANTS_CATS.reduce((a, c) => a + (cats[c] || 0), 0);
  const savings = cats.Savings || 0;
  const ruleRow = (name, actual, rule) => {
    const actualPct = Math.round((actual / t.income) * 100);
    const diff = actualPct - rule;
    return `<tr><td>${name}</td><td class="num">${money(actual)}</td><td class="num">${actualPct}%</td><td class="num">${rule}%</td><td class="${diff > 0 ? 'over' : 'good'}">${diff > 0 ? '+' : ''}${diff} pts</td></tr>`;
  };
  return `
  <header class="page-head"><div><h1>Budget planner</h1><p class="lede">The plan for ${label}: ${money(totalBudget)} budgeted against ${money(t.income)} of pay. Change any budget amount and the plan updates — Education is already ${money((cats.Education || 0) - budgets.Education)} over, because term-2 school fees landed on 5 November.</p></div>${monthSelect(m)}</header>
  <div class="kpi-grid">
    ${kpiCard('Income', money(t.income), 'take-home pay', '')}
    ${kpiCard('Budgeted', money(totalBudget), 'across 9 categories', '')}
    ${kpiCard('Spent', money(t.spent), 'to 26 November', '')}
    ${kpiCard('Unbudgeted', money(t.income - totalBudget), 'pay not assigned to a category', t.income - totalBudget >= 0 ? 'good' : 'bad')}
  </div>
  <article class="card"><h2>Budgets — ${label} (edit any amount)</h2>
    <table class="tbl"><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Budget (AR)</th><th class="num">Used</th><th class="num">Over / under</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    <p class="hint">Budgets are saved for this session. Set a category to 0 to stop tracking it.</p></article>
  <article class="card"><h2>The 50/30/20 rule — how ${label} actually splits</h2>
    <table class="tbl"><thead><tr><th>Bucket</th><th class="num">Spent</th><th class="num">Actual</th><th class="num">Rule</th><th class="num">Difference</th></tr></thead><tbody>
    ${ruleRow('Needs — housing, food, transport, utilities, education, health', needs, RULE_503020.needs)}
    ${ruleRow('Wants — leisure, clothing, other', wants, RULE_503020.wants)}
    ${ruleRow('Savings', savings, RULE_503020.savings)}
    </tbody></table>
    <p>Needs run ${Math.round((needs / t.income) * 100)}% of pay, above the 50% rule — rent alone is ${money(1200)}. The fix the family chose: keep wants tight (${money(wants)} this month) so savings still hits ${Math.round((savings / t.income) * 100)}%.</p></article>`;
}

export function renderGoals(state) {
  const g = state.goals.find((x) => x.id === state.goalId) || state.goals[0];
  const months = monthsToGoal(g.target, g.saved, state.simMonthly, state.simRate);
  const horizon = months === null ? 60 : Math.min(60, Math.max(1, months));
  const points = goalGrowth(g.target, g.saved, state.simMonthly, state.simRate, horizon);
  const chart = growthChart({ values: points, target: g.target, title: 'Balance growth for ' + g.name });
  const cards = state.goals.map((goal) => {
    const pct = Math.round((goal.saved / goal.target) * 100);
    return `<article class="card goal-card ${goal.id === g.id ? 'selected' : ''}" data-goal="${goal.id}">
      <h2>${goal.name}</h2><div class="goal-bar"><span style="width:${pct}%"></span></div>
      <p><strong>${money(goal.saved)}</strong> of ${money(goal.target)} · ${pct}% · ${money(goal.target - goal.saved)} to go</p>
      <p class="muted">${goal.note}</p>
      <p><button class="btn small" data-contribute="${goal.id}">Add ${money(100)} now</button></p></article>`;
  }).join('');
  return `
  <header class="page-head"><div><h1>Savings goals</h1><p class="lede">Three goals, ${money(state.goals.reduce((a, x) => a + x.saved, 0))} saved between them. Pick a goal, set a monthly deposit, and see exactly when it is reached.</p></div></header>
  <div class="grid-3">${cards}</div>
  <article class="card"><h2>Simulator — ${g.name}</h2>
    <div class="sim-grid">
      <div>
        <label class="sim-label">Monthly deposit: <strong id="sim-monthly-out">${money(state.simMonthly)}</strong>
          <input type="range" id="sim-monthly" min="50" max="1500" step="50" value="${state.simMonthly}"></label>
        <label class="sim-label">Annual interest: <strong id="sim-rate-out">${fmt(state.simRate, 1)}%</strong>
          <input type="range" id="sim-rate" min="0" max="8" step="0.5" value="${state.simRate}"></label>
        <p class="sim-result">At ${money(state.simMonthly)} a month and ${fmt(state.simRate, 1)}% interest, the ${money(g.target)} target is reached in <strong>${months === null ? 'over 5 years' : months + ' months'}</strong>${months !== null && months > 0 ? ` — ${new Date(2026, 10 + months, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}` : ''}.</p>
        <p class="muted">Starting from ${money(g.saved)} saved. Interest compounds monthly; deposits are added at each month's end.</p>
      </div>
      <div>${chart}</div>
    </div></article>`;
}

export function renderReports(state) {
  const m = state.month;
  const label = MONTHS.find((x) => x.key === m).label;
  const cats = categoryTotals(m, state.transactions);
  const prev = categoryTotals('2026-10', state.transactions);
  const cmpRows = CATEGORIES.filter((c) => c.name !== 'Income').map((c) => {
    const now = cats[c.name] || 0;
    const then = prev[c.name] || 0;
    const diff = then === 0 ? null : Math.round(((now - then) / then) * 100);
    return `<tr><td><span class="dot" style="background:${c.colour}"></span>${c.name}</td><td class="num">${money(then)}</td><td class="num">${money(now)}</td><td class="num ${diff !== null && diff > 0 ? 'over' : 'good'}">${diff === null ? '—' : (diff > 0 ? '+' : '') + diff + '%'}</td></tr>`;
  }).join('');
  const top = [...state.transactions].filter((x) => x.date.startsWith(m) && x.type === 'expense').sort((a, b) => b.amount - a.amount).slice(0, 5)
    .map((x, i) => `<li><span>${i + 1}. ${x.desc} <em>(${x.date})</em></span><strong>${money(x.amount)}</strong></li>`).join('');
  const trend = barChart({ labels: MONTHS.map((x) => x.label.split(' ')[0]), values: MONTHS.map((x) => x.spent), colours: MONTHS.map((x) => x.key === m ? '#b45309' : '#0f766e'), title: 'Monthly spending June–November 2026' });
  return `
  <header class="page-head"><div><h1>Reports</h1><p class="lede">Six months of the Maharani household, and ${label} against October. The story: spending is down ${money(4215 - 3980)} on October, mostly because school fees are paid and the motorbike service is done.</p></div>${monthSelect(m)}</header>
  <div class="grid-2">
    <article class="card"><h2>Spending by month (AR)</h2>${trend}<p>September was the dearest month (${money(4390)}): school uniforms and a wedding gift. November, at ${money(3980)}, is the cheapest.</p></article>
    <article class="card"><h2>Biggest single expenses — ${label}</h2><ol class="top-list">${top}</ol>
      <p>Rent is the biggest single outgoing every month. After rent, school fees (${money(380)}) lead November.</p></article>
  </div>
  <article class="card"><h2>October vs ${label}, by category</h2>
    <table class="tbl"><thead><tr><th>Category</th><th class="num">October</th><th class="num">${label}</th><th class="num">Change</th></tr></thead><tbody>${cmpRows}</tbody></table>
    <p>Education jumped: term-2 fees (${money(380)}) plus books (${money(64)}). Transport fell by almost half once the motorbike service (${money(210)}) was out of the way.</p></article>
  <article class="card"><h2>Three things the numbers say</h2>
    <ol class="tips">
      <li><strong>Food is under control.</strong> ${money(cats.Food || 0)} against a ${money(950)} budget — the weekly market beats the supermarket by about ${money(120)} a month.</li>
      <li><strong>Education needs a bigger budget.</strong> Term fees land twice a year; ${money(380)} a month is not enough in fee months. Budget ${money(450)} and bank the spare in other months.</li>
      <li><strong>The emergency fund is on track.</strong> ${money(5400)} of ${money(9000)}; five more months at ${money(750)} finishes it, in April 2027.</li>
    </ol></article>`;
}

export const VIEWS = {
  '/': renderDashboard,
  '/transactions': renderTransactions,
  '/planner': renderPlanner,
  '/goals': renderGoals,
  '/reports': renderReports,
};
