import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { toast } from 'sonner';
import { mockTransactions } from '../data/mockData';
import type { AppStore, Transaction, Filters, Role } from '../types';

const defaultFilters: Filters = {
  search: '',
  category: '',
  type: '',
  sortBy: 'date',
  sortOrder: 'desc',
};

const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      transactions: mockTransactions,
      filters: defaultFilters,
      role: 'viewer',
      darkMode: false,

      setRole: (role: Role) => set({ role }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      setFilters: (filters: Partial<Filters>) => set((state) => ({
        filters: { ...state.filters, ...filters }
      })),

      resetFilters: () => set({ filters: defaultFilters }),

      addTransaction: (transaction: Omit<Transaction, 'id'>) => {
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

      updateTransaction: (id: number, updates: Partial<Transaction>) => {
        set((state) => ({
          transactions: state.transactions.map((t) =>
            String(t.id) === String(id) ? { ...t, ...updates } : t
          )
        }));
        toast.info('Transaction updated successfully', {
          duration: 3000,
        });
      },

      deleteTransaction: (id: number) => {
        const transaction = get().transactions.find(t => String(t.id) === String(id));
        set((state) => ({
          transactions: state.transactions.filter((t) => String(t.id) !== String(id))
        }));
        toast.error('Transaction deleted', {
          description: transaction?.description || 'Transaction removed',
          duration: 3000,
        });
      },

      getFilteredTransactions: () => {
        const { transactions, filters } = get();
        let filtered = [...transactions];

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

        filtered.sort((a, b) => {
          let comparison = 0;
          if (filters.sortBy === 'date') {
            comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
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
      }),
    }
  )
);

export default useStore;