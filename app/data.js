// Household data for the Alvarez family (fictional household of four).
// Figures are the family's own November 2026 records; benchmarks come from
// the U.S. Bureau of Labor Statistics, Consumer Expenditure Survey 2023
// (annual averages divided by 12), cited wherever they appear.

export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: '2 adults + 2 children (ages 8 and 11)',
  month: 'November 2026',
  takeHome: 6850,
  currency: 'USD',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Housing', color: '#2f6fb2' },
  { id: 'groceries', label: 'Groceries', color: '#3d9b6d' },
  { id: 'dining', label: 'Dining out', color: '#d97b2f' },
  { id: 'transport', label: 'Transport', color: '#7a5fc0' },
  { id: 'utilities', label: 'Utilities', color: '#2a9d8f' },
  { id: 'healthcare', label: 'Healthcare', color: '#c94f6d' },
  { id: 'entertainment', label: 'Entertainment', color: '#b0892f' },
  { id: 'clothing', label: 'Clothing', color: '#5b7d8a' },
  { id: 'education', label: 'Education', color: '#4a7c59' },
  { id: 'household', label: 'Household', color: '#8a6d3b' },
  { id: 'personal', label: 'Personal', color: '#9b6bb3' },
  { id: 'savings', label: 'Savings', color: '#2f6f4f' },
];

// Monthly budget limits per category (USD).
export const BUDGETS = {
  housing: 1850,
  groceries: 700,
  dining: 200,
  transport: 450,
  utilities: 450,
  healthcare: 150,
  entertainment: 120,
  clothing: 150,
  education: 250,
  household: 200,
  personal: 150,
  savings: 800,
};

// U.S. average monthly spending, BLS Consumer Expenditure Survey 2023.
export const BENCHMARKS = [
  { label: 'Housing', value: 2018, source: 'BLS Consumer Expenditure Survey 2023' },
  { label: 'Transportation', value: 1089, source: 'BLS Consumer Expenditure Survey 2023' },
  { label: 'Food at home', value: 462, source: 'BLS Consumer Expenditure Survey 2023' },
  { label: 'Food away from home', value: 317, source: 'BLS Consumer Expenditure Survey 2023' },
  { label: 'Healthcare', value: 471, source: 'BLS Consumer Expenditure Survey 2023' },
  { label: 'Entertainment', value: 269, source: 'BLS Consumer Expenditure Survey 2023' },
];

// November 2026 transactions. Positive = money in, negative = money out.
export const TRANSACTIONS = [
  { id: 't01', date: '2026-11-01', desc: 'Paycheck — Maria (teacher)', category: 'income', amount: 3200 },
  { id: 't02', date: '2026-11-01', desc: 'Mortgage payment', category: 'housing', amount: -1850 },
  { id: 't03', date: '2026-11-02', desc: 'Whole Foods Market', category: 'groceries', amount: -186.42 },
  { id: 't04', date: '2026-11-03', desc: 'Electric bill — City Power', category: 'utilities', amount: -142.8 },
  { id: 't05', date: '2026-11-04', desc: 'Shell — gasoline', category: 'transport', amount: -48.2 },
  { id: 't06', date: '2026-11-05', desc: 'Netflix subscription', category: 'entertainment', amount: -15.49 },
  { id: 't07', date: '2026-11-06', desc: "Trader Joe's", category: 'groceries', amount: -92.15 },
  { id: 't08', date: '2026-11-07', desc: "Kids' soccer registration", category: 'education', amount: -75 },
  { id: 't09', date: '2026-11-08', desc: 'Chipotle — family dinner', category: 'dining', amount: -34.6 },
  { id: 't10', date: '2026-11-09', desc: 'Water bill — City Water', category: 'utilities', amount: -68.4 },
  { id: 't11', date: '2026-11-10', desc: 'CVS Pharmacy', category: 'healthcare', amount: -42.18 },
  { id: 't12', date: '2026-11-12', desc: 'Target — winter jackets', category: 'clothing', amount: -128.9 },
  { id: 't13', date: '2026-11-13', desc: 'Internet — Fiber 300', category: 'utilities', amount: -79.99 },
  { id: 't14', date: '2026-11-14', desc: 'Shell — gasoline', category: 'transport', amount: -52.1 },
  { id: 't15', date: '2026-11-15', desc: 'Paycheck — Carlos (electrician)', category: 'income', amount: 3200 },
  { id: 't16', date: '2026-11-15', desc: 'Freelance — weekend wiring job', category: 'income', amount: 450 },
  { id: 't17', date: '2026-11-16', desc: 'Costco — bulk groceries', category: 'groceries', amount: -214.3 },
  { id: 't18', date: '2026-11-17', desc: 'Piano lessons — Sofia', category: 'education', amount: -120 },
  { id: 't19', date: '2026-11-18', desc: 'AMC — movie night', category: 'entertainment', amount: -38 },
  { id: 't20', date: '2026-11-19', desc: 'Shell — gasoline', category: 'transport', amount: -47.85 },
  { id: 't21', date: '2026-11-20', desc: 'Amazon — kitchen supplies', category: 'household', amount: -86.4 },
  { id: 't22', date: '2026-11-21', desc: 'Olive Garden — dinner out', category: 'dining', amount: -58.25 },
  { id: 't23', date: '2026-11-22', desc: 'Haircut — Carlos', category: 'personal', amount: -45 },
  { id: 't24', date: '2026-11-23', desc: 'Gym membership', category: 'personal', amount: -35 },
  { id: 't25', date: '2026-11-24', desc: "Trader Joe's", category: 'groceries', amount: -104.6 },
  { id: 't26', date: '2026-11-25', desc: 'Car insurance — monthly', category: 'transport', amount: -132 },
  { id: 't27', date: '2026-11-26', desc: 'Thanksgiving groceries', category: 'groceries', amount: -168.75 },
  { id: 't28', date: '2026-11-27', desc: 'Phone bill — 2 lines', category: 'utilities', amount: -115 },
  { id: 't29', date: '2026-11-27', desc: 'Transfer to savings', category: 'savings', amount: -800 },
];

