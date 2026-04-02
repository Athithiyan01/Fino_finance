# Finio — Finance Dashboard

A clean, dark-themed personal finance dashboard built with plain HTML, CSS, and JavaScript, styled with Tailwind CSS.

---

## Quick Start

No build step required. Just open the file:

```bash
# Option 1: Open directly
open index.html

# Option 2: Serve locally (recommended)
npx serve .
# or
python3 -m http.server 8080
```

Then visit `http://localhost:8080` in your browser.

---

## Features

### Dashboard Overview
- **Summary cards** — Total Balance, Income, and Expenses computed from all transactions
- **Balance Trend chart** — Line chart showing balance, income, and expense trends over 3, 6, or 12 months (switchable)
- **Spending Breakdown** — Donut chart with category-wise expense distribution and legend
- **Recent Transactions** — Last 6 transactions with category icons and color-coded amounts

### Transactions Section
- Full transaction list with date, description, category, type, and amount
- **Search** — Filter by description or category name
- **Filter by type** — Income / Expense / All
- **Filter by category** — Dropdown of all available categories
- **Sort** — Newest, Oldest, Highest Amount, Lowest Amount
- **Empty state** — Graceful message when no results match

### Role-Based UI (Frontend Simulated)
Switch roles via the dropdown in the top-right corner:

| Feature            | Admin | Viewer |
|--------------------|-------|--------|
| Add transaction    | ✅    | ❌     |
| Edit transaction   | ✅    | ❌     |
| Delete transaction | ✅    | ❌     |
| Export CSV         | ✅    | ❌     |
| View all data      | ✅    | ✅     |

### Insights Section
- **6 insight cards** — Top spending category, savings rate, best month, average monthly expense, transaction count, surplus/deficit status
- **Monthly Income vs Expenses** — Grouped bar chart for last 6 months
- **Category Breakdown** — Horizontal bar chart showing spending per category

### Additional Features
- **Data Persistence** — All added/edited/deleted transactions are saved to `localStorage` and persist across sessions
- **CSV Export** — Admin can download all transaction data as a `.csv` file
- **Mobile Responsive** — Collapsible sidebar on small screens with overlay

---

## Project Structure

```
finance-dashboard/
├── index.html   # App shell, layout, and page templates
├── style.css    # Custom styles, animations, nav states
├── data.js      # Mock transactions and category/color config
├── app.js       # All application logic, rendering, charts
└── README.md
```

---

## Tech Stack

- **HTML5** — Semantic structure, no framework
- **Tailwind CSS** (CDN) — Utility-first styling with custom theme config
- **Chart.js** (CDN) — Line, doughnut, and bar charts
- **Google Fonts** — Syne (display) + DM Sans (body)
- **Vanilla JS** — No build tools, no dependencies to install

---

## Design Decisions

- **Dark theme** with a lime green (`#C6F135`) accent — high contrast, finance-appropriate
- **Syne** for headings gives the UI a modern, editorial feel
- **Color-coded categories** with matching badge backgrounds for quick visual scanning
- **Modular render functions** — each page re-renders from state, making the data flow easy to follow
- **localStorage persistence** — transactions added/edited in the session survive page reloads

---

## Assumptions Made

- Currency is INR (Indian Rupees) — formatted with `en-IN` locale
- The "balance" is the net of all income minus all expenses across all time
- Trend chart uses real calendar months, so months with no data show as zero
- Role switching is UI-only (no authentication); state resets on page reload

---

## Optional Enhancements Included

- ✅ Data persistence (localStorage)
- ✅ Export functionality (CSV)
- ✅ Dark mode (always-on dark theme)
- ✅ Animations and transitions (page transitions, card entrances, modal animation)
