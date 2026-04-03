import { useState } from 'react';
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  IconButton,
  Chip,
  useTheme,
  TableSortLabel,
  Tooltip,
  Avatar,
  alpha,
} from '@mui/material';
import { 
  EditRounded, 
  DeleteRounded,
  ArrowUpwardRounded,
  ArrowDownwardRounded,
} from '@mui/icons-material';
import useStore from '../../store/useStore';
import { formatCurrency, formatDate } from '../../utils/helpers';
import TransactionFilters from './TransactionFilters';
import TransactionDialog from './TransactionDialog';
import EmptyState from '../Common/EmptyState';
import { motion, AnimatePresence } from 'framer-motion';

const MotionTableRow = motion.create(TableRow);

const getCategoryColor = (category) => {
  const colors = {
    'Food': '#F59E0B',
    'Food & Dining': '#F59E0B',
    'Transportation': '#3B82F6',
    'Shopping': '#EC4899',
    'Entertainment': '#8B5CF6',
    'Utilities': '#06B6D4',
    'Bills & Utilities': '#06B6D4',
    'Health': '#22C55E',
    'Healthcare': '#22C55E',
    'Education': '#6366F1',
    'Housing': '#F43F5E',
    'Income': '#10B981',
    'Salary': '#10B981',
    'Freelance': '#06B6D4',
    'Investment': '#0EA5E9',
    'Other': '#6B7280',
  };
  return colors[category] || '#6B7280';
};

