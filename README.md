[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/jooae24/household-budget-site-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/jooae24/household-budget-site-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DanaRumah — a household budget planner

A working budget planner for the Maharani household (two adults, two children, Arunika City): **AR 4,850 take-home pay a month, AR 3,980 spent in November 2026, AR 870 left** — five working pages, real figures, and tools that actually change the numbers.

An original static site for [make.fun's best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457). It runs in a desktop browser from its own files — no network, no build step, no account, nothing you type leaves your browser.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

## Pages

1. **Dashboard** — pay, spending, money left and savings at a glance; where-the-money-went donut, six-month spending bars, budget vs actual, latest spending, emergency-fund progress.
2. **Transactions** — every arun in and out for the month, with search and category filter.
3. **Budget planner** — budget vs actual per category, editable budgets, and the 50/30/20 rule against the real split.
4. **Savings goals** — emergency fund, family holiday, new motorbike, with a deposit-and-interest simulator that says exactly when each goal is reached.
5. **Reports** — six-month trend, biggest expenses, October vs November by category, and three things the numbers say.

## What works

- **Add a transaction** — date, description, category, amount, type; totals, charts and budgets update at once. Delete any expense.
- **Month selector (June–November 2026)** — dashboard, transactions, planner and reports all follow the chosen month.
- **Edit budgets** — change any category budget and the plan, over/under figures and 50/30/20 split update.
- **Goal simulator** — monthly-deposit and interest sliders redraw the growth chart and the months-to-target.
- **Contribute** — add AR 100 to any goal; the goal bar and the November savings total move together.
- **Search & filter** — transactions filter live by text and category.

## The site

- `app/` — the site as static files: `index.html`, `style.css`, `data.js` (household records), `charts.js` (hand-rolled SVG charts), `views.js` (five pages), `main.js` (hash router + controls).
- `screenshots/` — 4 real renders of the site's own code (see `shots.json`).
- `main.ts` — the entrypoint: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's library, unchanged.
