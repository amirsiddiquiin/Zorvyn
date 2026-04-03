// Mock transaction data for the finance dashboard
export const mockTransactions = [
  { id: 1, date: '2024-03-01', description: 'Salary', amount: 5000, category: 'Income', type: 'income' },
  { id: 2, date: '2024-03-02', description: 'Grocery Shopping', amount: 150, category: 'Food', type: 'expense' },
  { id: 3, date: '2024-03-03', description: 'Netflix Subscription', amount: 15, category: 'Entertainment', type: 'expense' },
  { id: 4, date: '2024-03-04', description: 'Electric Bill', amount: 120, category: 'Utilities', type: 'expense' },
  { id: 5, date: '2024-03-05', description: 'Freelance Project', amount: 800, category: 'Income', type: 'income' },
  { id: 6, date: '2024-03-06', description: 'Restaurant Dinner', amount: 65, category: 'Food', type: 'expense' },
  { id: 7, date: '2024-03-07', description: 'Gas Station', amount: 45, category: 'Transportation', type: 'expense' },
  { id: 8, date: '2024-03-08', description: 'Online Course', amount: 199, category: 'Education', type: 'expense' },
  { id: 9, date: '2024-03-09', description: 'Gym Membership', amount: 50, category: 'Health', type: 'expense' },
  { id: 10, date: '2024-03-10', description: 'Coffee Shop', amount: 25, category: 'Food', type: 'expense' },
  { id: 11, date: '2024-03-11', description: 'Investment Returns', amount: 350, category: 'Income', type: 'income' },
  { id: 12, date: '2024-03-12', description: 'Phone Bill', amount: 80, category: 'Utilities', type: 'expense' },
  { id: 13, date: '2024-03-13', description: 'Shopping Mall', amount: 220, category: 'Shopping', type: 'expense' },
  { id: 14, date: '2024-03-14', description: 'Uber Rides', amount: 35, category: 'Transportation', type: 'expense' },
  { id: 15, date: '2024-03-15', description: 'Bonus', amount: 1000, category: 'Income', type: 'income' },
  { id: 16, date: '2024-02-01', description: 'Salary', amount: 5000, category: 'Income', type: 'income' },
  { id: 17, date: '2024-02-03', description: 'Rent Payment', amount: 1200, category: 'Housing', type: 'expense' },
  { id: 18, date: '2024-02-05', description: 'Grocery Shopping', amount: 180, category: 'Food', type: 'expense' },
  { id: 19, date: '2024-02-08', description: 'Internet Bill', amount: 60, category: 'Utilities', type: 'expense' },
  { id: 20, date: '2024-02-10', description: 'Movie Tickets', amount: 30, category: 'Entertainment', type: 'expense' },
  { id: 21, date: '2024-02-12', description: 'Freelance Work', amount: 600, category: 'Income', type: 'income' },
  { id: 22, date: '2024-02-15', description: 'Medical Checkup', amount: 150, category: 'Health', type: 'expense' },
  { id: 23, date: '2024-02-18', description: 'Book Purchase', amount: 45, category: 'Education', type: 'expense' },
  { id: 24, date: '2024-02-20', description: 'Clothing', amount: 180, category: 'Shopping', type: 'expense' },
  { id: 25, date: '2024-02-25', description: 'Side Project Income', amount: 400, category: 'Income', type: 'income' },
  { id: 26, date: '2024-01-01', description: 'Salary', amount: 5000, category: 'Income', type: 'income' },
  { id: 27, date: '2024-01-05', description: 'New Year Party', amount: 200, category: 'Entertainment', type: 'expense' },
  { id: 28, date: '2024-01-10', description: 'Rent Payment', amount: 1200, category: 'Housing', type: 'expense' },
  { id: 29, date: '2024-01-15', description: 'Grocery Shopping', amount: 160, category: 'Food', type: 'expense' },
  { id: 30, date: '2024-01-20', description: 'Car Insurance', amount: 300, category: 'Transportation', type: 'expense' },
];

// Categories with colors for charts
export const categories = [
  { name: 'Food', color: '#FF6384' },
  { name: 'Entertainment', color: '#36A2EB' },
  { name: 'Utilities', color: '#FFCE56' },
  { name: 'Transportation', color: '#4BC0C0' },
  { name: 'Shopping', color: '#9966FF' },
  { name: 'Health', color: '#FF9F40' },
  { name: 'Education', color: '#C9CBCF' },
  { name: 'Housing', color: '#7C4DFF' },
  { name: 'Income', color: '#00C853' },
];

// Balance trend data for line chart (6 months for better visualization)
export const balanceTrendData = [
  { month: 'Oct', balance: 4200, income: 4800, expenses: 2100 },
  { month: 'Nov', balance: 6100, income: 5200, expenses: 1900 },
  { month: 'Dec', balance: 7800, income: 5500, expenses: 2200 },
  { month: 'Jan', balance: 8500, income: 5000, expenses: 1860 },
  { month: 'Feb', balance: 12645, income: 6000, expenses: 1845 },
  { month: 'Mar', balance: 18841, income: 7150, expenses: 1004 },
];

// Monthly comparison data
export const monthlyComparison = {
  currentMonth: {
    name: 'March 2024',
    income: 7150,
    expenses: 1004,
  },
  previousMonth: {
    name: 'February 2024',
    income: 6000,
    expenses: 1845,
  },
};
