import { Grid, Card, CardContent, Typography, Box, useTheme, LinearProgress } from '@mui/material';
import {
  TrendingUpRounded,
  TrendingDownRounded,
  CategoryRounded,
  AccountBalanceRounded,
  SavingsRounded,
  LightbulbRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';
import {
  formatCurrency,
  calculateTotalIncome,
  calculateTotalExpenses,
  getHighestSpendingCategory,
  getMonthlyTotals,
} from '../../utils/helpers';
import { motion } from 'framer-motion';

const MotionCard = motion.create(Card);
const MotionBox = motion.create(Box);

const InsightsSection = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { transactions } = useStore();

  const totalIncome = calculateTotalIncome(transactions);
  const totalExpenses = calculateTotalExpenses(transactions);
  const highestCategory = getHighestSpendingCategory(transactions);

  const currentMonthTotals = getMonthlyTotals(transactions, 2, 2024);
  const previousMonthTotals = getMonthlyTotals(transactions, 1, 2024);

  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  const expenseChange =
    previousMonthTotals.expenses > 0
      ? ((currentMonthTotals.expenses - previousMonthTotals.expenses) / previousMonthTotals.expenses) * 100
      : 0;

  const incomeChange =
    previousMonthTotals.income > 0
      ? ((currentMonthTotals.income - previousMonthTotals.income) / previousMonthTotals.income) * 100
      : 0;

  const insights = [
    {
      title: 'Top Spending',
      value: highestCategory ? highestCategory.name : 'N/A',
      subtitle: highestCategory ? formatCurrency(highestCategory.value) : 'No data',
      icon: <CategoryRounded sx={{ fontSize: 22 }} />,
      color: '#EC4899',
    },
    {
      title: 'Income Change',
      value: `${incomeChange >= 0 ? '+' : ''}${incomeChange.toFixed(1)}%`,
      subtitle: 'vs last month',
      icon: incomeChange >= 0 ? <TrendingUpRounded sx={{ fontSize: 22 }} /> : <TrendingDownRounded sx={{ fontSize: 22 }} />,
      color: incomeChange >= 0 ? '#22C55E' : '#F43F5E',
    },
    {
      title: 'Expense Change',
      value: `${expenseChange >= 0 ? '+' : ''}${expenseChange.toFixed(1)}%`,
      subtitle: 'vs last month',
      icon: expenseChange <= 0 ? <TrendingDownRounded sx={{ fontSize: 22 }} /> : <TrendingUpRounded sx={{ fontSize: 22 }} />,
      color: expenseChange <= 0 ? '#22C55E' : '#F59E0B',
    },
    {
      title: 'Savings Rate',
      value: `${savingsRate.toFixed(0)}%`,
      subtitle: formatCurrency(totalIncome - totalExpenses),
      icon: <SavingsRounded sx={{ fontSize: 22 }} />,
      color: '#8B5CF6',
      showProgress: true,
      progress: savingsRate,
    },
    {
      title: 'Net Position',
      value: formatCurrency(totalIncome - totalExpenses),
      subtitle: 'Total balance',
      icon: <AccountBalanceRounded sx={{ fontSize: 22 }} />,
      color: totalIncome > totalExpenses ? '#0EA5E9' : '#F43F5E',
    },
  ];

  return (
    <Box id="insights" sx={{ scrollMarginTop: '80px' }}>
      {/* Section Header */}
      <MotionBox
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 2 }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(245, 158, 11, 0.3)',
          }}
        >
          <LightbulbRounded sx={{ fontSize: 24, color: 'white' }} />
        </Box>
        <Box>
          <Typography 
            sx={{ 
              fontSize: '0.75rem',
              fontWeight: 700,
              color: 'warning.main',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              mb: 0.25,
            }}
          >
            Analytics
          </Typography>
          <Typography 
            sx={{ 
              fontSize: '1.5rem',
              fontWeight: 800,
              color: 'text.primary',
              letterSpacing: '-0.02em',
            }}
          >
            Financial Insights
          </Typography>
        </Box>
      </MotionBox>

      {/* Insight Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        {insights.map((insight, index) => (
          <Grid item xs={6} sm={4} md={2.4} key={index}>
            <MotionCard
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              sx={{
                height: '100%',
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 4,
                overflow: 'hidden',
                '&:hover': {
                  borderColor: `${insight.color}40`,
                  boxShadow: isDark 
                    ? `0 8px 24px rgba(0, 0, 0, 0.3)`
                    : `0 8px 24px rgba(0, 0, 0, 0.08)`,
                },
                transition: 'all 0.3s ease',
              }}
            >
              <CardContent sx={{ p: 2.5 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    backgroundColor: `${insight.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: insight.color,
                    mb: 2,
                  }}
                >
                  {insight.icon}
                </Box>
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 0.5, letterSpacing: '0.02em' }}>
                  {insight.title}
                </Typography>
                <Typography sx={{ fontSize: '1.25rem', fontWeight: 800, color: 'text.primary', mb: 0.5, letterSpacing: '-0.02em' }}>
                  {insight.value}
                </Typography>
                <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontWeight: 500 }}>
                  {insight.subtitle}
                </Typography>
                {insight.showProgress && (
                  <LinearProgress
                    variant="determinate"
                    value={Math.min(insight.progress, 100)}
                    sx={{
                      mt: 2,
                      height: 6,
                      borderRadius: 3,
                      backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: insight.color,
                        borderRadius: 3,
                      },
                    }}
                  />
                )}
              </CardContent>
            </MotionCard>
          </Grid>
        ))}
      </Grid>

      {/* Monthly Comparison Card */}
      <MotionCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        sx={{
          backgroundColor: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, color: 'text.primary', mb: 3, letterSpacing: '-0.01em' }}>
            Monthly Comparison
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                  border: `1px solid ${theme.palette.divider}`,
                }}
              >
                <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontWeight: 600, mb: 2 }}>
                  February 2024
                </Typography>
                <Box sx={{ display: 'flex', gap: 4 }}>
                  <Box>
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mb: 0.5, fontWeight: 500 }}>Income</Typography>
                    <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: '#22C55E' }}>
                      {formatCurrency(previousMonthTotals.income)}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mb: 0.5, fontWeight: 500 }}>Expenses</Typography>
                    <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: '#F43F5E' }}>
                      {formatCurrency(previousMonthTotals.expenses)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: 3,
                  backgroundColor: isDark ? 'rgba(14, 165, 233, 0.1)' : 'rgba(14, 165, 233, 0.06)',
                  border: `1px solid ${isDark ? 'rgba(14, 165, 233, 0.25)' : 'rgba(14, 165, 233, 0.2)'}`,
                  position: 'relative',
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 2,
                    background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
                    fontSize: '0.6875rem',
                    fontWeight: 700,
                    color: 'white',
                    letterSpacing: '0.02em',
                  }}
                >
                  Current
                </Box>
                <Typography sx={{ fontSize: '0.8125rem', color: '#0EA5E9', fontWeight: 600, mb: 2 }}>
                  March 2024
                </Typography>
                <Box sx={{ display: 'flex', gap: 4 }}>
                  <Box>
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mb: 0.5, fontWeight: 500 }}>Income</Typography>
                    <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: '#22C55E' }}>
                      {formatCurrency(currentMonthTotals.income)}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary', mb: 0.5, fontWeight: 500 }}>Expenses</Typography>
                    <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: '#F43F5E' }}>
                      {formatCurrency(currentMonthTotals.expenses)}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </MotionCard>
    </Box>
  );
};

export default InsightsSection;
