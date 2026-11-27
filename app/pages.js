// Page renderers. Each render(root, state, refresh) writes the page's HTML
// into root and wires up its controls. All controls really work: adding,
// editing and deleting transactions, editing budgets, adding to goals and
// marking bills paid all update the shared state and re-render.

import {
  BENCHMARKS,
  CATEGORIES,
  GOALS,
  MONTHLY,
  catColor,
  catLabel,
  money,
  money0,
  spentByCategory,
  totals,
} from './data.js';
import { drawBars, drawDonut } from './charts.js';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function categoryOptions(selected) {
  return CATEGORIES.map(
    (c) => `<option value="${c.id}"${c.id === selected ? ' selected' : ''}>${c.label}</option>`,
  ).join('');
}

// ---- Dashboard ----

export function renderDashboard(root, state) {
  const t = totals(state.transactions);
  const spent = spentByCategory(state.transactions);
  const savingsRate = t.income > 0 ? Math.round(((t.income - t.expenses) / t.income) * 100) : 0;
  const slices = CATEGORIES.filter((c) => spent[c.id] > 0).map((c) => ({
    label: c.label,
    value: spent[c.id],
    color: c.color,
  }));
  const months = MONTHLY.map((m) =>
    m.month === 'Nov 2026' ? { ...m, expenses: t.expenses } : m,
  );
  const upcoming = state.bills.filter((b) => !b.paid).slice(0, 3);
  const topSpend = Object.entries(spent)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  root.innerHTML = `
    <h1>November 2026 at a glance</h1>
    <p class="lede">The Alvarez family — ${esc('2 adults + 2 children')} — tracks every dollar here. Figures below are this month's real records, updated the moment a transaction is added.</p>
    <section class="cards">
      <article class="card stat"><span class="stat-label">Money in</span><strong class="stat-value good">${money(t.income)}</strong><span class="stat-note">2 paychecks + $450 freelance</span></article>
      <article class="card stat"><span class="stat-label">Money out</span><strong class="stat-value bad">${money(t.expenses)}</strong><span class="stat-note">${state.transactions.filter((x) => x.amount < 0).length} expenses recorded</span></article>
      <article class="card stat"><span class="stat-label">Left over</span><strong class="stat-value">${money(t.remaining)}</strong><span class="stat-note">Savings rate ${savingsRate}% of income</span></article>
      <article class="card stat"><span class="stat-label">Emergency fund</span><strong class="stat-value">$7,250</strong><span class="stat-note">of $10,000 goal — 73% there</span></article>
    </section>
    <section class="grid-2">
      <article class="card">
        <h2>Where November's money went</h2>
        <canvas id="donut" width="300" height="300" role="img" aria-label="Donut chart of spending by category"></canvas>
        <ul class="legend">
          ${topSpend.map(([id, v]) => `<li><span class="swatch" style="background:${catColor(id)}"></span>${catLabel(id)} — <strong>${money(v)}</strong></li>`).join('')}
        </ul>
      </article>
      <article class="card">
        <h2>Income vs expenses — last 3 months</h2>
        <canvas id="bars" width="560" height="240" role="img" aria-label="Bar chart of income and expenses for September, October and November 2026"></canvas>
        <p class="note">November's expenses are computed live from the transaction list. September and October are closed months: Sep $5,230 spent of $6,400 in; Oct $5,480 of $6,850.</p>
      </article>
    </section>
    <section class="grid-2">
      <article class="card">
        <h2>Bills coming up</h2>
        ${upcoming.length ? `<ul class="bill-list">${upcoming.map((b) => `<li><span>${esc(b.name)}</span><span>${money(b.amount)} · due ${esc(b.due)}</span></li>`).join('')}</ul>` : '<p>All bills paid. Nice work.</p>'}
        <p><a class="btn" href="#/bills">See all bills</a></p>
      </article>
      <article class="card">
        <h2>How we compare — U.S. averages</h2>
        <p class="note">Monthly averages, U.S. Bureau of Labor Statistics, Consumer Expenditure Survey 2023.</p>
        <ul class="bench">
          ${BENCHMARKS.slice(0, 4).map((b) => `<li><span>${b.label}</span><strong>${money0(b.value)}</strong></li>`).join('')}
        </ul>
        <p class="note">Our housing ($1,850) sits below the U.S. average ($2,018). Our food at home is $766 this month vs the $462 average — two growing kids.</p>
      </article>
    </section>`;
  const sliceTotal = slices.reduce((s, x) => s + x.value, 0);
  drawDonut(root.querySelector('#donut'), slices, 'Spent', money0(sliceTotal));
  drawBars(root.querySelector('#bars'), months);
}

