// ─── State ─────────────────────────────────────────────────────────────────
let state = {
  role: 'admin',
  currentPage: 'dashboard',
  trendPeriod: 6,
  editingId: null,
};

let trendChart, donutChart, barChart, catBar;

// ─── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Persist from localStorage
  const saved = localStorage.getItem('finio_transactions');
  if (saved) transactions = JSON.parse(saved);

  // Set today in modal date
  document.getElementById('m-date').value = new Date().toISOString().split('T')[0];

  populateCatFilter();
  updateSummary();
  buildCharts();
  renderRecent();
  applyRole();
});

// ─── Routing ─────────────────────────────────────────────────────────────────
function showPage(page) {
  state.currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
  document.getElementById('page-' + page).classList.remove('hidden');

  document.querySelectorAll('.nav-item').forEach(n => {
    n.classList.toggle('active', n.dataset.page === page);
  });

  const titles = { dashboard: 'Overview', transactions: 'Transactions', insights: 'Insights' };
  document.getElementById('page-title').textContent = titles[page];

  if (page === 'transactions') renderTransactions();
  if (page === 'insights') renderInsights();

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.add('hidden');
}

function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const ov = document.getElementById('overlay');
  sb.classList.toggle('open');
  ov.classList.toggle('hidden');
}

// ─── Role Management ─────────────────────────────────────────────────────────
function switchRole(role) {
  state.role = role;
  applyRole();
}

function applyRole() {
  const isAdmin = state.role === 'admin';

  document.getElementById('role-name').textContent = isAdmin ? 'Admin' : 'Viewer';
  document.querySelector('#sidebar .text-soft:last-child, #sidebar .text-xs.text-soft').textContent =
    isAdmin ? 'Full Access' : 'Read Only';
  document.getElementById('avatar').textContent = isAdmin ? 'A' : 'V';
  document.getElementById('avatar').style.background = isAdmin ? '#C6F135' : '#4FAAFF';

  const exportBtn = document.getElementById('export-btn');
  const addBtn = document.getElementById('add-btn');

  if (isAdmin) {
    exportBtn.classList.remove('hidden');
    exportBtn.classList.add('flex');
    if (addBtn) { addBtn.classList.remove('hidden'); addBtn.classList.add('flex'); }
  } else {
    exportBtn.classList.add('hidden');
    exportBtn.classList.remove('flex');
    if (addBtn) { addBtn.classList.add('hidden'); addBtn.classList.remove('flex'); }
  }

  // Re-render to apply action visibility
  if (state.currentPage === 'transactions') renderTransactions();
}

// ─── Summary ─────────────────────────────────────────────────────────────────
function updateSummary() {
  const income = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const balance = income - expense;

  document.getElementById('total-balance').textContent = formatINR(balance);
  document.getElementById('total-income').textContent = formatINR(income);
  document.getElementById('total-expenses').textContent = formatINR(expense);
}

// ─── Charts ──────────────────────────────────────────────────────────────────
function buildCharts() {
  buildTrendChart();
  buildDonutChart();
}

function buildTrendChart() {
  const ctx = document.getElementById('trendChart').getContext('2d');
  const { labels, balances, incomes, expenses } = getTrendData(state.trendPeriod);

  if (trendChart) trendChart.destroy();

  trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Balance',
          data: balances,
          borderColor: '#C6F135',
          backgroundColor: 'rgba(198,241,53,0.08)',
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#C6F135',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Income',
          data: incomes,
          borderColor: '#4FAAFF',
          borderWidth: 1.5,
          borderDash: [4, 3],
          pointRadius: 3,
          pointBackgroundColor: '#4FAAFF',
          fill: false,
          tension: 0.4,
        },
        {
          label: 'Expenses',
          data: expenses,
          borderColor: '#FF6B8A',
          borderWidth: 1.5,
          borderDash: [4, 3],
          pointRadius: 3,
          pointBackgroundColor: '#FF6B8A',
          fill: false,
          tension: 0.4,
        },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1E2433',
          titleColor: '#8892A4',
          bodyColor: '#ffffff',
          borderColor: '#3A4257',
          borderWidth: 1,
          callbacks: {
            label: ctx => ' ' + formatINR(ctx.raw)
          }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(58,66,87,0.4)' }, ticks: { color: '#8892A4', font: { size: 11 } } },
        y: {
          grid: { color: 'rgba(58,66,87,0.4)' },
          ticks: {
            color: '#8892A4',
            font: { size: 11 },
            callback: v => '₹' + (v >= 1000 ? (v/1000).toFixed(0) + 'k' : v)
          }
        }
      }
    }
  });

  // Custom legend
}

