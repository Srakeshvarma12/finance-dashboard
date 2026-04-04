# Finance Dashboard

I've been working on this dashboard to get a clearer picture of my finances. It's a React app that tracks income, expenses, and gives me some insights into spending habits. Not production-ready or connected to any bank APIs, but it does the job for what I needed.

---

## What It Does

The app has three main sections:

**1. Dashboard** - The main view with:
- Summary cards showing total balance, income, and expenses
- Monthly budget tracker with a visual ring chart (you can set your own budget or use the auto-calculated one)
- Balance trend chart - toggle between weekly and monthly views
- Spending breakdown by category (pie chart)
- Recent transactions widget showing latest activity

**2. Transactions** - Full list of transactions with:
- Date, amount, description, category, and type (income/expense)
- Search by description (press "/" to quickly focus the search)
- Filters for category, type, and date range
- Quick date filters - Today, Last 7 days, Last 30 days, This Month, Last Month
- Sort by date, amount, or category
- Export to CSV or JSON

In admin mode, you can add, edit, and delete transactions. There's also a floating quick-add button (press "N" when in admin mode).

**3. Insights** - Analytics and recommendations:
- Highest spending category
- Monthly comparison (this month vs last month)
- Savings rate calculation
- Top categories bar chart
- Quick stats - total transactions, income/expense counts
- Personalized financial tips based on your data

---

## How I Built It

I used what works well and keeps things simple:

- **React** - For the UI components
- **Tailwind CSS** - For styling without writing custom CSS
- **Zustand** - For state management with localStorage persistence
- **Recharts** - For the charts
- **Framer Motion** - For smooth animations and transitions
- **Vite** - As the build tool

---

## Getting It Running

You'll need Node.js 18 or higher.

```bash
cd finance-dashboard
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

For production build:

```bash
npm run build
npm run preview
```

---

## Project Layout

```
src/
├── components/
│   ├── common/        # EmptyState, ErrorBoundary, Skeleton
│   ├── Dashboard/     # SummaryCards, charts, BudgetProgress, RecentTransactions
│   ├── Layout/       # Header, Sidebar, QuickAddButton
│   ├── Insights/     # InsightsPanel with analytics
│   └── Transactions/ # List, filters, modal, export
├── store/
│   └── useStore.js   # Zustand store with all state
├── test/             # Unit tests
├── data/
│   └── mockData.js   # Sample transaction data
├── App.jsx
└── main.jsx
```

---

## Features I've Added

- **Role-based access** - Switch between "Viewer" (read-only) and "Admin" (can modify data) using the dropdown in the header.
- **Dark mode** - Toggle manually or goes with your system preference.
- **Glassmorphism UI** - Added some subtle glass effects on the header and buttons for a more polished look.
- **Data persistence** - Everything saves to localStorage - your data stays when you come back.
- **Export functionality** - Download transactions as CSV or JSON.
- **Responsive design** - Works on mobile, tablet, and desktop. Transaction list switches from table to card view on smaller screens.
- **Empty states** - Custom animated messages when there's no data or no search results.
- **Error handling** - Error boundaries to prevent the whole app from crashing.
- **Keyboard shortcuts** - Press "/" to search, "N" to add new transaction (admin only), "Esc" to close modals.
- **Custom budget** - Set your own monthly budget limit in the dashboard.
- **Quick date filters** - One-click filters for common date ranges.
- **Period toggle** - Switch the balance chart between weekly and monthly views.
- **Recent transactions** - Quick view of latest activity right on the dashboard.
- **Budget progress ring** - Visual circular chart showing budget usage with color-coded status.

---

## Testing

Run the tests with:

```bash
npm test
```

I've written tests for the store (filters, transactions, calculations) and some component tests. All 17 tests pass.

---

## What I Might Add Next

If I keep working on this:

- Connect to a real backend API
- Add user authentication
- More interactive charts with drill-down
- Budget alerts and notifications
- Recurring transactions

---

That's the gist of it. It's a straightforward dashboard that does what it needs to do. Feel free to look around or tweak things however you like.