// September and October 2026, for the monthly comparison chart.
export const MONTHLY = [
  { month: 'Sep 2026', income: 6400, expenses: 5230 },
  { month: 'Oct 2026', income: 6850, expenses: 5480 },
  { month: 'Nov 2026', income: 6850, expenses: 0 }, // expenses computed from TRANSACTIONS
];

export const GOALS = [
  { id: 'g1', name: 'Emergency fund', target: 10000, saved: 7250, note: '6 months of essentials — target $10,000' },
  { id: 'g2', name: 'Family vacation — Orlando', target: 2400, saved: 1150, note: 'Trip in June 2027, flights + hotel' },
  { id: 'g3', name: 'New car down payment', target: 5000, saved: 1800, note: 'Replace the 2014 sedan in 2027' },
];

export const BILLS = [
  { id: 'b1', name: 'Mortgage', amount: 1850, due: 'Nov 1', paid: true },
  { id: 'b2', name: 'Electric — City Power', amount: 142.8, due: 'Nov 3', paid: true },
  { id: 'b3', name: 'Water — City Water', amount: 68.4, due: 'Nov 9', paid: true },
  { id: 'b4', name: 'Internet — Fiber 300', amount: 79.99, due: 'Nov 13', paid: true },
  { id: 'b5', name: 'Car insurance', amount: 132, due: 'Nov 25', paid: true },
  { id: 'b6', name: 'Phone — 2 lines', amount: 115, due: 'Nov 27', paid: true },
  { id: 'b7', name: 'Gym membership', amount: 35, due: 'Dec 1', paid: false },
  { id: 'b8', name: 'Credit card', amount: 486.2, due: 'Dec 5', paid: false },
  { id: 'b9', name: 'Netflix', amount: 15.49, due: 'Dec 5', paid: false },
];

// ---- helpers ----

export function money(n) {
  const sign = n < 0 ? '−' : '';
  return sign + '$' + Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function money0(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}

export function catLabel(id) {
  if (id === 'income') return 'Income';
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

export function catColor(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.color : '#888888';
}

export function spentByCategory(transactions) {
  const out = {};
  for (const t of transactions) {
    if (t.amount < 0 && t.category !== 'savings') {
      out[t.category] = (out[t.category] || 0) + Math.abs(t.amount);
    }
  }
  return out;
}

export function totals(transactions) {
  let income = 0;
  let expenses = 0;
  for (const t of transactions) {
    if (t.amount > 0) income += t.amount;
    else expenses += Math.abs(t.amount);
  }
  return { income, expenses, remaining: income - expenses };
}