function getTrendData(months) {
  const result = [];
  const now = new Date();
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = d.toISOString().slice(0, 7);
    const monthTx = transactions.filter(t => t.date.startsWith(key));
    const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    result.push({ label: d.toLocaleString('en', { month: 'short', year: '2-digit' }), income, expense, balance: income - expense });
  }
  return {
    labels: result.map(r => r.label),
    balances: result.map(r => r.balance),
    incomes: result.map(r => r.income),
    expenses: result.map(r => r.expense),
  };
}

function setTrendPeriod(p) {
  state.trendPeriod = p;
  document.querySelectorAll('.trend-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('trend-' + p).classList.add('active');
  buildTrendChart();
}

function buildDonutChart() {
  const ctx = document.getElementById('donutChart').getContext('2d');
  const { labels, data, colors } = getCatData();

  if (donutChart) donutChart.destroy();

  donutChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{ data, backgroundColor: colors, borderWidth: 0, hoverOffset: 6 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '68%',
      plugins: { legend: { display: false }, tooltip: {
        backgroundColor: '#1E2433',
        bodyColor: '#ffffff',
        borderColor: '#3A4257',
        borderWidth: 1,
        callbacks: { label: ctx => ' ' + formatINR(ctx.raw) }
      }}
    }
  });

  // Legend
  const legend = document.getElementById('donut-legend');
  legend.innerHTML = labels.slice(0, 5).map((l, i) => `
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <div class="w-2 h-2 rounded-full" style="background:${colors[i]}"></div>
        <span class="text-xs text-soft">${l}</span>
      </div>
      <span class="text-xs text-white font-medium">${formatINR(data[i])}</span>
    </div>
  `).join('');
}

function getCatData() {
  const expenses = transactions.filter(t => t.type === 'expense');
  const map = {};
  expenses.forEach(t => { map[t.cat] = (map[t.cat] || 0) + t.amount; });
  const sorted = Object.entries(map).sort((a, b) => b[1] - a[1]);
  return {
    labels: sorted.map(s => s[0]),
    data: sorted.map(s => s[1]),
    colors: sorted.map((_, i) => DONUT_COLORS[i % DONUT_COLORS.length]),
  };
}

// ─── Recent Transactions ─────────────────────────────────────────────────────
function renderRecent() {
  const list = document.getElementById('recent-list');
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

  list.innerHTML = recent.map(t => `
    <div class="flex items-center justify-between py-2 px-1 rounded-lg hover:bg-border/30 transition-colors">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-lg flex items-center justify-center text-sm"
          style="background:${CAT_COLORS[t.cat]?.bg || 'rgba(136,146,164,0.15)'}">
          ${catIcon(t.cat)}
        </div>
        <div>
          <p class="text-sm font-medium text-white leading-tight">${t.desc}</p>
          <p class="text-xs text-soft">${formatDate(t.date)} · ${t.cat}</p>
        </div>
      </div>
      <span class="text-sm font-display font-600 ${t.type === 'income' ? 'text-accent' : 'text-rose'}">
        ${t.type === 'income' ? '+' : '-'}${formatINR(t.amount)}
      </span>
    </div>
  `).join('');
}

