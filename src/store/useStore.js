import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';
import { mockTransactions } from '../data/mockData';

// Safe initial state
const initialState = {
  transactions: mockTransactions,
  filters: {
    search: '',
    category: '',
    type: '',
    sortBy: 'date',
    sortOrder: 'desc',
    dateFrom: '',
    dateTo: '',
  },
  role: 'viewer',
  darkMode: false,
  customBudget: null,
};

// Create store without persist first to ensure base state is valid
const store = (set, get) => ({
  ...initialState,

  setRole: (newRole) => {
    try {
      set({ role: newRole });
    } catch (e) {
      console.error('setRole error:', e);
    }
  },

  toggleDarkMode: () => {
    try {
      set((state) => ({ darkMode: !state.darkMode }));
    } catch (e) {
      console.error('toggleDarkMode error:', e);
    }
  },

  setCustomBudget: (budget) => {
    try {
      set({ customBudget: budget });
    } catch (e) {
      console.error('setCustomBudget error:', e);
    }
  },

  setFilters: (filters) => {
    try {
      set((state) => ({
        filters: { ...state.filters, ...filters }
      }));
    } catch (e) {
      console.error('setFilters error:', e);
    }
  },

  resetFilters: () => {
    try {
      set({
        filters: initialState.filters
      });
    } catch (e) {
      console.error('resetFilters error:', e);
    }
  },

  addTransaction: (transaction) => {
    try {
      set((state) => ({
        transactions: [
          { ...transaction, id: Date.now() },
          ...state.transactions
        ]
      }));
      toast.success('Transaction added successfully', {
        description: `${transaction.description} - $${Math.abs(transaction.amount)}`,
        duration: 3000,
      });
    } catch (e) {
      console.error('addTransaction error:', e);
      toast.error('Failed to add transaction');
    }
  },

  updateTransaction: (id, updates) => {
    try {
      set((state) => ({
        transactions: state.transactions.map((t) =>
          t.id === id ? { ...t, ...updates } : t
        )
      }));
      toast.info('Transaction updated successfully', {
        duration: 3000,
      });
    } catch (e) {
      console.error('updateTransaction error:', e);
    }
  },

  deleteTransaction: (id) => {
    try {
      const transaction = get().transactions.find(t => t.id === id);
      set((state) => ({
        transactions: state.transactions.filter((t) => t.id !== id)
      }));
      toast.error('Transaction deleted', {
        description: transaction?.description || 'Transaction removed',
        duration: 3000,
      });
    } catch (e) {
      console.error('deleteTransaction error:', e);
    }
  },

  getFilteredTransactions: () => {
    try {
      const { transactions, filters } = get();
      let filtered = [...(transactions || [])];

      if (filters.search) {
        const search = filters.search.toLowerCase();
        filtered = filtered.filter((t) =>
          t.description.toLowerCase().includes(search)
        );
      }

      if (filters.category) {
        filtered = filtered.filter((t) => t.category === filters.category);
      }

      if (filters.type) {
        filtered = filtered.filter((t) => t.type === filters.type);
      }

      if (filters.dateFrom) {
        filtered = filtered.filter((t) => new Date(t.date) >= new Date(filters.dateFrom));
      }
      if (filters.dateTo) {
        filtered = filtered.filter((t) => new Date(t.date) <= new Date(filters.dateTo));
      }

      filtered.sort((a, b) => {
        let comparison = 0;
        if (filters.sortBy === 'date') {
          comparison = new Date(a.date) - new Date(b.date);
        } else if (filters.sortBy === 'amount') {
          comparison = a.amount - b.amount;
        } else if (filters.sortBy === 'category') {
          comparison = a.category.localeCompare(b.category);
        }
        return filters.sortOrder === 'desc' ? -comparison : comparison;
      });

      return filtered;
    } catch (e) {
      console.error('getFilteredTransactions error:', e);
      return [];
    }
  },

  getTotalBalance: () => {
    try {
      const { transactions } = get();
      return (transactions || []).reduce((sum, t) => sum + t.amount, 0);
    } catch (e) {
      return 0;
    }
  },

  getTotalIncome: () => {
    try {
      const { transactions } = get();
      return (transactions || [])
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
    } catch (e) {
      return 0;
    }
  },

  getTotalExpenses: () => {
    try {
      const { transactions } = get();
      return Math.abs(
        (transactions || [])
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)
      );
    } catch (e) {
      return 0;
    }
  },
});

// Create the store with persist middleware
const useStore = create(
  persist(
    store,
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        customBudget: state.customBudget,
      }),
    }
  )
);

export default useStore;