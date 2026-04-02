# Finance Dashboard

A React-based dashboard for tracking income, expenses, and getting insights into your spending habits. Built it as a way to practice frontend development and create something actually useful.

---

## What's Inside

This dashboard has three main sections:

1. **Dashboard** – Shows your total balance, income, and expenses at a glance. There's also a chart tracking your balance over time and a breakdown of spending by category.

2. **Transactions** – A full list of all your transactions. You can filter by category or type (income/expense), sort by date or amount, and search by description. If you're in admin mode, you can add, edit, or delete transactions.

3. **Insights** – Some basic analytics: which category you spend most on, how this month compares to last month, your savings rate, and a few recommendations based on your spending patterns.

---

## Tech Stack

Used these because they work well together and I wanted to keep things simple:

- **React 18** – Component-based UI
- **TypeScript** – Catches bugs early
- **Tailwind CSS** – Fast styling
- **Zustand** – Lightweight state management with localStorage persistence
- **Recharts** – For the charts
- **Framer Motion** – Smooth animations
- **Vite** – Build tool

---

## Getting Started

### Prerequisites

- Node.js 18+

### Install and Run

```bash
cd finance-dashboard
npm install
npm run dev
```

Opens at `http://localhost:5173`.

### Build for Production

```bash
npm run build
npm run preview
```

### Run Tests

```bash
npm test
```

---

## Project Structure

```
src/
├── components/
│   ├── common/           # Reusable bits (EmptyState, ErrorBoundary, Skeleton)
│   ├── Dashboard/        # Summary cards, charts
│   ├── Layout/           # Header, Sidebar
│   ├── Insights/         # Analytics panel
│   └── Transactions/     # List, filters, modals
├── store/
│   └── useStore.ts       # Zustand store
├── test/                 # Unit tests
├── data/
│   └── mockData.ts       # Sample transactions
└── types/
    └── index.ts          # TypeScript types
```

---

## Features

- **Role-based access**: Switch between Viewer (read-only) and Admin (can modify data). Role switches are saved.
- **Dark mode**: Follows your system preference by default, but you can toggle it manually.
- **Filtering & sorting**: Find exactly what you need in the transactions list.
- **Export**: Download your transactions as CSV or JSON.
- **Responsive**: Works on mobile, tablet, and desktop.
- **Persistence**: Your data stays in localStorage, so it's there when you come back.

---

## What I'd Improve

If I were to keep working on this, I'd probably:
- Add actual API integration instead of mock data
- Add user authentication
- Make the charts interactive (drill-down, date range selection)
- Add more detailed budget tracking

---

Questions or suggestions? Feel free to reach out.