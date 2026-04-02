export interface Transaction {
  id: number;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Filters {
  search: string;
  category: string;
  type: string;
  sortBy: 'date' | 'amount' | 'category';
  sortOrder: 'asc' | 'desc';
}

export type Role = 'viewer' | 'admin';

export interface AppState {
  transactions: Transaction[];
  filters: Filters;
  role: Role;
  darkMode: boolean;
}

export interface AppActions {
  setRole: (role: Role) => void;
  toggleDarkMode: () => void;
  setFilters: (filters: Partial<Filters>) => void;
  resetFilters: () => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: number, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: number) => void;
  getFilteredTransactions: () => Transaction[];
  getTotalBalance: () => number;
  getTotalIncome: () => number;
  getTotalExpenses: () => number;
}

export type AppStore = AppState & AppActions;

export type ViewType = 'dashboard' | 'transactions' | 'insights';