import { useState } from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  useTheme,
  Avatar,
  IconButton,
  Tooltip,
  alpha,
  Chip,
} from '@mui/material';
import {
  GridViewRounded,
  ReceiptLongRounded,
  InsightsRounded,
  KeyboardDoubleArrowLeftRounded,
  KeyboardDoubleArrowRightRounded,
  ShieldRounded,
  VisibilityRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';

const menuItems = [
  { text: 'Dashboard', icon: <GridViewRounded />, section: 'dashboard' },
  { text: 'Transactions', icon: <ReceiptLongRounded />, section: 'transactions' },
  { text: 'Insights', icon: <InsightsRounded />, section: 'insights' },
];

const Sidebar = ({ drawerWidth, collapsedWidth, mobileOpen, onClose, isMobile, isCollapsed, onCollapse }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [activeSection, setActiveSection] = useState('dashboard');
  const { role, setRole } = useStore();

  const currentWidth = isCollapsed ? collapsedWidth : drawerWidth;

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    if (isMobile) {
      onClose();
    }
  };

  const NavItem = ({ item }) => {
    const isActive = activeSection === item.section;
    
    return (
      <ListItem disablePadding sx={{ mb: 0.5 }}>
        <Tooltip title={isCollapsed ? item.text : ''} placement="right" arrow>
          <ListItemButton
            onClick={() => scrollToSection(item.section)}
            sx={{
              borderRadius: 2,
              py: 1.25,
              px: isCollapsed ? 1.5 : 2,
              minHeight: 48,
              justifyContent: isCollapsed ? 'center' : 'flex-start',
              position: 'relative',
              backgroundColor: isActive 
                ? isDark ? alpha('#4F46E5', 0.15) : alpha('#4F46E5', 0.1)
                : 'transparent',
              '&::before': isActive ? {
                content: '""',
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 3,
                height: '60%',
                backgroundColor: '#4F46E5',
                borderRadius: '0 4px 4px 0',
              } : {},
              '&:hover': {
                backgroundColor: isDark ? alpha('#4F46E5', 0.1) : alpha('#4F46E5', 0.06),
              },
              transition: 'all 0.2s ease',
            }}
          >
            <ListItemIcon 
              sx={{ 
                minWidth: isCollapsed ? 0 : 40,
                color: isActive ? '#4F46E5' : 'text.secondary',
                '& svg': { fontSize: 22 },
                transition: 'color 0.2s ease',
              }}
            >
              {item.icon}
            </ListItemIcon>
            {!isCollapsed && (
              <ListItemText 
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'text.primary' : 'text.secondary',
                }}
              />
            )}
          </ListItemButton>
        </Tooltip>
      </ListItem>
    );
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo */}
      <Box
        sx={{
          p: isCollapsed ? 1.5 : 2.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          gap: 1.5,
          borderBottom: `1px solid ${isDark ? '#1F2937' : theme.palette.divider}`,
          minHeight: 72,
        }}
      >
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2.5,
            background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 12px rgba(79, 70, 229, 0.3)',
          }}
        >
          <Typography sx={{ fontSize: '1.125rem', fontWeight: 800, color: '#FFFFFF' }}>
            Z
          </Typography>
        </Box>
        {!isCollapsed && (
          <Typography 
            sx={{ 
              fontSize: '1.25rem', 
              fontWeight: 700, 
              color: 'text.primary', 
              letterSpacing: '-0.02em',
            }}
          >
            Zorvyn
          </Typography>
        )}
      </Box>

      {/* Navigation */}
      <Box sx={{ px: isCollapsed ? 1 : 2, py: 3, flexGrow: 1 }}>
        {!isCollapsed && (
          <Typography 
            sx={{ 
              fontSize: '0.6875rem', 
              fontWeight: 600, 
              color: 'text.secondary', 
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              px: 2,
              mb: 1.5,
            }}
          >
            Menu
          </Typography>
        )}
        <List disablePadding>
          {menuItems.map((item) => (
            <NavItem key={item.text} item={item} />
          ))}
        </List>
      </Box>

      {/* Role Switcher */}
      <Box 
        sx={{ 
          px: isCollapsed ? 1 : 2, 
          pb: 2,
        }}
      >
        {!isCollapsed && (
          <Typography 
            sx={{ 
              fontSize: '0.6875rem', 
              fontWeight: 600, 
              color: 'text.secondary', 
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              px: 2,
              mb: 1.5,
            }}
          >
            Role
          </Typography>
        )}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Tooltip title={isCollapsed ? 'Admin' : ''} placement="right" arrow>
            <Box
              onClick={() => setRole('admin')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: isCollapsed ? 1.5 : 2,
                py: 1,
                borderRadius: 2,
                cursor: 'pointer',
                backgroundColor: role === 'admin' 
                  ? isDark ? alpha('#22C55E', 0.15) : alpha('#22C55E', 0.1)
                  : 'transparent',
                border: role === 'admin' 
                  ? `1px solid ${alpha('#22C55E', 0.3)}`
                  : '1px solid transparent',
                transition: 'all 0.2s ease',
                justifyContent: isCollapsed ? 'center' : 'flex-start',
                '&:hover': {
                  backgroundColor: isDark ? alpha('#22C55E', 0.1) : alpha('#22C55E', 0.06),
                },
              }}
            >
              <ShieldRounded sx={{ fontSize: 18, color: role === 'admin' ? '#22C55E' : 'text.secondary' }} />
              {!isCollapsed && (
                <Typography sx={{ fontSize: '0.8125rem', fontWeight: 500, color: role === 'admin' ? '#22C55E' : 'text.secondary' }}>
                  Admin
                </Typography>
              )}
            </Box>
          </Tooltip>
          <Tooltip title={isCollapsed ? 'Viewer' : ''} placement="right" arrow>
            <Box
              onClick={() => setRole('viewer')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                px: isCollapsed ? 1.5 : 2,
                py: 1,
                borderRadius: 2,
                cursor: 'pointer',
                backgroundColor: role === 'viewer' 
                  ? isDark ? alpha('#9CA3AF', 0.15) : alpha('#9CA3AF', 0.1)
                  : 'transparent',
                border: role === 'viewer' 
                  ? `1px solid ${alpha('#9CA3AF', 0.3)}`
                  : '1px solid transparent',
                transition: 'all 0.2s ease',
                justifyContent: isCollapsed ? 'center' : 'flex-start',
                '&:hover': {
                  backgroundColor: isDark ? alpha('#9CA3AF', 0.1) : alpha('#9CA3AF', 0.06),
                },
              }}
            >
              <VisibilityRounded sx={{ fontSize: 18, color: role === 'viewer' ? 'text.primary' : 'text.secondary' }} />
              {!isCollapsed && (
                <Typography sx={{ fontSize: '0.8125rem', fontWeight: 500, color: role === 'viewer' ? 'text.primary' : 'text.secondary' }}>
                  Viewer
                </Typography>
              )}
            </Box>
          </Tooltip>
        </Box>
      </Box>

      {/* User Profile */}
      <Box 
        sx={{ 
          p: isCollapsed ? 1.5 : 2.5, 
          borderTop: `1px solid ${isDark ? '#1F2937' : theme.palette.divider}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isCollapsed ? 'center' : 'flex-start',
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            width: 36,
            height: 36,
            background: 'linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)',
            color: '#FFFFFF',
            fontSize: '0.8125rem',
            fontWeight: 700,
            boxShadow: '0 2px 8px rgba(6, 182, 212, 0.3)',
          }}
        >
          AS
        </Avatar>
        {!isCollapsed && (
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography 
              sx={{ 
                fontSize: '0.875rem', 
                fontWeight: 600, 
                color: 'text.primary',
              }}
            >
              Amir Siddiqui
            </Typography>
            <Typography 
              sx={{ 
                fontSize: '0.75rem', 
                color: 'text.secondary',
              }}
            >
              {role === 'admin' ? 'Administrator' : 'Viewer'}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Collapse Button - Desktop Only */}
      {!isMobile && (
        <Box 
          sx={{ 
            p: 1.5, 
            borderTop: `1px solid ${isDark ? '#1F2937' : theme.palette.divider}`,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Tooltip title={isCollapsed ? 'Expand' : 'Collapse'} placement="right" arrow>
            <IconButton
              onClick={onCollapse}
              size="small"
              sx={{ 
                width: 36, 
                height: 36,
                backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#000000', 0.04),
                '&:hover': {
                  backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08),
                },
              }}
            >
              {isCollapsed ? (
                <KeyboardDoubleArrowRightRounded sx={{ fontSize: 18 }} />
              ) : (
                <KeyboardDoubleArrowLeftRounded sx={{ fontSize: 18 }} />
              )}
            </IconButton>
          </Tooltip>
        </Box>
      )}
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ 
        width: { lg: currentWidth }, 
        flexShrink: { lg: 0 },
        transition: 'width 0.3s ease',
      }}
    >
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: drawerWidth,
            borderRight: `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: currentWidth,
            transition: 'width 0.3s ease',
            overflowX: 'hidden',
            borderRight: `1px solid ${isDark ? '#1F2937' : theme.palette.divider}`,
            backgroundColor: isDark ? '#0F172A' : theme.palette.background.paper,
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Sidebar;
