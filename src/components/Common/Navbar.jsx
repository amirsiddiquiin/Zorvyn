import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Typography,
  InputBase,
  Badge,
  Avatar,
  Tooltip,
  useTheme,
  alpha,
  Menu,
  MenuItem,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  DarkModeRounded,
  LightModeRounded,
  SearchRounded,
  NotificationsNoneRounded,
  KeyboardCommandKeyRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';

const Navbar = ({ onMenuClick, navbarHeight, sidebarCollapsed, sidebarWidth, collapsedWidth }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { darkMode, toggleDarkMode } = useStore();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: isDark ? alpha('#0F172A', 0.8) : alpha('#FFFFFF', 0.8),
        backdropFilter: 'blur(20px)',
        color: theme.palette.text.primary,
        borderBottom: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.08)}`,
        zIndex: theme.zIndex.drawer + 1,
        left: { lg: sidebarCollapsed ? `${collapsedWidth}px` : `${sidebarWidth}px` },
        width: { lg: `calc(100% - ${sidebarCollapsed ? collapsedWidth : sidebarWidth}px)` },
        transition: 'all 0.3s ease',
      }}
    >
      <Toolbar 
        sx={{ 
          minHeight: `${navbarHeight}px !important`,
          px: { xs: 2, sm: 3 },
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 2,
        }}
      >
        {/* Left Section - Mobile Menu & Search */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          <IconButton
            onClick={onMenuClick}
            sx={{ 
              display: { lg: 'none' },
              color: 'inherit',
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* Search Bar */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#000000', 0.04),
              borderRadius: 3,
              px: 2,
              py: 1,
              flex: 1,
              maxWidth: 400,
              border: `1px solid ${isDark ? '#1F2937' : 'transparent'}`,
              transition: 'all 0.2s ease',
              '&:hover': {
                backgroundColor: isDark ? alpha('#FFFFFF', 0.08) : alpha('#000000', 0.06),
                borderColor: isDark ? '#374151' : alpha('#000000', 0.1),
              },
              '&:focus-within': {
                backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : '#FFFFFF',
                borderColor: '#4F46E5',
                boxShadow: `0 0 0 3px ${alpha('#4F46E5', 0.1)}`,
              },
            }}
          >
            <SearchRounded sx={{ fontSize: 20, color: 'text.secondary' }} />
            <InputBase
              placeholder="Search transactions..."
              sx={{
                flex: 1,
                fontSize: '0.875rem',
                '& input': {
                  padding: 0,
                  '&::placeholder': {
                    color: 'text.secondary',
                    opacity: 1,
                  },
                },
              }}
            />
            <Box
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                gap: 0.5,
                px: 1,
                py: 0.25,
                borderRadius: 1.5,
                backgroundColor: isDark ? alpha('#FFFFFF', 0.08) : alpha('#000000', 0.06),
              }}
            >
              <KeyboardCommandKeyRounded sx={{ fontSize: 12, color: 'text.secondary' }} />
              <Typography sx={{ fontSize: '0.6875rem', color: 'text.secondary', fontWeight: 600 }}>
                K
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Right Section */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {/* Theme Toggle */}
          <Tooltip title={darkMode ? 'Light mode' : 'Dark mode'} arrow>
            <IconButton 
              onClick={toggleDarkMode} 
              sx={{
                width: 40,
                height: 40,
                backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#000000', 0.04),
                '&:hover': {
                  backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08),
                },
              }}
            >
              {darkMode ? (
                <LightModeRounded sx={{ fontSize: 20, color: '#F59E0B' }} />
              ) : (
                <DarkModeRounded sx={{ fontSize: 20 }} />
              )}
            </IconButton>
          </Tooltip>

          {/* Notifications */}
          <Tooltip title="Notifications" arrow>
            <IconButton 
              sx={{
                width: 40,
                height: 40,
                backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#000000', 0.04),
                '&:hover': {
                  backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08),
                },
              }}
            >
              <Badge 
                badgeContent={3} 
                sx={{
                  '& .MuiBadge-badge': {
                    backgroundColor: '#EF4444',
                    color: '#FFFFFF',
                    fontSize: '0.625rem',
                    fontWeight: 700,
                    minWidth: 18,
                    height: 18,
                  },
                }}
              >
                <NotificationsNoneRounded sx={{ fontSize: 20 }} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Profile Avatar */}
          <Tooltip title="Profile" arrow>
            <IconButton 
              onClick={handleProfileClick}
              sx={{ 
                p: 0.5,
                ml: 0.5,
              }}
            >
              <Avatar
                sx={{
                  width: 36,
                  height: 36,
                  background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.05)',
                    boxShadow: '0 4px 12px rgba(79, 70, 229, 0.4)',
                  },
                }}
              >
                AS
              </Avatar>
            </IconButton>
          </Tooltip>

          {/* Profile Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
            PaperProps={{
              sx: {
                mt: 1.5,
                minWidth: 200,
                backgroundColor: isDark ? '#1E293B' : '#FFFFFF',
                border: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.08)}`,
              },
            }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: 'text.primary' }}>
                Amir Siddiqui
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: 'text.secondary' }}>
                amir@zorvyn.com
              </Typography>
            </Box>
            <Divider sx={{ borderColor: isDark ? '#1F2937' : alpha('#000000', 0.08) }} />
            <MenuItem onClick={handleClose}>Profile Settings</MenuItem>
            <MenuItem onClick={handleClose}>Preferences</MenuItem>
            <Divider sx={{ borderColor: isDark ? '#1F2937' : alpha('#000000', 0.08) }} />
            <MenuItem onClick={handleClose} sx={{ color: 'error.main' }}>Sign Out</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
