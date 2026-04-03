import { createTheme, alpha } from '@mui/material/styles';

export const getTheme = (mode) => {
  const isDark = mode === 'dark';
  
  // Premium Fintech Color Palette - Stripe/Revolut inspired
  const colors = {
    primary: '#4F46E5',      // Indigo - trust & modern feel
    primaryLight: '#6366F1', // Lighter indigo
    primaryDark: '#4338CA',  // Darker indigo
    secondary: '#06B6D4',    // Cyan - freshness & data highlights
    secondaryLight: '#22D3EE',
    secondaryDark: '#0891B2',
    success: '#22C55E',      // Income green
    successLight: '#4ADE80',
    successDark: '#16A34A',
    warning: '#F59E0B',
    warningLight: '#FBBF24',
    warningDark: '#D97706',
    error: '#EF4444',        // Expense red
    errorLight: '#F87171',
    errorDark: '#DC2626',
    info: '#3B82F6',
    infoLight: '#60A5FA',
    infoDark: '#2563EB',
  };

  const lightBg = {
    default: '#F8FAFC',
    paper: '#FFFFFF',
    subtle: '#F1F5F9',
    muted: '#E2E8F0',
    elevated: '#FFFFFF',
  };

  const darkBg = {
    default: '#0F172A',      // Dark navy for premium feel
    paper: '#1E293B',        // Slightly lighter than background
    subtle: '#334155',       // For subtle backgrounds
    muted: '#475569',        // For muted elements
    elevated: '#1E293B',     // For elevated surfaces
  };

  const bg = isDark ? darkBg : lightBg;

  return createTheme({
    palette: {
      mode,
      primary: {
        main: colors.primary,
        light: colors.primaryLight,
        dark: colors.primaryDark,
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: colors.secondary,
        light: colors.secondaryLight,
        dark: colors.secondaryDark,
        contrastText: '#FFFFFF',
      },
      success: {
        main: colors.success,
        light: colors.successLight,
        dark: colors.successDark,
        contrastText: '#FFFFFF',
      },
      error: {
        main: colors.error,
        light: colors.errorLight,
        dark: colors.errorDark,
        contrastText: '#FFFFFF',
      },
      warning: {
        main: colors.warning,
        light: colors.warningLight,
        dark: colors.warningDark,
        contrastText: '#FFFFFF',
      },
      info: {
        main: colors.info,
        light: colors.infoLight,
        dark: colors.infoDark,
        contrastText: '#FFFFFF',
      },
      background: {
        default: bg.default,
        paper: bg.paper,
        subtle: bg.subtle,
        muted: bg.muted,
      },
      text: {
        primary: isDark ? '#E5E7EB' : '#0F172A',
        secondary: isDark ? '#9CA3AF' : '#64748B',
        disabled: isDark ? '#6B7280' : '#CBD5E1',
      },
      divider: isDark ? '#1F2937' : alpha('#000000', 0.08),
      action: {
        hover: isDark ? alpha('#FFFFFF', 0.05) : alpha('#000000', 0.04),
        selected: isDark ? alpha(colors.primary, 0.15) : alpha(colors.primary, 0.1),
        focus: isDark ? alpha(colors.primary, 0.2) : alpha(colors.primary, 0.15),
        disabled: isDark ? alpha('#FFFFFF', 0.3) : alpha('#000000', 0.26),
        disabledBackground: isDark ? alpha('#FFFFFF', 0.12) : alpha('#000000', 0.12),
      },
    },
    typography: {
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      h1: {
        fontSize: '2.5rem',
        fontWeight: 800,
        lineHeight: 1.15,
        letterSpacing: '-0.03em',
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.025em',
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 700,
        lineHeight: 1.25,
        letterSpacing: '-0.02em',
      },
      h4: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.015em',
      },
      h5: {
        fontSize: '1.125rem',
        fontWeight: 600,
        lineHeight: 1.35,
        letterSpacing: '-0.01em',
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      subtitle1: {
        fontSize: '1rem',
        fontWeight: 500,
        lineHeight: 1.5,
      },
      subtitle2: {
        fontSize: '0.875rem',
        fontWeight: 500,
        lineHeight: 1.5,
      },
      body1: {
        fontSize: '0.9375rem',
        lineHeight: 1.6,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.6,
      },
      caption: {
        fontSize: '0.75rem',
        fontWeight: 500,
        lineHeight: 1.5,
        letterSpacing: '0.02em',
      },
      overline: {
        fontSize: '0.6875rem',
        fontWeight: 700,
        lineHeight: 1.5,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '0.875rem',
        letterSpacing: '0.01em',
      },
    },
    shape: {
      borderRadius: 16,
    },
    shadows: [
      'none',
      isDark 
        ? '0 1px 2px 0 rgba(0, 0, 0, 0.5)' 
        : '0 1px 3px 0 rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.06)',
      isDark
        ? '0 2px 4px 0 rgba(0, 0, 0, 0.5)'
        : '0 4px 6px -1px rgba(0, 0, 0, 0.07), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
      isDark
        ? '0 4px 8px -2px rgba(0, 0, 0, 0.6)'
        : '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.05)',
      isDark
        ? '0 8px 16px -4px rgba(0, 0, 0, 0.6)'
        : '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      isDark
        ? '0 16px 32px -8px rgba(0, 0, 0, 0.7)'
        : '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
      isDark
        ? '0 24px 48px -12px rgba(0, 0, 0, 0.8)'
        : '0 25px 50px -12px rgba(0, 0, 0, 0.2)',
      ...Array(18).fill('none'),
    ],
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
            '&::-webkit-scrollbar': {
              width: '8px',
              height: '8px',
            },
            '&::-webkit-scrollbar-thumb': {
              backgroundColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
              borderRadius: '4px',
              '&:hover': {
                backgroundColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
              },
            },
            '&::-webkit-scrollbar-track': {
              backgroundColor: 'transparent',
            },
          },
        },
      },
      MuiButton: {
        defaultProps: {
          disableElevation: true,
        },
        styleOverrides: {
          root: {
            borderRadius: 10,
            padding: '10px 20px',
            fontWeight: 600,
            fontSize: '0.875rem',
            transition: 'all 0.2s ease',
          },
          contained: {
            boxShadow: 'none',
            '&:hover': {
              boxShadow: `0 4px 14px ${alpha(colors.primary, 0.4)}`,
              transform: 'translateY(-1px)',
            },
          },
          containedPrimary: {
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
            '&:hover': {
              background: `linear-gradient(135deg, ${colors.primaryLight} 0%, ${colors.primary} 100%)`,
            },
          },
          outlined: {
            borderWidth: '1.5px',
            borderColor: isDark ? '#1F2937' : alpha('#000000', 0.12),
            '&:hover': {
              borderWidth: '1.5px',
              borderColor: colors.primary,
              backgroundColor: alpha(colors.primary, 0.08),
            },
          },
          text: {
            '&:hover': {
              backgroundColor: alpha(colors.primary, 0.08),
            },
          },
          sizeSmall: {
            padding: '6px 14px',
            fontSize: '0.8125rem',
          },
          sizeLarge: {
            padding: '14px 28px',
            fontSize: '1rem',
          },
        },
      },
      MuiCard: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            borderRadius: 16,
            border: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.06)}`,
            backgroundImage: 'none',
            backgroundColor: isDark ? '#111827' : bg.paper,
            backdropFilter: isDark ? 'blur(20px)' : 'none',
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-2px)',
              boxShadow: isDark 
                ? '0 20px 40px -12px rgba(0, 0, 0, 0.4)'
                : '0 20px 40px -12px rgba(0, 0, 0, 0.1)',
            },
          },
        },
      },
      MuiPaper: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
          rounded: {
            borderRadius: 16,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 10,
              backgroundColor: isDark ? alpha('#FFFFFF', 0.03) : alpha('#000000', 0.02),
              transition: 'all 0.2s ease',
              '& fieldset': {
                borderColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.1),
                borderWidth: '1.5px',
                transition: 'all 0.2s ease',
              },
              '&:hover fieldset': {
                borderColor: isDark ? alpha('#FFFFFF', 0.2) : alpha('#000000', 0.2),
              },
              '&.Mui-focused': {
                backgroundColor: isDark ? alpha('#FFFFFF', 0.05) : alpha('#FFFFFF', 1),
                '& fieldset': {
                  borderColor: colors.primary,
                  borderWidth: '2px',
                },
              },
            },
          },
        },
      },
      MuiSelect: {
        styleOverrides: {
          root: {
            borderRadius: 10,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            fontWeight: 600,
            fontSize: '0.75rem',
            transition: 'all 0.2s ease',
          },
          filled: {
            backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08),
            '&:hover': {
              transform: 'scale(1.02)',
            },
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderBottom: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.06)}`,
            padding: '16px 20px',
          },
          head: {
            fontWeight: 600,
            backgroundColor: isDark ? '#0F172A' : bg.subtle,
            color: isDark ? '#9CA3AF' : '#64748B',
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          },
        },
      },
      MuiTableRow: {
        styleOverrides: {
          root: {
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: isDark ? alpha(colors.primary, 0.05) : alpha(colors.primary, 0.03),
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            borderRight: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.08)}`,
            backgroundImage: 'none',
            backgroundColor: isDark ? '#0F172A' : bg.paper,
          },
        },
      },
      MuiAppBar: {
        defaultProps: {
          elevation: 0,
        },
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: isDark ? '#1E293B' : '#0F172A',
            color: '#F8FAFC',
            fontSize: '0.75rem',
            fontWeight: 500,
            borderRadius: 8,
            padding: '8px 14px',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          },
          arrow: {
            color: isDark ? '#1E293B' : '#0F172A',
          },
        },
      },
      MuiDialog: {
        styleOverrides: {
          paper: {
            borderRadius: 20,
            border: `1px solid ${isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08)}`,
            boxShadow: isDark 
              ? '0 24px 48px -12px rgba(0, 0, 0, 0.6)'
              : '0 24px 48px -12px rgba(0, 0, 0, 0.2)',
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 6,
            height: 6,
            backgroundColor: isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08),
          },
          bar: {
            borderRadius: 6,
          },
        },
      },
      MuiIconButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            transition: 'all 0.2s ease',
            '&:hover': {
              backgroundColor: isDark ? alpha('#FFFFFF', 0.08) : alpha('#000000', 0.06),
            },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            textTransform: 'none',
            fontWeight: 600,
            borderWidth: '1.5px',
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            borderRadius: 14,
            border: `1px solid ${isDark ? alpha('#FFFFFF', 0.1) : alpha('#000000', 0.08)}`,
            boxShadow: isDark 
              ? '0 12px 32px rgba(0, 0, 0, 0.5)'
              : '0 12px 32px rgba(0, 0, 0, 0.12)',
            marginTop: 8,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            margin: '4px 8px',
            padding: '10px 14px',
            fontSize: '0.875rem',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: isDark ? alpha('#FFFFFF', 0.06) : alpha('#000000', 0.05),
            },
            '&.Mui-selected': {
              backgroundColor: alpha(colors.primary, 0.15),
              '&:hover': {
                backgroundColor: alpha(colors.primary, 0.2),
              },
            },
          },
        },
      },
      MuiListItemButton: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            transition: 'all 0.2s ease',
            '&.Mui-selected': {
              backgroundColor: alpha(colors.primary, 0.15),
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 3,
                height: '60%',
                backgroundColor: colors.primary,
                borderRadius: '0 4px 4px 0',
              },
              '&:hover': {
                backgroundColor: alpha(colors.primary, 0.2),
              },
            },
          },
        },
      },
      MuiAvatar: {
        styleOverrides: {
          root: {
            fontSize: '0.875rem',
            fontWeight: 700,
          },
        },
      },
      MuiBadge: {
        styleOverrides: {
          badge: {
            fontWeight: 700,
            fontSize: '0.6875rem',
          },
        },
      },
      MuiSkeleton: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? alpha('#FFFFFF', 0.08) : alpha('#000000', 0.08),
          },
        },
      },
      MuiTabs: {
        styleOverrides: {
          root: {
            minHeight: 44,
          },
          indicator: {
            height: 3,
            borderRadius: '3px 3px 0 0',
          },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            fontSize: '0.875rem',
            minHeight: 44,
            padding: '10px 16px',
          },
        },
      },
    },
  });
};
