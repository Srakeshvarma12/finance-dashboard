import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';
import { mockTransactions } from '../data/mockData';

const useStore = create(
  persist(
    (set, get) => ({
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

      setRole: (role) => set({ role }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
      setCustomBudget: (budget) => set({ customBudget: budget }),

      setFilters: (filters) => set((state) => ({
        filters: { ...state.filters, ...filters }
      })),

      resetFilters: () => set({
        filters: {
          search: '',
          category: '',
          type: '',
          sortBy: 'date',
          sortOrder: 'desc',
          dateFrom: '',
          dateTo: '',
        }
      }),

      addTransaction: (transaction) => {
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
      },

      updateTransaction: (id, updates) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            t.id === id ? { ...t, ...updates } : t
          )
        }));
        toast.info('Transaction updated successfully', {
          duration: 3000,
        });
      },

      deleteTransaction: (id) => {
        const transaction = get().transactions.find(t => t.id === id);
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id)
        }));
        toast.error('Transaction deleted', {
          description: transaction?.description || 'Transaction removed',
          duration: 3000,
        });
      },

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

        // Search filter
        if (filters.search) {
          const search = filters.search.toLowerCase();
          filtered = filtered.filter((t) =>
            t.description.toLowerCase().includes(search)
          );
        }

        // Category filter
        if (filters.category) {
          filtered = filtered.filter((t) => t.category === filters.category);
        }

        // Type filter
        if (filters.type) {
          filtered = filtered.filter((t) => t.type === filters.type);
        }

        // Date range filter
        if (filters.dateFrom) {
          filtered = filtered.filter((t) => new Date(t.date) >= new Date(filters.dateFrom));
        }
        if (filters.dateTo) {
          filtered = filtered.filter((t) => new Date(t.date) <= new Date(filters.dateTo));
        }

        // Sorting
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
      },

      getTotalBalance: () => {
        const { transactions } = get();
        return transactions.reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalIncome: () => {
        const { transactions } = get();
        return transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
      },

      getTotalExpenses: () => {
        const { transactions } = get();
        return Math.abs(
          transactions
            .filter((t) => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0)
        );
      },
    }),
    {
      name: 'finance-dashboard-storage',
      partialize: (state) => ({
        transactions: state.transactions,
        role: state.role,
        darkMode: state.darkMode,
        customBudget: state.customBudget,
      }),
      onRehydrateStorage: () => (state, error) => {
        if (error) {
          console.error('Rehydration error:', error);
        }
      },
    }
  )
);

export default useStore;