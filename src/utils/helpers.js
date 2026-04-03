// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// Format date
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Calculate total income
export const calculateTotalIncome = (transactions) => {
  return transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
};

// Calculate total expenses
export const calculateTotalExpenses = (transactions) => {
  return transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
};

// Calculate balance
export const calculateBalance = (transactions) => {
  return calculateTotalIncome(transactions) - calculateTotalExpenses(transactions);
};

// Get spending by category
export const getSpendingByCategory = (transactions) => {
  const expenses = transactions.filter((t) => t.type === 'expense');
  const categoryMap = {};

  expenses.forEach((t) => {
    if (categoryMap[t.category]) {
      categoryMap[t.category] += t.amount;
    } else {
      categoryMap[t.category] = t.amount;
    }
  });

  return Object.entries(categoryMap).map(([name, value]) => ({
    name,
    value,
  }));
};

// Get highest spending category
export const getHighestSpendingCategory = (transactions) => {
  const spending = getSpendingByCategory(transactions);
  if (spending.length === 0) return null;
  return spending.reduce((max, cat) => (cat.value > max.value ? cat : max));
};

// Filter transactions
export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.description.toLowerCase().includes(searchLower) ||
        t.category.toLowerCase().includes(searchLower)
    );
  }

  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter((t) => t.type === filters.type);
  }

  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter((t) => t.category === filters.category);
  }

  return filtered;
};

// Sort transactions
export const sortTransactions = (transactions, sortBy, sortOrder) => {
  return [...transactions].sort((a, b) => {
    let comparison = 0;

    if (sortBy === 'date') {
      comparison = new Date(a.date) - new Date(b.date);
    } else if (sortBy === 'amount') {
      comparison = a.amount - b.amount;
    }

    return sortOrder === 'asc' ? comparison : -comparison;
  });
};

// Get unique categories from transactions
export const getUniqueCategories = (transactions) => {
  return [...new Set(transactions.map((t) => t.category))];
};

// Calculate monthly totals
export const getMonthlyTotals = (transactions, month, year) => {
  const monthTransactions = transactions.filter((t) => {
    const date = new Date(t.date);
    return date.getMonth() === month && date.getFullYear() === year;
  });

  return {
    income: calculateTotalIncome(monthTransactions),
    expenses: calculateTotalExpenses(monthTransactions),
  };
};

// Export transactions to CSV
export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Amount', 'Category', 'Type'];
  const rows = transactions.map((t) => [
    t.date,
    t.description,
    t.amount,
    t.category,
    t.type,
  ]);

  const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'transactions.csv';
  link.click();
  URL.revokeObjectURL(url);
};

// Export transactions to JSON
export const exportToJSON = (transactions) => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'transactions.json';
  link.click();
  URL.revokeObjectURL(url);
};

// Generate unique ID
export const generateId = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9);
};
