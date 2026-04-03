import { Grid, Box, Typography } from '@mui/material';
import {
  AccountBalanceWalletRounded,
  TrendingUpRounded,
  TrendingDownRounded,
  SavingsRounded,
} from '@mui/icons-material';
import SummaryCard from '../Common/SummaryCard';
import BalanceChart from './BalanceChart';
import CategoryChart from './CategoryChart';
import useStore from '../../store/useStore';
import {
  formatCurrency,
  calculateTotalIncome,
  calculateTotalExpenses,
  calculateBalance,
  getMonthlyTotals,
} from '../../utils/helpers';

const DashboardOverview = () => {
  const { transactions } = useStore();

  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const balance = calculateBalance(transactions);
  const savings = totalIncome - totalExpenses;

  const currentMonth = getMonthlyTotals(transactions, 2, 2024);
  const previousMonth = getMonthlyTotals(transactions, 1, 2024);

  const incomeChange = previousMonth.income > 0 
    ? ((currentMonth.income - previousMonth.income) / previousMonth.income * 100).toFixed(1)
    : 0;
  
  const expenseChange = previousMonth.expenses > 0 
    ? ((currentMonth.expenses - previousMonth.expenses) / previousMonth.expenses * 100).toFixed(1)
    : 0;

  const summaryCards = [
    {
      title: 'Total Balance',
      value: formatCurrency(balance),
      icon: <AccountBalanceWalletRounded />,
      trend: 'up',
      trendValue: '+12.5%',
      color: '#4F46E5',
      isHighlighted: true,
    },
    {
      title: 'Total Income',
      value: formatCurrency(totalIncome),
      icon: <TrendingUpRounded />,
      trend: incomeChange >= 0 ? 'up' : 'down',
      trendValue: `${incomeChange >= 0 ? '+' : ''}${incomeChange}%`,
      color: '#22C55E',
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(totalExpenses),
      icon: <TrendingDownRounded />,
      trend: expenseChange <= 0 ? 'up' : 'down',
      trendValue: `${expenseChange >= 0 ? '+' : ''}${expenseChange}%`,
      color: '#EF4444',
    },
    {
      title: 'Net Savings',
      value: formatCurrency(savings),
      icon: <SavingsRounded />,
      trend: savings > 0 ? 'up' : 'down',
      trendValue: `${((savings / totalIncome) * 100).toFixed(1)}%`,
      color: '#06B6D4',
    },
  ];

  return (
    <Box id="dashboard">
      {/* Summary Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {summaryCards.map((card, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <SummaryCard {...card} />
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={2.5}>
        <Grid item xs={12} lg={8}>
          <BalanceChart />
        </Grid>
        <Grid item xs={12} lg={4}>
          <CategoryChart />
        </Grid>
      </Grid>
    </Box>
  );
};

export default DashboardOverview;
