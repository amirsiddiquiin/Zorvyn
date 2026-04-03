import { Card, CardContent, Typography, Box, useTheme, alpha, ToggleButtonGroup, ToggleButton } from '@mui/material';
import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { balanceTrendData } from '../../data/mockData';
import { motion } from 'framer-motion';

const MotionCard = motion.create(Card);

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <Box
        sx={{
          backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
          p: 2,
          borderRadius: 3,
          border: `1px solid ${isDark ? '#1F2937' : 'rgba(0,0,0,0.08)'}`,
          boxShadow: isDark 
            ? '0 8px 24px rgba(0, 0, 0, 0.4)'
            : '0 8px 24px rgba(0, 0, 0, 0.12)',
        }}
      >
        <Typography sx={{ fontSize: '0.75rem', color: isDark ? '#9CA3AF' : '#64748B', mb: 1.5, fontWeight: 600 }}>
          {label}
        </Typography>
        {payload.map((entry, index) => (
          <Box key={index} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 4, mb: index < payload.length - 1 ? 1 : 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.color }} />
              <Typography sx={{ fontSize: '0.8125rem', color: isDark ? '#E5E7EB' : '#1F2937' }}>
                {entry.name}
              </Typography>
            </Box>
            <Typography sx={{ fontSize: '0.875rem', fontWeight: 700, color: isDark ? '#FFFFFF' : '#0F172A' }}>
              ${entry.value.toLocaleString()}
            </Typography>
          </Box>
        ))}
      </Box>
    );
  }
  return null;
};

const BalanceChart = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [timeRange, setTimeRange] = useState('6M');

  const primaryColor = '#4F46E5';
  const incomeColor = '#22C55E';
  const expenseColor = '#EF4444';

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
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
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography sx={{ fontSize: '1.125rem', fontWeight: 700, color: 'text.primary', letterSpacing: '-0.01em' }}>
              Balance Trend
            </Typography>
            <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', mt: 0.5 }}>
              Track your financial growth over time
            </Typography>
          </Box>
          <ToggleButtonGroup
            value={timeRange}
            exclusive
            onChange={(e, val) => val && setTimeRange(val)}
            size="small"
            sx={{
              '& .MuiToggleButton-root': {
                px: 2,
                py: 0.75,
                fontSize: '0.75rem',
                fontWeight: 600,
                border: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.1)}`,
                color: 'text.secondary',
                '&.Mui-selected': {
                  backgroundColor: alpha(primaryColor, 0.15),
                  color: primaryColor,
                  borderColor: alpha(primaryColor, 0.3),
                  '&:hover': {
                    backgroundColor: alpha(primaryColor, 0.2),
                  },
                },
              },
            }}
          >
            <ToggleButton value="1M">1M</ToggleButton>
            <ToggleButton value="3M">3M</ToggleButton>
            <ToggleButton value="6M">6M</ToggleButton>
            <ToggleButton value="1Y">1Y</ToggleButton>
          </ToggleButtonGroup>
        </Box>

        {/* Chart */}
        <Box sx={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <AreaChart data={balanceTrendData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={primaryColor} stopOpacity={0.25} />
                  <stop offset="50%" stopColor={primaryColor} stopOpacity={0.1} />
                  <stop offset="100%" stopColor={primaryColor} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={incomeColor} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={incomeColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={isDark ? '#1F2937' : 'rgba(0,0,0,0.06)'}
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke={isDark ? '#6B7280' : '#9CA3AF'}
                fontSize={12}
                fontWeight={500}
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis
                stroke={isDark ? '#6B7280' : '#9CA3AF'}
                fontSize={12}
                fontWeight={500}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                tickLine={false}
                axisLine={false}
                width={50}
                dx={-5}
              />
              <Tooltip content={<CustomTooltip isDark={isDark} />} cursor={{ stroke: isDark ? '#374151' : '#E5E7EB', strokeWidth: 1 }} />
              <Area
                type="monotone"
                dataKey="balance"
                stroke={primaryColor}
                fill="url(#balanceGradient)"
                strokeWidth={2.5}
                name="Balance"
                dot={false}
                activeDot={{ r: 6, fill: primaryColor, stroke: isDark ? '#111827' : '#FFFFFF', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="income"
                stroke={incomeColor}
                fill="url(#incomeGradient)"
                strokeWidth={2}
                name="Income"
                dot={false}
                activeDot={{ r: 5, fill: incomeColor, stroke: isDark ? '#111827' : '#FFFFFF', strokeWidth: 2 }}
              />
              <Area
                type="monotone"
                dataKey="expenses"
                stroke={expenseColor}
                fill="transparent"
                strokeWidth={2}
                strokeDasharray="5 5"
                name="Expenses"
                dot={false}
                activeDot={{ r: 5, fill: expenseColor, stroke: isDark ? '#111827' : '#FFFFFF', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Box>

        {/* Legend */}
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 4, mt: 3, pt: 2, borderTop: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.06)}` }}>
          {[
            { label: 'Balance', color: primaryColor, type: 'solid' },
            { label: 'Income', color: incomeColor, type: 'solid' },
            { label: 'Expenses', color: expenseColor, type: 'dashed' },
          ].map((item) => (
            <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <Box 
                sx={{ 
                  width: 24, 
                  height: 3, 
                  borderRadius: 1, 
                  backgroundColor: item.type === 'solid' ? item.color : 'transparent',
                  border: item.type === 'dashed' ? `2px dashed ${item.color}` : 'none',
                }} 
              />
              <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary', fontWeight: 500 }}>
                {item.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </CardContent>
    </MotionCard>
  );
};

export default BalanceChart;
