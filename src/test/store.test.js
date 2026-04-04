import { describe, it, expect, beforeEach } from 'vitest';
import useStore from '../store/useStore';

describe('useStore', () => {
  beforeEach(() => {
    // Reset store to default state
    useStore.setState({
      transactions: [],
      filters: {
        search: '',
        category: '',
        type: '',
        sortBy: 'date',
        sortOrder: 'desc',
      },
      role: 'viewer',
      darkMode: false,
    });
  });

  describe('Role management', () => {
    it('should set role correctly', () => {
      const { setRole } = useStore.getState();
      setRole('admin');
      expect(useStore.getState().role).toBe('admin');
    });

    it('should toggle dark mode', () => {
      const { toggleDarkMode } = useStore.getState();
      expect(useStore.getState().darkMode).toBe(false);
      toggleDarkMode();
      expect(useStore.getState().darkMode).toBe(true);
    });
  });

  describe('Filters', () => {
    it('should set filters correctly', () => {
      const { setFilters } = useStore.getState();
      setFilters({ search: 'test', category: 'food' });
      expect(useStore.getState().filters.search).toBe('test');
      expect(useStore.getState().filters.category).toBe('food');
    });

    it('should reset filters to default', () => {
      const { setFilters, resetFilters } = useStore.getState();
      setFilters({ search: 'test', category: 'food', type: 'expense', dateFrom: '2026-01-01', dateTo: '2026-03-31' });
      resetFilters();
      expect(useStore.getState().filters).toEqual({
        search: '',
        category: '',
        type: '',
        sortBy: 'date',
        sortOrder: 'desc',
        dateFrom: '',
        dateTo: '',
      });
    });
  });

  describe('Transactions', () => {
    const mockTransaction = {
      id: 1,
      date: '2026-03-28',
      description: 'Test Transaction',
      amount: -50,
      category: 'food',
      type: 'expense',
    };

    it('should add transaction', () => {
      const { addTransaction } = useStore.getState();
      addTransaction(mockTransaction);
      const transactions = useStore.getState().transactions;
      expect(transactions.length).toBe(1);
      expect(transactions[0].description).toBe('Test Transaction');
    });

    it('should update transaction', () => {
      const { addTransaction, updateTransaction } = useStore.getState();
      addTransaction(mockTransaction);
      const id = useStore.getState().transactions[0].id;
      updateTransaction(id, { description: 'Updated' });
      expect(useStore.getState().transactions[0].description).toBe('Updated');
    });

    it('should delete transaction', () => {
      const { addTransaction, deleteTransaction } = useStore.getState();
      addTransaction(mockTransaction);
      const id = useStore.getState().transactions[0].id;
      deleteTransaction(id);
      expect(useStore.getState().transactions.length).toBe(0);
    });
  });

  describe('Calculations', () => {
    it('should calculate total balance correctly', () => {
      useStore.setState({
        transactions: [
          { id: 1, date: '2026-03-28', description: 'Income', amount: 5000, category: 'income', type: 'income' },
          { id: 2, date: '2026-03-27', description: 'Expense', amount: -500, category: 'food', type: 'expense' },
        ],
      });
      const { getTotalBalance, getTotalIncome, getTotalExpenses } = useStore.getState();
      expect(getTotalBalance()).toBe(4500);
      expect(getTotalIncome()).toBe(5000);
      expect(getTotalExpenses()).toBe(500);
    });
  });

  describe('Filtering', () => {
    beforeEach(() => {
      useStore.setState({
        transactions: [
          { id: 1, date: '2026-03-28', description: 'Salary', amount: 5000, category: 'income', type: 'income' },
          { id: 2, date: '2026-03-27', description: 'Groceries', amount: -100, category: 'food', type: 'expense' },
          { id: 3, date: '2026-03-26', description: 'Uber', amount: -25, category: 'transport', type: 'expense' },
        ],
      });
    });

    it('should filter by search term', () => {
      const { setFilters, getFilteredTransactions } = useStore.getState();
      setFilters({ search: 'groceries' });
      expect(getFilteredTransactions().length).toBe(1);
      expect(getFilteredTransactions()[0].description).toBe('Groceries');
    });

    it('should filter by category', () => {
      const { setFilters, getFilteredTransactions } = useStore.getState();
      setFilters({ category: 'food' });
      expect(getFilteredTransactions().length).toBe(1);
    });

    it('should filter by type', () => {
      const { setFilters, getFilteredTransactions } = useStore.getState();
      setFilters({ type: 'income' });
      expect(getFilteredTransactions().length).toBe(1);
      expect(getFilteredTransactions()[0].type).toBe('income');
    });

    it('should sort by amount', () => {
      const { setFilters, getFilteredTransactions } = useStore.getState();
      setFilters({ sortBy: 'amount', sortOrder: 'desc' });
      const filtered = getFilteredTransactions();
      expect(filtered[0].amount).toBe(5000);
    });
  });
});