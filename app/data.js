// DanaRumah — household budget data for the Maharani household: two adults and
// two children in Arunika City. Take-home pay AR 4,850 a month (Rani AR 2,900,
// Budi AR 1,950). All figures in arun (AR), November 2026 unless stated.

export const HOUSEHOLD = {
  name: 'The Maharani household',
  members: 'Rani & Budi, with two children (9 and 6)',
  place: 'Arunika City',
  income: 4850,
  earners: [
    { who: 'Rani — teacher', pay: 2900 },
    { who: 'Budi — delivery driver', pay: 1950 },
  ],
};

export const MONTHS = [
  { key: '2026-06', label: 'June 2026', income: 4850, spent: 4120 },
  { key: '2026-07', label: 'July 2026', income: 4850, spent: 4280 },
  { key: '2026-08', label: 'August 2026', income: 4850, spent: 4050 },
  { key: '2026-09', label: 'September 2026', income: 4850, spent: 4390 },
  { key: '2026-10', label: 'October 2026', income: 4850, spent: 4215 },
  { key: '2026-11', label: 'November 2026', income: 4850, spent: 3980 },
];

export const CATEGORIES = [
  { name: 'Housing', budget: 1200, colour: '#0f766e' },
  { name: 'Food', budget: 950, colour: '#b45309' },
  { name: 'Transport', budget: 420, colour: '#1d4ed8' },
  { name: 'Utilities', budget: 310, colour: '#7c3aed' },
  { name: 'Education', budget: 380, colour: '#be185d' },
  { name: 'Health', budget: 180, colour: '#b91c1c' },
  { name: 'Leisure', budget: 220, colour: '#4d7c0f' },
  { name: 'Clothing', budget: 120, colour: '#0e7490' },
  { name: 'Savings', budget: 750, colour: '#15803d' },
  { name: 'Other', budget: 0, colour: '#64748b' },
];

// Transactions. November is the live month (to 26 November); October is complete.
export const TRANSACTIONS = [
  // November 2026 income
  { id: 1, date: '2026-11-01', desc: 'Rani — salary', cat: 'Income', type: 'income', amount: 2900 },
  { id: 2, date: '2026-11-01', desc: 'Budi — salary', cat: 'Income', type: 'income', amount: 1950 },
  // November 2026 spending
  { id: 3, date: '2026-11-01', desc: 'Rent — November', cat: 'Housing', type: 'expense', amount: 1200 },
  { id: 4, date: '2026-11-01', desc: 'To emergency fund', cat: 'Savings', type: 'expense', amount: 750 },
  { id: 5, date: '2026-11-02', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 145 },
  { id: 6, date: '2026-11-03', desc: 'Electricity bill', cat: 'Utilities', type: 'expense', amount: 118 },
  { id: 7, date: '2026-11-04', desc: 'Bus passes — monthly', cat: 'Transport', type: 'expense', amount: 96 },
  { id: 8, date: '2026-11-05', desc: 'School fees — term 2', cat: 'Education', type: 'expense', amount: 380 },
  { id: 9, date: '2026-11-07', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 132 },
  { id: 10, date: '2026-11-08', desc: 'Water bill', cat: 'Utilities', type: 'expense', amount: 64 },
  { id: 11, date: '2026-11-09', desc: 'Petrol', cat: 'Transport', type: 'expense', amount: 78 },
  { id: 12, date: '2026-11-10', desc: 'Pharmacy — cough medicine', cat: 'Health', type: 'expense', amount: 46 },
  { id: 13, date: '2026-11-12', desc: 'Internet — monthly', cat: 'Utilities', type: 'expense', amount: 72 },
  { id: 14, date: '2026-11-14', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 158 },
  { id: 15, date: '2026-11-15', desc: 'Cinema + dinner out', cat: 'Leisure', type: 'expense', amount: 85 },
  { id: 16, date: '2026-11-16', desc: 'School books', cat: 'Education', type: 'expense', amount: 64 },
  { id: 17, date: '2026-11-18', desc: 'Petrol', cat: 'Transport', type: 'expense', amount: 71 },
  { id: 18, date: '2026-11-19', desc: 'Dentist check-up', cat: 'Health', type: 'expense', amount: 90 },
  { id: 19, date: '2026-11-21', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 141 },
  { id: 20, date: '2026-11-22', desc: 'New shoes — kids', cat: 'Clothing', type: 'expense', amount: 118 },
  { id: 21, date: '2026-11-23', desc: 'Mobile top-ups', cat: 'Utilities', type: 'expense', amount: 56 },
  { id: 22, date: '2026-11-24', desc: 'Takeaway dinner', cat: 'Food', type: 'expense', amount: 62 },
  { id: 23, date: '2026-11-25', desc: 'Streaming subscription', cat: 'Leisure', type: 'expense', amount: 24 },
  { id: 24, date: '2026-11-26', desc: 'Gift for grandmother', cat: 'Other', type: 'expense', amount: 30 },
  // October 2026
  { id: 25, date: '2026-10-01', desc: 'Rani — salary', cat: 'Income', type: 'income', amount: 2900 },
  { id: 26, date: '2026-10-01', desc: 'Budi — salary', cat: 'Income', type: 'income', amount: 1950 },
  { id: 27, date: '2026-10-01', desc: 'Rent — October', cat: 'Housing', type: 'expense', amount: 1200 },
  { id: 28, date: '2026-10-01', desc: 'To emergency fund', cat: 'Savings', type: 'expense', amount: 750 },
  { id: 29, date: '2026-10-03', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 138 },
  { id: 30, date: '2026-10-05', desc: 'Electricity bill', cat: 'Utilities', type: 'expense', amount: 121 },
  { id: 31, date: '2026-10-06', desc: 'Motorbike service', cat: 'Transport', type: 'expense', amount: 210 },
  { id: 32, date: '2026-10-08', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 152 },
  { id: 33, date: '2026-10-10', desc: 'Clinic visit — flu', cat: 'Health', type: 'expense', amount: 180 },
  { id: 48, date: '2026-10-11', desc: 'Dinner with family', cat: 'Leisure', type: 'expense', amount: 110 },
  { id: 49, date: '2026-10-13', desc: 'New tyres — motorbike', cat: 'Transport', type: 'expense', amount: 130 },
  { id: 34, date: '2026-10-12', desc: 'Internet — monthly', cat: 'Utilities', type: 'expense', amount: 72 },
  { id: 35, date: '2026-10-14', desc: 'Tutoring — maths', cat: 'Education', type: 'expense', amount: 120 },
  { id: 36, date: '2026-10-15', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 144 },
  { id: 37, date: '2026-10-17', desc: 'Birthday party — neighbour', cat: 'Leisure', type: 'expense', amount: 120 },
  { id: 38, date: '2026-10-19', desc: 'Petrol', cat: 'Transport', type: 'expense', amount: 75 },
  { id: 39, date: '2026-10-20', desc: 'Bus passes — monthly', cat: 'Transport', type: 'expense', amount: 96 },
  { id: 40, date: '2026-10-22', desc: 'Weekly market — vegetables & fish', cat: 'Food', type: 'expense', amount: 126 },
  { id: 41, date: '2026-10-24', desc: 'Winter jackets — kids', cat: 'Clothing', type: 'expense', amount: 134 },
  { id: 42, date: '2026-10-25', desc: 'Takeaway dinner', cat: 'Food', type: 'expense', amount: 58 },
  { id: 43, date: '2026-10-26', desc: 'Takeaway dinner', cat: 'Food', type: 'expense', amount: 62 },
  { id: 44, date: '2026-10-27', desc: 'Mobile top-ups', cat: 'Utilities', type: 'expense', amount: 54 },
  { id: 45, date: '2026-10-28', desc: 'Cinema — family film', cat: 'Leisure', type: 'expense', amount: 48 },
  { id: 46, date: '2026-10-29', desc: 'Gift — school fundraiser', cat: 'Other', type: 'expense', amount: 40 },
  { id: 47, date: '2026-10-31', desc: 'Petrol', cat: 'Transport', type: 'expense', amount: 75 },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 9000, saved: 5400, monthly: 750, note: 'Six months of essentials, for a broken motorbike or a lost job.' },
  { id: 'holiday', name: 'Family holiday — Kepulauan Selatan', target: 3200, saved: 1150, monthly: 250, note: 'Five days by the sea in the school holidays.' },
  { id: 'motorbike', name: 'New motorbike', target: 6500, saved: 2050, monthly: 300, note: 'Replace Budi’s 2016 bike before it gives up.' },
];