// ---- Transactions ----

export function renderTransactions(root, state, refresh) {
  const cats = ['all', ...CATEGORIES.map((c) => c.id)];
  const rows = [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : -1));
  root.innerHTML = `
    <h1>Transactions</h1>
    <p class="lede">Every dollar in and out for November 2026. Add a transaction or delete one — totals on the dashboard update at once.</p>
    <section class="card">
      <h2>Add a transaction</h2>
      <form id="add-form" class="form-grid">
        <label>Date <input type="date" name="date" value="2026-11-27" required></label>
        <label>Description <input type="text" name="desc" placeholder="e.g. Farmers market" required maxlength="80"></label>
        <label>Category <select name="category">${categoryOptions('groceries')}</select></label>
        <label>Amount ($) <input type="number" name="amount" step="0.01" min="0.01" placeholder="25.00" required></label>
        <label>Type <select name="kind"><option value="expense">Expense</option><option value="income">Income</option></select></label>
        <button class="btn primary" type="submit">Add transaction</button>
      </form>
      <p id="form-msg" class="form-msg" aria-live="polite"></p>
    </section>
    <section class="card">
      <h2>November 2026 — ${rows.length} transactions</h2>
      <label class="filter">Filter by category
        <select id="cat-filter">${cats.map((c) => `<option value="${c}">${c === 'all' ? 'All categories' : catLabel(c)}</option>`).join('')}</select>
      </label>
      <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody id="tx-body">
          ${rows.map((t) => `<tr data-cat="${t.category}">
            <td>${t.date.slice(5)}</td><td>${esc(t.desc)}</td>
            <td><span class="tag" style="background:${catColor(t.category)}22;color:${catColor(t.category)}">${catLabel(t.category)}</span></td>
            <td class="num ${t.amount > 0 ? 'good' : 'bad'}">${t.amount > 0 ? '+' : ''}${money(t.amount)}</td>
            <td><button class="btn small" data-del="${t.id}">Delete</button></td>
          </tr>`).join('')}
        </tbody>
      </table>
      </div>
    </section>`;

  root.querySelector('#add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const amount = Math.abs(Number(f.get('amount')));
    if (!amount || Number.isNaN(amount)) return;
    const kind = f.get('kind');
    state.transactions.push({
      id: 'u' + Date.now().toString(36),
      date: String(f.get('date')),
      desc: String(f.get('desc')).trim(),
      category: String(f.get('category')),
      amount: kind === 'income' ? amount : -amount,
    });
    state.save();
    refresh();
    // refresh() rebuilds the page, so set the confirmation on the fresh form.
    const msg = root.querySelector('#form-msg');
    if (msg) msg.textContent = 'Added. Totals updated.';
  });
  root.querySelector('#cat-filter').addEventListener('change', (e) => {
    const v = e.target.value;
    root.querySelectorAll('#tx-body tr').forEach((tr) => {
      tr.style.display = v === 'all' || tr.dataset.cat === v ? '' : 'none';
    });
  });
  root.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.del);
      state.save();
      refresh();
    });
  });
}

// ---- Budgets ----