// ─── Transactions Page ────────────────────────────────────────────────────────
function populateCatFilter() {
  const cats = [...new Set(transactions.map(t => t.cat))].sort();
  const sel = document.getElementById('filter-cat');
  sel.innerHTML = '<option value="">All Categories</option>' +
    cats.map(c => `<option value="${c}">${c}</option>`).join('');
}

function filterTransactions() {
  renderTransactions();
}

function renderTransactions() {
  const search = document.getElementById('search-input').value.toLowerCase();
  const typeF = document.getElementById('filter-type').value;
  const catF = document.getElementById('filter-cat').value;
  const sort = document.getElementById('sort-by').value;

  let filtered = transactions.filter(t => {
    const matchSearch = t.desc.toLowerCase().includes(search) || t.cat.toLowerCase().includes(search);
    const matchType = !typeF || t.type === typeF;
    const matchCat = !catF || t.cat === catF;
    return matchSearch && matchType && matchCat;
  });

  filtered.sort((a, b) => {
    if (sort === 'date-desc') return new Date(b.date) - new Date(a.date);
    if (sort === 'date-asc')  return new Date(a.date) - new Date(b.date);
    if (sort === 'amount-desc') return b.amount - a.amount;
    if (sort === 'amount-asc')  return a.amount - b.amount;
    return 0;
  });

  const list = document.getElementById('tx-list');
  const empty = document.getElementById('tx-empty');

  if (!filtered.length) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  const isAdmin = state.role === 'admin';

  list.innerHTML = filtered.map(t => `
    <div class="tx-row px-4 py-3 grid grid-cols-12 items-center gap-2 text-sm">
      <div class="col-span-4 flex items-center gap-3">
        <div class="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 text-xs"
          style="background:${CAT_COLORS[t.cat]?.bg || 'rgba(136,146,164,0.15)'}">
          ${catIcon(t.cat)}
        </div>
        <span class="text-white truncate">${t.desc}</span>
      </div>
      <div class="col-span-2">
        <span class="cat-badge" style="background:${CAT_COLORS[t.cat]?.bg};color:${CAT_COLORS[t.cat]?.text}">${t.cat}</span>
      </div>
      <div class="col-span-2 text-soft text-xs">${formatDate(t.date)}</div>
      <div class="col-span-2 text-right font-display font-600 ${t.type === 'income' ? 'text-accent' : 'text-rose'}">
        ${t.type === 'income' ? '+' : '-'}${formatINR(t.amount)}
      </div>
      <div class="col-span-2 text-right flex justify-end gap-2">
        ${isAdmin ? `
          <button onclick="editTransaction(${t.id})" class="text-soft hover:text-sky transition-colors p-1" title="Edit">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M9 2L11 4L4.5 10.5H2.5V8.5L9 2Z" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button onclick="deleteTransaction(${t.id})" class="text-soft hover:text-rose transition-colors p-1" title="Delete">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M2 3.5h9M5 3.5V2.5h3v1M4.5 3.5l.5 7h3l.5-7" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        ` : '<span class="text-soft/40 text-xs">—</span>'}
      </div>
    </div>
  `).join('');
}