// The 50/30/20 rule: needs 50%, wants 30%, savings 20% of take-home pay.
export const RULE_503020 = { needs: 50, wants: 30, savings: 20 };
export const NEEDS_CATS = ['Housing', 'Food', 'Transport', 'Utilities', 'Education', 'Health'];
export const WANTS_CATS = ['Leisure', 'Clothing', 'Other'];

export function monthTransactions(monthKey, list) {
  return list.filter((t) => t.date.startsWith(monthKey));
}

export function monthTotals(monthKey, list) {
  const txs = monthTransactions(monthKey, list);
  const income = txs.filter((t) => t.type === 'income').reduce((a, t) => a + t.amount, 0);
  const spent = txs.filter((t) => t.type === 'expense').reduce((a, t) => a + t.amount, 0);
  return { income, spent, left: income - spent, count: txs.length };
}

export function categoryTotals(monthKey, list) {
  const out = {};
  for (const c of CATEGORIES) out[c.name] = 0;
  for (const t of monthTransactions(monthKey, list)) {
    if (t.type === 'expense' && out[t.cat] !== undefined) out[t.cat] += t.amount;
  }
  return out;
}

// Months to reach a goal with a monthly deposit and annual interest (compounded monthly).
export function monthsToGoal(target, saved, monthly, annualRatePct) {
  if (monthly <= 0) return null;
  if (saved >= target) return 0;
  const r = annualRatePct / 100 / 12;
  let balance = saved;
  let months = 0;
  while (balance < target && months < 600) {
    balance = balance * (1 + r) + monthly;
    months += 1;
  }
  return months >= 600 ? null : months;
}

export function goalGrowth(target, saved, monthly, annualRatePct, months) {
  const r = annualRatePct / 100 / 12;
  const points = [saved];
  let balance = saved;
  for (let i = 0; i < months; i++) {
    balance = balance * (1 + r) + monthly;
    points.push(Math.min(balance, target * 1.05));
  }
  return points;
}
