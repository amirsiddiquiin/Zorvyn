import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  InputAdornment,
  Box,
  Typography,
  IconButton,
  useTheme,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import { 
  CloseRounded, 
  AddRounded, 
  EditRounded,
  TrendingUpRounded,
  TrendingDownRounded,
  CalendarTodayRounded,
  DescriptionRounded,
  AttachMoneyRounded,
  CategoryRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';

const TransactionDialog = ({ open, onClose, transaction }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { addTransaction, updateTransaction } = useStore();
  const isEdit = Boolean(transaction);

  const [formData, setFormData] = useState({
    date: '',
    description: '',
    amount: '',
    category: '',
    type: 'expense',
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (transaction) {
      setFormData({
        date: transaction.date,
        description: transaction.description,
        amount: transaction.amount.toString(),
        category: transaction.category,
        type: transaction.type,
      });
    } else {
      setFormData({
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: '',
        category: '',
        type: 'expense',
      });
    }
    setErrors({});
  }, [transaction, open]);

  const validate = () => {
    const newErrors = {};
    if (!formData.date) newErrors.date = 'Date is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }
    if (!formData.category) newErrors.category = 'Category is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const transactionData = {
      ...formData,
      amount: parseFloat(formData.amount),
    };

    if (isEdit) {
      updateTransaction(transaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }

    onClose();
  };

  const expenseCategories = categories.filter((c) => c.name !== 'Income');
  const availableCategories =
    formData.type === 'income'
      ? [{ name: 'Income', color: '#10B981' }]
      : expenseCategories;

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle sx={{ p: 3, pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 3,
                background: isEdit 
                  ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
                  : 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: isEdit 
                  ? '0 4px 12px rgba(99, 102, 241, 0.3)'
                  : '0 4px 12px rgba(16, 185, 129, 0.3)',
              }}
            >
              {isEdit ? (
                <EditRounded sx={{ color: 'white', fontSize: 24 }} />
              ) : (
                <AddRounded sx={{ color: 'white', fontSize: 24 }} />
              )}
            </Box>
            <Box>
              <Typography sx={{ fontSize: '1.25rem', fontWeight: 700, color: 'text.primary', letterSpacing: '-0.01em' }}>
                {isEdit ? 'Edit Transaction' : 'New Transaction'}
              </Typography>
              <Typography sx={{ fontSize: '0.8125rem', color: 'text.secondary' }}>
                {isEdit ? 'Update the transaction details' : 'Fill in the details below'}
              </Typography>
            </Box>
          </Box>
          <IconButton 
            onClick={onClose} 
            size="small"
            sx={{
              width: 36,
              height: 36,
              backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)',
              '&:hover': {
                backgroundColor: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
              },
            }}
          >
            <CloseRounded sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent sx={{ p: 3, pt: 2 }}>
        {/* Type Toggle */}
        <Box sx={{ mb: 3 }}>
          <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 1.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Transaction Type
          </Typography>
          <ToggleButtonGroup
            value={formData.type}
            exclusive
            onChange={(e, value) => {
              if (value) {
                setFormData((prev) => ({
                  ...prev,
                  type: value,
                  category: value === 'income' ? 'Income' : '',
                }));
              }
            }}
            fullWidth
            sx={{
              '& .MuiToggleButton-root': {
                py: 1.5,
                borderRadius: 3,
                border: `1px solid ${isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
                '&.Mui-selected': {
                  borderColor: 'transparent',
                },
              },
            }}
          >
            <ToggleButton 
              value="income"
              sx={{
                gap: 1,
                '&.Mui-selected': {
                  backgroundColor: isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.1)',
                  color: 'success.main',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(16, 185, 129, 0.2)' : 'rgba(16, 185, 129, 0.15)',
                  },
                },
              }}
            >
              <TrendingUpRounded sx={{ fontSize: 20 }} />
              Income
            </ToggleButton>
            <ToggleButton 
              value="expense"
              sx={{
                gap: 1,
                '&.Mui-selected': {
                  backgroundColor: isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)',
                  color: 'error.main',
                  '&:hover': {
                    backgroundColor: isDark ? 'rgba(239, 68, 68, 0.2)' : 'rgba(239, 68, 68, 0.15)',
                  },
                },
              }}
            >
              <TrendingDownRounded sx={{ fontSize: 20 }} />
              Expense
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>

        <Grid container spacing={2.5}>
          <Grid item xs={12} sm={6}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <CalendarTodayRounded sx={{ fontSize: 14 }} />
              Date
            </Typography>
            <TextField
              fullWidth
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              error={Boolean(errors.date)}
              helperText={errors.date}
              InputLabelProps={{ shrink: true }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                },
              }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <AttachMoneyRounded sx={{ fontSize: 14 }} />
              Amount
            </Typography>
            <TextField
              fullWidth
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              error={Boolean(errors.amount)}
              helperText={errors.amount}
              placeholder="0.00"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Typography sx={{ fontWeight: 600, color: 'text.secondary' }}>$</Typography>
                  </InputAdornment>
                ),
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <DescriptionRounded sx={{ fontSize: 14 }} />
              Description
            </Typography>
            <TextField
              fullWidth
              name="description"
              value={formData.description}
              onChange={handleChange}
              error={Boolean(errors.description)}
              helperText={errors.description}
              placeholder="e.g., Grocery shopping at Whole Foods"
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 3,
                },
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography sx={{ fontSize: '0.75rem', fontWeight: 600, color: 'text.secondary', mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
              <CategoryRounded sx={{ fontSize: 14 }} />
              Category
            </Typography>
            <FormControl fullWidth error={Boolean(errors.category)}>
              <Select
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={formData.type === 'income'}
                displayEmpty
                sx={{
                  borderRadius: 3,
                }}
              >
                <MenuItem value="" disabled>
                  <Typography sx={{ color: 'text.secondary' }}>Select a category</Typography>
                </MenuItem>
                {availableCategories.map((cat) => (
                  <MenuItem key={cat.name} value={cat.name}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ width: 10, height: 10, borderRadius: 1.5, backgroundColor: cat.color }} />
                      {cat.name}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 2, gap: 1.5 }}>
        <Button 
          onClick={onClose} 
          variant="outlined"
          sx={{ 
            px: 3,
            py: 1.25,
            borderRadius: 3,
            borderColor: isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.12)',
            color: 'text.secondary',
            '&:hover': {
              borderColor: isDark ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
              backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
            },
          }}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          startIcon={isEdit ? <EditRounded /> : <AddRounded />}
          sx={{ 
            px: 3,
            py: 1.25,
            borderRadius: 3,
            background: isEdit 
              ? 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)'
              : 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            boxShadow: isEdit 
              ? '0 4px 12px rgba(99, 102, 241, 0.3)'
              : '0 4px 12px rgba(16, 185, 129, 0.3)',
            '&:hover': {
              background: isEdit 
                ? 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)'
                : 'linear-gradient(135deg, #059669 0%, #047857 100%)',
            },
          }}
        >
          {isEdit ? 'Update Transaction' : 'Add Transaction'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionDialog;