// ─── Insights Page ────────────────────────────────────────────────────────────
function renderInsights() {
  const expenses = transactions.filter(t => t.type === 'expense');
  const incomes  = transactions.filter(t => t.type === 'income');

  // Highest spending category
  const catMap = {};
  expenses.forEach(t => { catMap[t.cat] = (catMap[t.cat] || 0) + t.amount; });
  const topCat = Object.entries(catMap).sort((a, b) => b[1] - a[1])[0];

  // Monthly data
  const months = getLast6Months();
  const monthlyIncome = months.map(m => transactions.filter(t => t.type === 'income' && t.date.startsWith(m.key)).reduce((s,t) => s+t.amount, 0));
  const monthlyExpense = months.map(m => transactions.filter(t => t.type === 'expense' && t.date.startsWith(m.key)).reduce((s,t) => s+t.amount, 0));

  // Savings rate
  const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
  const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
  const savingsRate = totalInc > 0 ? ((totalInc - totalExp) / totalInc * 100).toFixed(1) : 0;

  // Best month
  const bestIdx = monthlyIncome.map((inc, i) => inc - monthlyExpense[i]).reduce((bi, v, i, arr) => v > arr[bi] ? i : bi, 0);

  const cards = [
    { label: 'Top Spending Category', value: topCat[0], sub: formatINR(topCat[1]) + ' spent', color: '#FF6B8A', icon: '🏆' },
    { label: 'Savings Rate', value: savingsRate + '%', sub: 'Of total income saved', color: '#C6F135', icon: '💰' },
    { label: 'Best Month', value: months[bestIdx]?.label, sub: 'Highest net savings', color: '#4FAAFF', icon: '📈' },
    { label: 'Avg Monthly Expense', value: formatINR(Math.round(totalExp / 6)), sub: 'Last 6 months', color: '#FFB347', icon: '📊' },
    { label: 'Total Transactions', value: transactions.length, sub: 'Across all time', color: '#A78BFA', icon: '🔢' },
    { label: 'Income vs Expense', value: totalInc > totalExp ? 'Surplus' : 'Deficit', sub: formatINR(Math.abs(totalInc - totalExp)), color: totalInc > totalExp ? '#34D399' : '#FF6B8A', icon: totalInc > totalExp ? '✅' : '⚠️' },
  ];

  const container = document.getElementById('insight-cards');
  container.innerHTML = cards.map((c, i) => `
    <div class="insight-card bg-card border border-border rounded-xl p-5" style="animation-delay:${i*0.06}s">
      <div class="flex items-start justify-between mb-3">
        <span class="text-2xl">${c.icon}</span>
        <div class="w-2 h-2 rounded-full" style="background:${c.color}"></div>
      </div>
      <p class="text-xs text-soft uppercase tracking-widest mb-1">${c.label}</p>
      <p class="font-display font-700 text-xl text-white mb-1">${c.value}</p>
      <p class="text-xs" style="color:${c.color}">${c.sub}</p>
    </div>
  `).join('');

  buildInsightCharts(months, monthlyIncome, monthlyExpense, catMap);
}

function buildInsightCharts(months, incomes, expenses, catMap) {
  // Bar chart
  const barCtx = document.getElementById('barChart').getContext('2d');
  if (barChart) barChart.destroy();
  barChart = new Chart(barCtx, {
    type: 'bar',
    data: {
      labels: months.map(m => m.label),
      datasets: [
        { label: 'Income',  data: incomes,  backgroundColor: 'rgba(198,241,53,0.7)', borderRadius: 4 },
        { label: 'Expense', data: expenses, backgroundColor: 'rgba(255,107,138,0.7)', borderRadius: 4 },
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: {
        backgroundColor: '#1E2433', bodyColor: '#fff', borderColor: '#3A4257', borderWidth: 1,
        callbacks: { label: ctx => ' ' + formatINR(ctx.raw) }
      }},
      scales: {
        x: { grid: { display: false }, ticks: { color: '#8892A4', font: { size: 11 } } },
        y: { grid: { color: 'rgba(58,66,87,0.4)' }, ticks: { color: '#8892A4', font: { size: 11 }, callback: v => '₹' + (v/1000).toFixed(0) + 'k' } }
      }
    }
  });

  // Category bar
  const catCtx = document.getElementById('catBar').getContext('2d');
  if (catBar) catBar.destroy();
  const sorted = Object.entries(catMap).sort((a, b) => b[1] - a[1]).slice(0, 7);
  catBar = new Chart(catCtx, {
    type: 'bar',
    data: {
      labels: sorted.map(s => s[0]),
      datasets: [{ data: sorted.map(s => s[1]), backgroundColor: DONUT_COLORS, borderRadius: 4 }]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: {
        backgroundColor: '#1E2433', bodyColor: '#fff', borderColor: '#3A4257', borderWidth: 1,
        callbacks: { label: ctx => ' ' + formatINR(ctx.raw) }
      }},
      scales: {
        x: { grid: { color: 'rgba(58,66,87,0.4)' }, ticks: { color: '#8892A4', font: { size: 11 }, callback: v => '₹' + (v/1000).toFixed(0) + 'k' } },
        y: { grid: { display: false }, ticks: { color: '#8892A4', font: { size: 11 } } }
      }
    }
  });
}