const TransactionList = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const { role, sortBy, sortOrder, setSorting, getSortedTransactions, deleteTransaction } = useStore();
  const [editTransaction, setEditTransaction] = useState(null);

  const transactions = getSortedTransactions();

  const handleSort = (property) => {
    const isAsc = sortBy === property && sortOrder === 'asc';
    setSorting(property, isAsc ? 'desc' : 'asc');
  };

  const handleEdit = (transaction) => {
    setEditTransaction(transaction);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  return (
    <Box id="transactions" sx={{ scrollMarginTop: '80px' }}>
      {/* Section Header */}
      <Box sx={{ mb: 3 }}>
        <Typography 
          sx={{ 
            fontSize: '1.25rem',
            fontWeight: 700,
            color: 'text.primary',
            letterSpacing: '-0.01em',
          }}
        >
          Recent Transactions
        </Typography>
        <Typography 
          sx={{ 
            fontSize: '0.875rem',
            color: 'text.secondary',
            mt: 0.5,
          }}
        >
          {transactions.length} transaction{transactions.length !== 1 ? 's' : ''} found
        </Typography>
      </Box>

      <TransactionFilters />

      <Card
        sx={{
          backgroundColor: isDark ? '#111827' : '#FFFFFF',
          border: `1px solid ${isDark ? '#1F2937' : alpha('#000000', 0.06)}`,
          borderRadius: 4,
          overflow: 'hidden',
        }}
      >
        <CardContent sx={{ p: 0 }}>
          {transactions.length === 0 ? (
            <EmptyState type="noResults" />
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ pl: 3 }}>
                      <TableSortLabel
                        active={sortBy === 'date'}
                        direction={sortBy === 'date' ? sortOrder : 'asc'}
                        onClick={() => handleSort('date')}
                      >
                        Date
                      </TableSortLabel>
                    </TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell>Category</TableCell>
                    <TableCell>Type</TableCell>
                    <TableCell align="right">
                      <TableSortLabel
                        active={sortBy === 'amount'}
                        direction={sortBy === 'amount' ? sortOrder : 'asc'}
                        onClick={() => handleSort('amount')}
                      >
                        Amount
                      </TableSortLabel>
                    </TableCell>
                    {role === 'admin' && <TableCell align="center" sx={{ pr: 3 }}>Actions</TableCell>}
                  </TableRow>
                </TableHead>
                <TableBody>
                  <AnimatePresence>
                    {transactions.map((transaction, index) => {
                      const categoryColor = getCategoryColor(transaction.category);
                      return (
                        <MotionTableRow 
                          key={transaction.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ delay: index * 0.03, duration: 0.2 }}
                          sx={{
                            '&:last-child td': { borderBottom: 0 },
                          }}
                        >
                          <TableCell sx={{ pl: 3 }}>
                            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 600, color: 'text.primary' }}>
                              {formatDate(transaction.date)}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography sx={{ fontSize: '0.8125rem', fontWeight: 500, color: 'text.primary' }}>
                              {transaction.description}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={transaction.category}
                              size="small"
                              sx={{
                                fontSize: '0.6875rem',
                                fontWeight: 600,
                                height: 26,
                                borderRadius: 2,
                                backgroundColor: `${categoryColor}15`,
                                color: categoryColor,
                                border: `1px solid ${categoryColor}30`,
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar
                                sx={{
                                  width: 24,
                                  height: 24,
                                  backgroundColor: transaction.type === 'income' 
                                    ? isDark ? 'rgba(16, 185, 129, 0.15)' : 'rgba(16, 185, 129, 0.1)'
                                    : isDark ? 'rgba(239, 68, 68, 0.15)' : 'rgba(239, 68, 68, 0.1)',
                                }}
                              >
                                {transaction.type === 'income' ? (
                                  <ArrowUpwardRounded sx={{ fontSize: 14, color: 'success.main' }} />
                                ) : (
                                  <ArrowDownwardRounded sx={{ fontSize: 14, color: 'error.main' }} />
                                )}
                              </Avatar>
                              <Typography 
                                sx={{ 
                                  fontSize: '0.75rem', 
                                  fontWeight: 600,
                                  color: transaction.type === 'income' ? 'success.main' : 'error.main',
                                  textTransform: 'capitalize',
                                }}
                              >
                                {transaction.type}
                              </Typography>
                            </Box>
                          </TableCell>
                          <TableCell align="right">
                            <Typography
                              sx={{
                                fontSize: '0.875rem',
                                fontWeight: 700,
                                color: transaction.type === 'income' ? 'success.main' : 'error.main',
                                letterSpacing: '-0.01em',
                              }}
                            >
                              {transaction.type === 'income' ? '+' : '-'}
                              {formatCurrency(transaction.amount)}
                            </Typography>
                          </TableCell>
                          {role === 'admin' && (
                            <TableCell align="center" sx={{ pr: 3 }}>
                              <Box sx={{ display: 'flex', gap: 0.75, justifyContent: 'center' }}>
                                <Tooltip title="Edit" arrow>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleEdit(transaction)}
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      backgroundColor: isDark ? 'rgba(99, 102, 241, 0.1)' : 'rgba(99, 102, 241, 0.08)',
                                      color: 'primary.main',
                                      '&:hover': { 
                                        backgroundColor: 'primary.main', 
                                        color: 'white',
                                        transform: 'scale(1.05)',
                                      },
                                      transition: 'all 0.2s ease',
                                    }}
                                  >
                                    <EditRounded sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                                <Tooltip title="Delete" arrow>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleDelete(transaction.id)}
                                    sx={{
                                      width: 32,
                                      height: 32,
                                      backgroundColor: isDark ? 'rgba(239, 68, 68, 0.1)' : 'rgba(239, 68, 68, 0.08)',
                                      color: 'error.main',
                                      '&:hover': { 
                                        backgroundColor: 'error.main', 
                                        color: 'white',
                                        transform: 'scale(1.05)',
                                      },
                                      transition: 'all 0.2s ease',
                                    }}
                                  >
                                    <DeleteRounded sx={{ fontSize: 16 }} />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </TableCell>
                          )}
                        </MotionTableRow>
                      );
                    })}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <TransactionDialog
        open={Boolean(editTransaction)}
        onClose={() => setEditTransaction(null)}
        transaction={editTransaction}
      />
    </Box>
  );
};

export default TransactionList;