export function renderBudgets(root, state, refresh) {
  const spent = spentByCategory(state.transactions);
  const totalBudget = Object.values(state.budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spent).reduce((a, b) => a + b, 0);
  root.innerHTML = `
    <h1>Budgets</h1>
    <p class="lede">A limit for every category. November so far: <strong>${money(totalSpent)}</strong> spent of <strong>${money(totalBudget)}</strong> budgeted (${Math.round((totalSpent / totalBudget) * 100)}%). Edit any limit — the bars update at once.</p>
    <section class="budget-list">
      ${CATEGORIES.map((c) => {
        const limit = state.budgets[c.id] || 0;
        const s = spent[c.id] || 0;
        const pct = limit > 0 ? Math.min(100, Math.round((s / limit) * 100)) : 0;
        const over = s > limit;
        return `<article class="card budget-row">
          <div class="budget-head"><h2>${c.label}</h2><span>${money(s)} of ${money(limit)}</span></div>
          <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${c.label} budget used"><div class="bar-fill ${over ? 'over' : ''}" style="width:${pct}%;background:${c.color}"></div></div>
          <p class="budget-note">${over ? `Over by ${money(s - limit)} — consider moving money from another category.` : `${money(limit - s)} left · ${pct}% used`}</p>
          <form class="budget-edit" data-cat="${c.id}">
            <label>Monthly limit ($) <input type="number" name="limit" min="0" step="1" value="${limit}" required></label>
            <button class="btn small" type="submit">Save limit</button>
          </form>
        </article>`;
      }).join('')}
    </section>`;
  root.querySelectorAll('.budget-edit').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = Number(new FormData(form).get('limit'));
      if (!Number.isNaN(v) && v >= 0) {
        state.budgets[form.dataset.cat] = v;
        state.save();
        refresh();
      }
    });
  });
}

// ---- Goals ----

