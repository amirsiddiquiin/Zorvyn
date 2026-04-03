# Finance Dashboard

A modern, clean, and responsive Finance Dashboard built with React.js and Material UI (MUI) for the **Zorvyn Frontend Developer Intern Assignment**.

![React](https://img.shields.io/badge/React-19.x-61DAFB?logo=react) ![MUI](https://img.shields.io/badge/MUI-v5-007FFF?logo=mui) ![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite) ![Zustand](https://img.shields.io/badge/Zustand-State-orange)

## Overview

This dashboard allows users to visualize and manage their financial data with an intuitive, clean interface. It demonstrates modern frontend development practices including component architecture, state management, responsive design, and thoughtful UI/UX decisions.

## Live Features

### 1. Dashboard Overview
- **Summary Cards**: Total Balance, Income, Expenses, and Net Savings with real trend calculations
- **Balance Trend Chart**: Interactive area chart showing financial progress over 6 months
- **Category Breakdown**: Donut chart with spending breakdown by category

### 2. Transactions Section
- **Transaction Table**: Clean, sortable list with date, description, amount, category, and type
- **Search**: Real-time search by description or category
- **Filters**: Filter by transaction type (Income/Expense) and category
- **Sorting**: Sort by date or amount (ascending/descending)
- **CRUD Operations**: Add, edit, and delete transactions (Admin role only)
- **Export**: Download transactions as CSV or JSON

### 3. Role-Based UI (RBAC Simulation)
- **Admin**: Full access - can add, edit, and delete transactions
- **Viewer**: Read-only access - can view data and apply filters
- Toggle roles via dropdown in the navbar

### 4. Insights Section
- **Highest Spending Category**: Identifies where most money is spent
- **Monthly Comparison**: Compare current vs previous month (income & expenses)
- **Savings Rate**: Visual progress bar showing savings percentage
- **Net Position**: Overall financial health indicator

### 5. Additional Features
- **Dark Mode**: Toggle between light and dark themes
- **LocalStorage Persistence**: Data persists across browser sessions
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Empty States**: Graceful handling of no data scenarios

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Framework (Functional Components + Hooks) |
| Material UI v5 | Component Library & Theming |
| Recharts | Data Visualization (Charts) |
| Zustand | State Management with Persistence |
| Vite | Build Tool & Dev Server |

## Project Structure

```
src/
├── components/
│   ├── Common/           # Reusable UI components
│   │   ├── Layout.jsx    # Main layout wrapper
│   │   ├── Navbar.jsx    # Top navigation bar
│   │   ├── Sidebar.jsx   # Side navigation
│   │   ├── SummaryCard.jsx
│   │   └── EmptyState.jsx
│   ├── Dashboard/        # Dashboard section
│   │   ├── DashboardOverview.jsx
│   │   ├── BalanceChart.jsx
│   │   └── CategoryChart.jsx
│   ├── Transactions/     # Transactions section
│   │   ├── TransactionList.jsx
│   │   ├── TransactionFilters.jsx
│   │   └── TransactionDialog.jsx
│   └── Insights/         # Insights section
│       └── InsightsSection.jsx
├── pages/
│   └── Home.jsx          # Main page composition
├── store/
│   └── useStore.js       # Zustand store with persistence
├── data/
│   └── mockData.js       # Mock transaction data
├── utils/
│   └── helpers.js        # Utility functions
├── theme/
│   └── theme.js          # MUI theme configuration
├── App.jsx
├── main.jsx
└── index.css
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:5173` in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## Design Decisions

### Why Zustand for State Management?
- **Minimal boilerplate** compared to Redux
- Built-in **persistence middleware** for localStorage
- **No provider wrapper** needed
- Clean API for computed values (getters)

### Component Architecture
- **Feature-based organization**: Components grouped by feature (Dashboard, Transactions, Insights)
- **Reusable components**: SummaryCard, EmptyState used across sections
- **Separation of concerns**: Business logic in helpers, UI in components

### UI/UX Approach
- **Clean, minimal design** with consistent spacing (8px grid)
- **Color semantics**: Green = income/positive, Red = expenses/negative, Purple = primary actions
- **Progressive disclosure**: Filters hidden by default, expandable when needed
- **Responsive**: Mobile-first approach with MUI breakpoints
- **Accessibility**: Proper contrast ratios, keyboard navigation support

### Performance Considerations
- Theme memoized with `useMemo` to prevent unnecessary re-renders
- Filters computed on-demand via Zustand selectors
- Charts use ResponsiveContainer for optimal rendering

## Usage Guide

### Switching Roles
Use the dropdown in the navbar to switch between **Admin** and **Viewer** roles.

### Managing Transactions (Admin only)
1. Click **"Add Transaction"** button
2. Fill in the form (date, description, amount, category, type)
3. Click **"Add"** to save
4. Use edit/delete icons in the table to modify existing transactions

### Filtering & Searching
1. Use the search bar to find transactions by description or category
2. Click **"Filters"** to expand filter options
3. Select type (Income/Expense) or category
4. Click **"Clear All"** to reset filters

### Exporting Data
1. Click **"Export"** button
2. Choose **CSV** or **JSON** format
3. File downloads automatically

### Dark Mode
Click the moon/sun icon in the navbar to toggle between light and dark themes.

## Edge Cases Handled

- **Empty states**: Friendly messages when no transactions exist
- **No search results**: Clear indication with reset option
- **Form validation**: Required fields validated before submission
- **Responsive tables**: Horizontal scroll on mobile devices
- **Persistent state**: Data survives page refreshes

## Evaluation Criteria Addressed

| Criteria | Implementation |
|----------|----------------|
| Design & Creativity | Clean, modern UI with consistent color palette and typography |
| Responsiveness | Works on desktop, tablet, and mobile |
| Functionality | All core features implemented (CRUD, filters, charts, RBAC) |
| User Experience | Intuitive navigation, clear feedback, smooth interactions |
| Technical Quality | Modular components, clean code, proper state management |
| State Management | Zustand with persistence for transactions, filters, role, theme |
| Documentation | Comprehensive README with setup, features, and design decisions |
| Attention to Detail | Empty states, form validation, edge case handling |

## Author

Built for the **Zorvyn Frontend Developer Intern Assignment**

---

*This project demonstrates frontend development skills including React.js, Material UI, state management, responsive design, and attention to UI/UX details.*
