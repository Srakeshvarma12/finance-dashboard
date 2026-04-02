# Finance Dashboard UI

A clean and interactive finance dashboard interface built with React. This project demonstrates frontend development skills including UI design, component structure, state management, and responsive design.

---

## Table of Contents

1. [Overview of Approach](#overview-of-approach)
2. [Features Implemented](#features-implemented)
3. [Setup Instructions](#setup-instructions)
4. [Project Structure](#project-structure)
5. [Tech Stack](#tech-stack)
6. [Testing](#testing)
7. [Assignment Requirements Checklist](#assignment-requirements-checklist)

---

## Overview of Approach

### Why These Technologies?

| Technology | Reason for Use |
|------------|----------------|
| **React 18** | Modern UI library with component-based architecture |
| **TypeScript** | Type safety and better developer experience |
| **Tailwind CSS** | Utility-first styling for rapid development and responsive design |
| **Zustand** | Simple, lightweight state management with built-in persistence |
| **Recharts** | Composable charting library for data visualization |
| **Framer Motion** | Smooth animations for better user experience |

### Design Decisions

1. **Component Structure**: Organized by feature (Dashboard, Transactions, Insights) for better maintainability
2. **State Management**: Used Zustand for global state with localStorage persistence - simpler than Redux
3. **Responsive Design**: Mobile-first approach with breakpoints for mobile, tablet, and desktop
4. **Dark Mode**: Implemented with system preference detection and manual toggle
5. **Mock Data**: Used 30 transactions across 6 months to demonstrate all features

---

## Features Implemented

### 1. Dashboard Overview ✅
- **Summary Cards**: Total Balance, Total Income, Total Expenses with visual gradients
- **Balance Trend Chart**: Area chart showing running balance over time (6 months)
- **Spending Breakdown**: Pie chart showing expenses by category

### 2. Transactions Section ✅
- Display transactions with Date, Description, Category, Type, Amount
- **Filtering**: By category and transaction type
- **Sorting**: By date, amount, or category
- **Search**: Filter by description text
- **CRUD Operations**: Add, Edit, Delete transactions (Admin only)
- **Export**: Download as CSV or JSON

### 3. Role-Based UI ✅
- **Viewer Mode**: Read-only, can view all data
- **Admin Mode**: Can add, edit, and delete transactions
- Role switcher in header with visual indicator
- Role persists across sessions (localStorage)

### 4. Insights Section ✅
- Highest spending category identification
- Monthly comparison (current vs previous month)
- Savings rate calculation
- Smart recommendations based on spending

### 5. State Management ✅
- All transactions stored in Zustand store
- Filters (search, category, type, sort) managed in state
- Role selection persisted
- Data persists in localStorage

### 6. UI/UX Features ✅
- Clean, readable design with consistent styling
- Fully responsive (mobile, tablet, desktop)
- Dark/Light mode with toggle
- Empty state handling when no data matches filters
- Toast notifications for user actions

---

## Setup Instructions

### Prerequisites
- Node.js 18 or higher installed

### Installation

```bash
# Navigate to project directory
cd finance-dashboard

# Install all dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm run dev
```

The app will open at `http://localhost:5173`

### Building for Production

```bash
# Build the project
npm run build

# Preview production build
npm run preview
```

### Running Tests

```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

---

## Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── common/           # Reusable components
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   └── Skeleton.jsx
│   │   ├── Dashboard/
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── BalanceTrendChart.jsx
│   │   │   └── SpendingBreakdown.jsx
│   │   ├── Layout/
│   │   │   ├── Header.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── Layout.jsx
│   │   ├── Insights/
│   │   │   └── InsightsPanel.jsx
│   │   └── Transactions/
│   │       ├── TransactionList.jsx
│   │       ├── TransactionFilters.jsx
│   │       ├── TransactionModal.jsx
│   │       └── ExportButton.jsx
│   ├── store/
│   │   └── useStore.ts       # Zustand state management
│   ├── test/
│   │   ├── setup.ts          # Test configuration
│   │   ├── store.test.ts    # Store unit tests
│   │   └── components.test.tsx
│   ├── types/
│   │   └── index.ts         # TypeScript interfaces
│   ├── data/
│   │   └── mockData.ts      # 30 mock transactions
│   ├── pages/
│   │   └── Dashboard.jsx    # Main page router
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css            # Tailwind imports
├── package.json
├── vite.config.js
├── tsconfig.json
├── vitest.config.js
└── README.md
```

---

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| State Management | Zustand |
| Charts | Recharts |
| Animations | Framer Motion |
| Notifications | Sonner |
| Testing | Vitest |
| Icons | Lucide React |

---

## Testing

This project includes **17 unit tests** covering:

- **Store Tests**: Role management, filters, transactions CRUD, calculations
- **Utility Tests**: Currency formatting, date formatting
- **Component Tests**: Rendering verification

Run tests:
```bash
npm test
```

---

## Assignment Requirements Checklist

| # | Requirement | Status |
|---|-------------|--------|
| 1.1 | Summary cards (Balance, Income, Expenses) | ✅ |
| 1.2 | Time-based visualization (Balance Trend) | ✅ |
| 1.3 | Categorical visualization (Spending Breakdown) | ✅ |
| 2.1 | Transaction list with details | ✅ |
| 2.2 | Simple filtering | ✅ |
| 2.3 | Sorting | ✅ |
| 2.4 | Search | ✅ |
| 3.1 | Viewer role (read-only) | ✅ |
| 3.2 | Admin role (add/edit) | ✅ |
| 3.3 | Role switcher | ✅ |
| 4.1 | Highest spending category | ✅ |
| 4.2 | Monthly comparison | ✅ |
| 4.3 | Useful observations | ✅ |
| 5.1 | Transactions in state | ✅ |
| 5.2 | Filters in state | ✅ |
| 5.3 | Selected role in state | ✅ |
| 6.1 | Clean design | ✅ |
| 6.2 | Responsive on different screens | ✅ |
| 6.3 | Empty data handling | ✅ |
| 7 | Documentation | ✅ |

### Optional Enhancements Implemented

- ✅ Dark mode
- ✅ Data persistence (localStorage)
- ✅ Animations/transitions
- ✅ Export functionality (CSV/JSON)

---

## Design & Creativity

- **Visual Quality**: Clean card-based design with gradient backgrounds
- **Layout**: Sidebar navigation with responsive header
- **Interactions**: Smooth animations on hover, click, and page transitions

## Responsiveness

The dashboard is fully responsive:
- **Mobile**: < 640px - Card-based layouts, hamburger menu
- **Tablet**: 640px - 1024px - 2-column grids
- **Desktop**: > 1024px - Full sidebar, table views, 3-column grids

---

## How to Use

1. **Dashboard View**: Shows financial summary with charts
2. **Transactions View**: Browse, filter, search all transactions
3. **Insights View**: See analytics and recommendations
4. **Role Switching**: Click the user icon in header to switch between:
   - **Viewer**: See data only, no edit buttons
   - **Admin**: Add, edit, delete transactions
5. **Dark Mode**: Click the sun/moon icon to toggle
6. **Export**: Click "Export" button in Transactions to download data

---

Built with using React, TypeScript, and Tailwind CSS