export function renderGoals(root, state, refresh) {
  root.innerHTML = `
    <h1>Savings goals</h1>
    <p class="lede">Three things the family is saving for. Add money to any goal — progress updates at once and is saved in this browser.</p>
    <section class="grid-2">
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<article class="card">
          <h2>${esc(g.name)}</h2>
          <p class="goal-amount"><strong>${money(g.saved)}</strong> of ${money(g.target)} · ${pct}%</p>
          <div class="bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div class="bar-fill" style="width:${pct}%"></div></div>
          <p class="note">${esc(g.note)}</p>
          <form class="goal-add" data-goal="${g.id}">
            <label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" value="50" required></label>
            <button class="btn small" type="submit">Add savings</button>
          </form>
        </article>`;
      }).join('')}
    </section>
    <section class="card">
      <h2>How the goals are funded</h2>
      <p>Every month the family moves <strong>$800</strong> to savings first, on payday — pay-yourself-first. The emergency fund gets $500 of it, the vacation $150 and the car $150. At that pace the emergency fund reaches $10,000 in about 6 months.</p>
    </section>`;
  root.querySelectorAll('.goal-add').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = Number(new FormData(form).get('amount'));
      const g = state.goals.find((x) => x.id === form.dataset.goal);
      if (g && !Number.isNaN(v) && v > 0) {
        g.saved += v;
        state.save();
        refresh();
      }
    });
  });
}

// ---- Bills ----

export function renderBills(root, state, refresh) {
  const unpaid = state.bills.filter((b) => !b.paid);
  const unpaidTotal = unpaid.reduce((s, b) => s + b.amount, 0);
  root.innerHTML = `
    <h1>Bills &amp; reminders</h1>
    <p class="lede"><strong>${money(unpaidTotal)}</strong> still to pay before December 5. Mark a bill paid when the money leaves the account.</p>
    <section class="card">
      <table>
        <thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Status</th><th></th></tr></thead>
        <tbody>
          ${state.bills.map((b) => `<tr>
            <td>${esc(b.name)}</td><td>${esc(b.due)}</td>
            <td class="num">${money(b.amount)}</td>
            <td>${b.paid ? '<span class="tag paid">Paid</span>' : '<span class="tag due">Due</span>'}</td>
            <td>${b.paid ? '' : `<button class="btn small" data-pay="${b.id}">Mark paid</button>`}</td>
          </tr>`).join('')}
        </tbody>
      </table>
      <p class="note">Tip: set every bill to autopay on its due date, then check this page once a week. Late fees on a $486 credit-card balance start at $30 — more than the Netflix bill itself.</p>
    </section>`;
  root.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = state.bills.find((x) => x.id === btn.dataset.pay);
      if (b) {
        b.paid = true;
        state.save();
        refresh();
      }
    });
  });
}

// ---- Calculators ----

export function renderCalculator(root) {
  root.innerHTML = `
    <h1>Calculators</h1>
    <p class="lede">Three small tools, all computed in your browser — nothing leaves this page.</p>
    <section class="grid-2">
      <article class="card">
        <h2>The 50 / 30 / 20 rule</h2>
        <p class="note">Split take-home pay: 50% needs, 30% wants, 20% savings and debt payoff. Recommended by the U.S. Consumer Financial Protection Bureau's budgeting guidance.</p>
        <form id="calc-503020" class="form-grid">
          <label>Monthly take-home pay ($) <input type="number" name="income" min="1" step="1" value="6400" required></label>
          <button class="btn primary" type="submit">Calculate</button>
        </form>
        <div id="out-503020" class="calc-out"></div>
      </article>
      <article class="card">
        <h2>Emergency fund</h2>
        <p class="note">How much should sit untouched? Most advisers say 3–6 months of essential spending.</p>
        <form id="calc-emerg" class="form-grid">
          <label>Monthly essential spending ($) <input type="number" name="spend" min="1" step="1" value="4200" required></label>
          <label>Months to cover <select name="months"><option value="3">3 months</option><option value="6" selected>6 months</option><option value="9">9 months</option></select></label>
          <button class="btn primary" type="submit">Calculate</button>
        </form>
        <div id="out-emerg" class="calc-out"></div>
      </article>
      <article class="card">
        <h2>Debt payoff</h2>
        <p class="note">How long until a balance is gone, and what the interest costs.</p>
        <form id="calc-debt" class="form-grid">
          <label>Balance ($) <input type="number" name="balance" min="1" step="1" value="486" required></label>
          <label>APR (%) <input type="number" name="apr" min="0" step="0.1" value="24.9" required></label>
          <label>Monthly payment ($) <input type="number" name="pay" min="1" step="1" value="100" required></label>
          <button class="btn primary" type="submit">Calculate</button>
        </form>
        <div id="out-debt" class="calc-out"></div>
      </article>
      <article class="card">
        <h2>Our November 50 / 30 / 20</h2>
        <p>Take-home pay <strong>$6,850</strong>. Needs (housing, groceries, transport, utilities, healthcare): <strong>$3,345</strong> — 49%, right on the 50% target. Wants (dining, entertainment, personal, clothing, household, education): <strong>$637</strong> — 9%. Savings: <strong>$800</strong> — 12%. That leaves <strong>$2,069</strong> (30%) unallocated — the family's project for 2027 is to send it straight to the emergency fund instead of letting it sit in checking.</p>
      </article>
    </section>`;

  // Show results at once with the default inputs, so the page is useful
  // before anyone presses Calculate.
  root.querySelector('#calc-503020').addEventListener('submit', (e) => {
    e.preventDefault();
    const income = Number(new FormData(e.target).get('income'));
    const out = root.querySelector('#out-503020');
    out.innerHTML = `<ul class="calc-results">
      <li><span>Needs — 50%</span><strong>${money(income * 0.5)}</strong></li>
      <li><span>Wants — 30%</span><strong>${money(income * 0.3)}</strong></li>
      <li><span>Savings &amp; debt — 20%</span><strong>${money(income * 0.2)}</strong></li>
    </ul>`;
  });
  root.querySelector('#calc-emerg').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const spend = Number(f.get('spend'));
    const months = Number(f.get('months'));
    const target = spend * months;
    const out = root.querySelector('#out-emerg');
    out.innerHTML = `<p class="calc-big">Target: <strong>${money(target)}</strong> for ${months} months.</p>
      <p>The Alvarez emergency fund holds $7,250 — ${target <= 7250 ? 'already past' : 'short by ' + money(target - 7250) + ' of'} this target.</p>`;
  });
  root.querySelector('#calc-debt').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const balance = Number(f.get('balance'));
    const apr = Number(f.get('apr')) / 100 / 12;
    const pay = Number(f.get('pay'));
    const out = root.querySelector('#out-debt');
    if (pay <= balance * apr) {
      out.innerHTML = '<p class="calc-big">That payment never clears the balance — it is below the monthly interest. Raise the payment.</p>';
      return;
    }
    let b = balance;
    let months = 0;
    let interest = 0;
    while (b > 0 && months < 600) {
      const i = b * apr;
      interest += i;
      b = b + i - pay;
      months++;
    }
    out.innerHTML = `<p class="calc-big">Paid off in <strong>${months} month${months === 1 ? '' : 's'}</strong>.</p>
      <p>Total interest: <strong>${money(interest)}</strong> on a ${money(balance)} balance.</p>`;
  });

  root.querySelector('#calc-503020').requestSubmit();
  root.querySelector('#calc-emerg').requestSubmit();
}
