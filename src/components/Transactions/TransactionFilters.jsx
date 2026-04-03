import { useState } from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  InputAdornment,
  IconButton,
  useTheme,
  Menu,
  Chip,
  Collapse,
} from '@mui/material';
import {
  SearchRounded,
  TuneRounded,
  CloseRounded,
  AddRounded,
  FileDownloadRounded,
  DescriptionRounded,
  DataObjectRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';
import { getUniqueCategories, exportToCSV, exportToJSON } from '../../utils/helpers';
import TransactionDialog from './TransactionDialog';
import { motion, AnimatePresence } from 'framer-motion';

const MotionBox = motion.create(Box);

const TransactionFilters = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { transactions, filters, setFilters, resetFilters, role } = useStore();
  const [showFilters, setShowFilters] = useState(false);
  const [addDialog, setAddDialog] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const categories = getUniqueCategories(transactions);

  const handleSearchChange = (e) => {
    setFilters({ search: e.target.value });
  };

  const handleTypeChange = (e) => {
    setFilters({ type: e.target.value });
  };

  const handleCategoryChange = (e) => {
    setFilters({ category: e.target.value });
  };

  const hasActiveFilters =
    filters.search || filters.type !== 'all' || filters.category !== 'all';

  const activeFilterCount = [
    filters.type !== 'all',
    filters.category !== 'all',
  ].filter(Boolean).length;

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
        {/* Search Field */}
        <TextField
          size="small"
          placeholder="Search transactions..."
          value={filters.search}
          onChange={handleSearchChange}
          sx={{ 
            flex: 1, 
            minWidth: 240,
            '& .MuiOutlinedInput-root': {
              height: 44,
              fontSize: '0.875rem',
              borderRadius: 3,
              backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
              '& fieldset': {
                borderColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              },
              '&:hover fieldset': {
                borderColor: isDark ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.16)',
              },
              '&.Mui-focused fieldset': {
                borderColor: 'primary.main',
                borderWidth: 2,
              },
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRounded sx={{ color: 'text.secondary', fontSize: 22 }} />
              </InputAdornment>
            ),
            endAdornment: filters.search && (
              <InputAdornment position="end">
                <IconButton 
                  size="small" 
                  onClick={() => setFilters({ search: '' })}
                  sx={{
                    width: 28,
                    height: 28,
                    backgroundColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
                    '&:hover': {
                      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
                    },
                  }}
                >
                  <CloseRounded sx={{ fontSize: 16 }} />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        {/* Filter Button */}
        <Button
          variant="outlined"
          size="small"
          startIcon={<TuneRounded sx={{ fontSize: 20 }} />}
          onClick={() => setShowFilters(!showFilters)}
          sx={{ 
            height: 44,
            px: 2.5,
            fontSize: '0.8125rem',
            fontWeight: 600,
            borderRadius: 3,
            borderColor: showFilters || hasActiveFilters 
              ? 'primary.main' 
              : isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
            color: showFilters || hasActiveFilters ? 'primary.main' : 'text.secondary',
            backgroundColor: showFilters || hasActiveFilters 
              ? isDark ? 'rgba(99, 102, 241, 0.08)' : 'rgba(99, 102, 241, 0.04)'
              : 'transparent',
            '&:hover': {
              borderColor: 'primary.main',
              backgroundColor: isDark ? 'rgba(99, 102, 241, 0.12)' : 'rgba(99, 102, 241, 0.08)',
            },
          }}
        >
          Filters
          {activeFilterCount > 0 && (
            <Chip
              label={activeFilterCount}
              size="small"
              sx={{
                ml: 1,
                height: 20,
                minWidth: 20,
                fontSize: '0.6875rem',
                fontWeight: 700,
                backgroundColor: 'primary.main',
                color: 'white',
                '& .MuiChip-label': { px: 0.75 },
              }}
            />
          )}
        </Button>

        {/* Clear Filters */}
        <AnimatePresence>
          {hasActiveFilters && (
            <MotionBox
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.15 }}
            >
              <Button
                variant="text"
                size="small"
                onClick={resetFilters}
                startIcon={<CloseRounded sx={{ fontSize: 18 }} />}
                sx={{ 
                  height: 44, 
                  px: 2,
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  color: 'error.main',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(239, 68, 68, 0.08)' : 'rgba(239, 68, 68, 0.04)',
                  },
                }}
              >
                Clear
              </Button>
            </MotionBox>
          )}
        </AnimatePresence>

        {/* Export Button */}
        <Button
          variant="outlined"
          size="small"
          startIcon={<FileDownloadRounded sx={{ fontSize: 20 }} />}
          onClick={(e) => setAnchorEl(e.currentTarget)}
          sx={{ 
            height: 44,
            px: 2.5,
            fontSize: '0.8125rem',
            fontWeight: 600,
            borderRadius: 3,
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
            color: 'text.secondary',
            '&:hover': {
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
              backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
            },
          }}
        >
          Export
        </Button>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{
            sx: {
              mt: 1,
              minWidth: 160,
              p: 1,
            },
          }}
        >
          <MenuItem 
            onClick={() => { exportToCSV(transactions); setAnchorEl(null); }}
            sx={{ 
              borderRadius: 2,
              gap: 1.5,
            }}
          >
            <DescriptionRounded sx={{ fontSize: 20, color: 'success.main' }} />
            Export as CSV
          </MenuItem>
          <MenuItem 
            onClick={() => { exportToJSON(transactions); setAnchorEl(null); }}
            sx={{ 
              borderRadius: 2,
              gap: 1.5,
            }}
          >
            <DataObjectRounded sx={{ fontSize: 20, color: 'warning.main' }} />
            Export as JSON
          </MenuItem>
        </Menu>

        {/* Add Transaction Button */}
        {role === 'admin' && (
          <Button
            variant="contained"
            size="small"
            startIcon={<AddRounded sx={{ fontSize: 20 }} />}
            onClick={() => setAddDialog(true)}
            sx={{ 
              height: 44, 
              px: 3,
              fontSize: '0.8125rem',
              fontWeight: 600,
              borderRadius: 3,
              ml: 'auto',
              background: 'linear-gradient(135deg, #0EA5E9 0%, #0284C7 100%)',
              boxShadow: '0 4px 12px rgba(14, 165, 233, 0.3)',
              '&:hover': {
                background: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
                boxShadow: '0 6px 16px rgba(14, 165, 233, 0.4)',
              },
            }}
          >
            Add Transaction
          </Button>
        )}
      </Box>

      {/* Filter Panel */}
      <Collapse in={showFilters}>
        <MotionBox
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          sx={{
            mt: 2,
            p: 2.5,
            borderRadius: 4,
            backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'}`,
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            alignItems: 'flex-end',
          }}
        >
          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel sx={{ fontSize: '0.8125rem' }}>Type</InputLabel>
            <Select
              value={filters.type}
              label="Type"
              onChange={handleTypeChange}
              sx={{ 
                fontSize: '0.8125rem', 
                height: 44,
                borderRadius: 3,
              }}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="income">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: 1, backgroundColor: '#10B981' }} />
                  Income
                </Box>
              </MenuItem>
              <MenuItem value="expense">
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ width: 8, height: 8, borderRadius: 1, backgroundColor: '#EF4444' }} />
                  Expense
                </Box>
              </MenuItem>
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel sx={{ fontSize: '0.8125rem' }}>Category</InputLabel>
            <Select
              value={filters.category}
              label="Category"
              onChange={handleCategoryChange}
              sx={{ 
                fontSize: '0.8125rem', 
                height: 44,
                borderRadius: 3,
              }}
            >
              <MenuItem value="all">All Categories</MenuItem>
              {categories.map((cat) => (
                <MenuItem key={cat} value={cat}>
                  {cat}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </MotionBox>
      </Collapse>

      <TransactionDialog
        open={addDialog}
        onClose={() => setAddDialog(false)}
        transaction={null}
      />
    </Box>
  );
};

export default TransactionFilters;
