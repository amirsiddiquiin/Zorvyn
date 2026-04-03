import { Box, Typography } from '@mui/material';
import DashboardOverview from '../components/Dashboard/DashboardOverview';
import TransactionList from '../components/Transactions/TransactionList';
import InsightsSection from '../components/Insights/InsightsSection';

const Home = () => {
  
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography 
          sx={{ 
            fontSize: '0.875rem',
            color: 'text.secondary',
            mb: 0.5,
          }}
        >
          {greeting()}, Amir · {today}
        </Typography>
        <Typography 
          sx={{ 
            fontSize: '1.5rem',
            fontWeight: 600, 
            color: 'text.primary',
          }}
        >
          Dashboard
        </Typography>
      </Box>

      {/* Main Content Sections */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <DashboardOverview />
        <TransactionList />
        <InsightsSection />
      </Box>
    </Box>
  );
};

export default Home;