function getLast6Months() {
  const result = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    result.push({
      key: d.toISOString().slice(0, 7),
      label: d.toLocaleString('en', { month: 'short' })
    });
  }
  return result;
}

// ─── Modal ────────────────────────────────────────────────────────────────────
function openModal(id = null) {
  state.editingId = id;
  const modal = document.getElementById('modal');
  const title = document.getElementById('modal-title');

  if (id) {
    const t = transactions.find(x => x.id === id);
    title.textContent = 'Edit Transaction';
    document.getElementById('m-desc').value = t.desc;
    document.getElementById('m-amount').value = t.amount;
    document.getElementById('m-date').value = t.date;
    document.getElementById('m-type').value = t.type;
    updateModalCats();
    setTimeout(() => { document.getElementById('m-cat').value = t.cat; }, 0);
  } else {
    title.textContent = 'Add Transaction';
    document.getElementById('m-desc').value = '';
    document.getElementById('m-amount').value = '';
    document.getElementById('m-date').value = new Date().toISOString().split('T')[0];
    document.getElementById('m-type').value = 'expense';
    updateModalCats();
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  state.editingId = null;
}

function updateModalCats() {
  const type = document.getElementById('m-type').value;
  const sel = document.getElementById('m-cat');
  sel.innerHTML = CATEGORIES[type].map(c => `<option value="${c}">${c}</option>`).join('');
}

function saveTransaction() {
  const desc   = document.getElementById('m-desc').value.trim();
  const amount = parseFloat(document.getElementById('m-amount').value);
  const date   = document.getElementById('m-date').value;
  const type   = document.getElementById('m-type').value;
  const cat    = document.getElementById('m-cat').value;

  if (!desc || !amount || !date) {
    alert('Please fill in all fields.');
    return;
  }

  if (state.editingId) {
    const idx = transactions.findIndex(t => t.id === state.editingId);
    transactions[idx] = { ...transactions[idx], desc, amount, date, type, cat };
  } else {
    transactions.push({ id: nextId++, desc, amount, date, type, cat });
  }

  persist();
  closeModal();
  refresh();
}

function editTransaction(id) {
  openModal(id);
}

function deleteTransaction(id) {
  if (!confirm('Delete this transaction?')) return;
  transactions = transactions.filter(t => t.id !== id);
  persist();
  refresh();
}

// ─── Export ───────────────────────────────────────────────────────────────────
function exportCSV() {
  const headers = ['ID', 'Description', 'Amount', 'Type', 'Category', 'Date'];
  const rows = transactions.map(t => [t.id, t.desc, t.amount, t.type, t.cat, t.date]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'finio-transactions.csv'; a.click();
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function persist() {
  localStorage.setItem('finio_transactions', JSON.stringify(transactions));
}

function refresh() {
  populateCatFilter();
  updateSummary();
  buildCharts();
  renderRecent();
  if (state.currentPage === 'transactions') renderTransactions();
  if (state.currentPage === 'insights') renderInsights();
}

function formatINR(n) {
  return '₹' + n.toLocaleString('en-IN');
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function catIcon(cat) {
  const icons = {
    'Food & Dining': '🍽', 'Shopping': '🛍', 'Transport': '🚗',
    'Entertainment': '🎬', 'Health': '💊', 'Utilities': '⚡',
    'Rent': '🏠', 'Education': '📚', 'Salary': '💼',
    'Freelance': '💻', 'Investment': '📈', 'Bonus': '🎁', 'Other Income': '💰'
  };
  return icons[cat] || '💳';
}

// Close modal on backdrop click
document.getElementById('modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
