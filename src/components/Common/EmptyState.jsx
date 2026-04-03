import { Box, Typography, useTheme } from '@mui/material';
import { SearchOffRounded, InboxRounded } from '@mui/icons-material';
import { motion } from 'framer-motion';

const MotionBox = motion.create(Box);

const EmptyState = ({ type = 'noData' }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const config = {
    noData: {
      icon: <InboxRounded sx={{ fontSize: 32, color: '#6366F1' }} />,
      title: 'No transactions yet',
      description: 'Start adding transactions to track your finances.',
      gradient: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(139, 92, 246, 0.1) 100%)',
    },
    noResults: {
      icon: <SearchOffRounded sx={{ fontSize: 32, color: '#F59E0B' }} />,
      title: 'No results found',
      description: 'Try adjusting your search or filters to find what you\'re looking for.',
      gradient: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15) 0%, rgba(217, 119, 6, 0.1) 100%)',
    },
  };

  const { icon, title, description, gradient } = config[type];

  return (
    <MotionBox
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 10,
        px: 4,
      }}
    >
      <MotionBox
        animate={{ 
          scale: [1, 1.05, 1],
        }}
        transition={{ 
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        sx={{
          width: 80,
          height: 80,
          borderRadius: 4,
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
          border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
        }}
      >
        {icon}
      </MotionBox>
      <Typography
        sx={{
          fontSize: '1.125rem',
          fontWeight: 700,
          color: 'text.primary',
          mb: 1,
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </Typography>
      <Typography
        sx={{
          fontSize: '0.875rem',
          color: 'text.secondary',
          textAlign: 'center',
          maxWidth: 300,
          lineHeight: 1.6,
        }}
      >
        {description}
      </Typography>
    </MotionBox>
  );
};

export default EmptyState;
