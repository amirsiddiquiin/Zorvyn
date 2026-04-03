import { Card, CardContent, Typography, Box, useTheme, LinearProgress, alpha } from '@mui/material';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import useStore from '../../store/useStore';
import { getSpendingByCategory, formatCurrency } from '../../utils/helpers';
import { motion } from 'framer-motion';

const MotionCard = motion.create(Card);

const categoryColors = {
  'Food': '#F59E0B',
  'Entertainment': '#8B5CF6',
  'Utilities': '#06B6D4',
  'Transportation': '#3B82F6',
  'Shopping': '#EC4899',
  'Health': '#22C55E',
  'Education': '#6366F1',
  'Housing': '#F43F5E',
  'Income': '#10B981',
};

const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <Box
        sx={{
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          p: 1.5,
          borderRadius: 2,
          border: `1px solid ${isDark ? '#1F2937' : 'rgba(0,0,0,0.08)'}`,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: data.payload.color }} />
          <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: isDark ? '#E5E7EB' : '#1F2937' }}>
            {data.name}
          </Typography>
        </Box>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: isDark ? '#FFFFFF' : '#0F172A', mt: 0.5 }}>
          {formatCurrency(data.value)}
        </Typography>
      </Box>
    );
  }
  return null;
};

const CategoryChart = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { transactions } = useStore();

  const spendingData = getSpendingByCategory(transactions);
  const totalSpending = spendingData.reduce((sum, item) => sum + item.value, 0);

  const chartData = spendingData
    .map((item) => ({
      ...item,
      color: categoryColors[item.name] || '#6B7280',
    }))
    .sort((a, b) => b.value - a.value);

  const topCategory = chartData[0];

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      sx={{
        height: '100%',
        backgroundColor: isDark ? '#111827' : '#FFFFFF',
        border: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.06)}`,
        borderRadius: 4,
        overflow: 'hidden',
      }}
    >
      <CardContent sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 2 }}>
          <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, color: 'text.primary', letterSpacing: '-0.01em' }}>
            Spending Breakdown
          </Typography>
          <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', mt: 0.5 }}>
            Where your money goes
          </Typography>
        </Box>

        {/* Chart */}
        <Box sx={{ width: '100%', height: 200, position: 'relative' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
                animationBegin={0}
                animationDuration={800}
              >
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.color}
                    style={{
                      filter: index === 0 ? `drop-shadow(0 4px 8px ${alpha(entry.color, 0.4)})` : 'none',
                    }}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip isDark={isDark} />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center Label */}
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
            }}
          >
            <Typography sx={{ fontSize: '0.6875rem', color: 'text.secondary', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Total
            </Typography>
            <Typography sx={{ fontSize: '1.5rem', fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
              ${(totalSpending / 1000).toFixed(1)}k
            </Typography>
          </Box>
        </Box>

        {/* Top Category Highlight */}
        {topCategory && (
          <Box
            sx={{
              mt: 2,
              p: 2,
              borderRadius: 3,
              backgroundColor: alpha(topCategory.color, isDark ? 0.15 : 0.1),
              border: `1px solid ${alpha(topCategory.color, 0.2)}`,
            }}
          >
            <Typography sx={{ fontSize: '0.6875rem', color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.5 }}>
              Highest Spending
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: topCategory.color }} />
                <Typography sx={{ fontSize: '0.9375rem', fontWeight: 600, color: 'text.primary' }}>
                  {topCategory.name}
                </Typography>
              </Box>
              <Typography sx={{ fontSize: '0.9375rem', fontWeight: 700, color: topCategory.color }}>
                {formatCurrency(topCategory.value)}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Category List */}
        <Box sx={{ mt: 3 }}>
          {chartData.slice(0, 4).map((item, index) => {
            const percentage = ((item.value / totalSpending) * 100).toFixed(0);
            return (
              <Box key={index} sx={{ mb: index < 3 ? 2 : 0 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: item.color }} />
                    <Typography sx={{ fontSize: '0.8125rem', color: 'text.primary', fontWeight: 500 }}>
                      {item.name}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontWeight: 500 }}>
                      {formatCurrency(item.value)}
                    </Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: item.color, fontWeight: 600, minWidth: 36, textAlign: 'right' }}>
                      {percentage}%
                    </Typography>
                  </Box>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={parseFloat(percentage)}
                  sx={{
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: isDark ? alpha('#FFFFFF', 0.08) : alpha('#000000', 0.06),
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: item.color,
                      borderRadius: 3,
                    },
                  }}
                />
              </Box>
            );
          })}
        </Box>
      </CardContent>
    </MotionCard>
  );
};

export default CategoryChart;
