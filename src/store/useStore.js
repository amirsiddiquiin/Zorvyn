import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockData';
import { generateId } from '../utils/helpers';

const useStore = create(
  persist(
    (set, get) => ({
      // Transactions state
      transactions: mockTransactions,

      // User role state
      role: 'admin', // 'viewer' or 'admin'

      // Theme state
      darkMode: false,

      // Filter state
      filters: {
        search: '',
        type: 'all',
        category: 'all',
      },

      // Sort state
      sortBy: 'date',
      sortOrder: 'desc',

      // Actions
      setRole: (role) => set({ role }),

      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      setFilters: (filters) =>
        set((state) => ({
          filters: { ...state.filters, ...filters },
        })),

      resetFilters: () =>
        set({
          filters: {
            search: '',
            type: 'all',
            category: 'all',
          },
        }),

      setSorting: (sortBy, sortOrder) => set({ sortBy, sortOrder }),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [
            { ...transaction, id: generateId() },
            ...state.transactions,
          ],
        })),

      updateTransaction: (id, updates) =>
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          ),
        })),

      deleteTransaction: (id) =>
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        })),

      // Computed values (using get)
      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.description.toLowerCase().includes(searchLower) ||
              t.category.toLowerCase().includes(searchLower)
          );
        }

        if (filters.type && filters.type !== 'all') {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        if (filters.category && filters.category !== 'all') {
          filtered = filtered.filter((t) => t.category === filters.category);
        }

        return filtered;
      },

      getSortedTransactions: () => {
        const { sortBy, sortOrder } = get();
        const filtered = get().getFilteredTransactions();

        return [...filtered].sort((a, b) => {
          let comparison = 0;

          if (sortBy === 'date') {
            comparison = new Date(a.date) - new Date(b.date);
          } else if (sortBy === 'amount') {
            comparison = a.amount - b.amount;
          }

          return sortOrder === 'asc' ? comparison : -comparison;
        });
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        darkMode: state.darkMode,
        role: state.role,
      }),
    }
  )
);

export default useStore;
