import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { toast } from 'sonner';
import { mockTransactions } from '../data/mockData';

// Default state - always valid
const defaultState = {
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

// Create store with comprehensive error handling
const useStore = create(
  persist(
    (set, get) => ({
      // Initialize with defaults
      ...defaultState,

      setRole: (role) => {
        if (role === 'viewer' || role === 'admin') {
          set({ role });
        }
      },

      toggleDarkMode: () => {
        set((state) => ({ darkMode: !state.darkMode }));
      },

      setCustomBudget: (budget) => {
        set({ customBudget: budget });
      },

      setFilters: (filters) => {
        set((state) => ({
          filters: { ...state.filters, ...filters }
        }));
      },

      resetFilters: () => {
        set({ filters: defaultState.filters });
      },

      addTransaction: (transaction) => {
        set((state) => ({
          transactions: [
            { ...transaction, id: Date.now() },
            ...state.transactions
          ]
        }));
        toast.success('Transaction added', {
          description: `${transaction.description} - $${Math.abs(transaction.amount)}`,
        });
      },

      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          )
        }));
        toast.success('Transaction updated');
      },

      deleteTransaction: (id) => {
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id)
        }));
        toast.success('Transaction deleted');
      },

      getFilteredTransactions: () => {
        const state = get();
        const { transactions, filters } = state;

        if (!transactions || transactions.length === 0) return [];

        let filtered = [...transactions];

        if (filters.search) {
          const search = filters.search.toLowerCase();
          filtered = filtered.filter((t) =>
            t.description?.toLowerCase().includes(search)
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
            comparison = (a.category || '').localeCompare(b.category || '');
          }
          return filters.sortOrder === 'desc' ? -comparison : comparison;
        });

        return filtered;
      },

      getTotalBalance: () => {
        const { transactions } = get();
        if (!transactions) return 0;
        return transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
      },

      getTotalIncome: () => {
        const { transactions } = get();
        if (!transactions) return 0;
        return transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + (t.amount || 0), 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        if (!transactions) return 0;
        return Math.abs(
          transactions
            .filter((t) => t.type === 'expense')
            .reduce((sum, t) => sum + (t.amount || 0), 0)
        );
      },
    }),
    {
      name: 'finance-dashboard-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        customBudget: state.customBudget,
      }),
      onRehydrateStorage: () => (state, error) => {
        // If rehydration fails, state will be undefined
        // But our default values handle this
      },
    }
  )
);

export default useStore;