import { Card, CardContent, Typography, Box, useTheme, alpha } from '@mui/material';
import { TrendingUpRounded, TrendingDownRounded } from '@mui/icons-material';
import { motion } from 'framer-motion';

const MotionCard = motion.create(Card);

const SummaryCard = ({ title, value, icon, trend, trendValue, color, isHighlighted }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const isPositive = trend === 'up';
  
  const cardColor = color || '#4F46E5';

  return (
    <MotionCard
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      sx={{
        height: '100%',
        backgroundColor: isHighlighted 
          ? isDark ? alpha(cardColor, 0.15) : alpha(cardColor, 0.08)
          : isDark ? '#111827' : '#FFFFFF',
        border: `1px solid ${isHighlighted 
          ? alpha(cardColor, 0.3) 
          : isDark ? '#1F2937' : alpha('#000000', 0.06)}`,
        borderRadius: 4,
        position: 'relative',
        overflow: 'hidden',
        backdropFilter: 'blur(20px)',
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: alpha(cardColor, 0.5),
          boxShadow: isDark 
            ? `0 20px 40px -12px ${alpha(cardColor, 0.3)}`
            : `0 20px 40px -12px ${alpha(cardColor, 0.2)}`,
        },
        '&::before': isHighlighted ? {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: `linear-gradient(90deg, ${cardColor} 0%, ${alpha(cardColor, 0.5)} 100%)`,
        } : {},
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2.5 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              background: `linear-gradient(135deg, ${cardColor} 0%, ${alpha(cardColor, 0.7)} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              boxShadow: `0 4px 14px ${alpha(cardColor, 0.4)}`,
              '& svg': { fontSize: 24 },
            }}
          >
            {icon}
          </Box>
          {trendValue && (
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 0.5,
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                backgroundColor: isPositive 
                  ? isDark ? alpha('#22C55E', 0.15) : alpha('#22C55E', 0.1)
                  : isDark ? alpha('#EF4444', 0.15) : alpha('#EF4444', 0.1),
              }}
            >
              {isPositive ? (
                <TrendingUpRounded sx={{ fontSize: 16, color: '#22C55E' }} />
              ) : (
                <TrendingDownRounded sx={{ fontSize: 16, color: '#EF4444' }} />
              )}
              <Typography 
                sx={{ 
                  fontSize: '0.75rem', 
                  fontWeight: 600,
                  color: isPositive ? '#22C55E' : '#EF4444',
                }}
              >
                {trendValue}
              </Typography>
            </Box>
          )}
        </Box>
        
        <Typography
          sx={{
            fontSize: '0.8125rem',
            fontWeight: 500,
            color: 'text.secondary',
            mb: 0.75,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}
        >
          {title}
        </Typography>
        <Typography
          sx={{
            fontSize: '1.75rem',
            fontWeight: 700,
            color: 'text.primary',
            letterSpacing: '-0.02em',
          }}
        >
          {value}
        </Typography>
      </CardContent>
    </MotionCard>
  );
};

export default SummaryCard;
