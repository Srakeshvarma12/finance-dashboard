export const categories = [
  { id: 'food', name: 'Food & Dining', color: '#10b981' },
  { id: 'transport', name: 'Transportation', color: '#3b82f6' },
  { id: 'shopping', name: 'Shopping', color: '#8b5cf6' },
  { id: 'bills', name: 'Bills & Utilities', color: '#f59e0b' },
  { id: 'entertainment', name: 'Entertainment', color: '#ec4899' },
  { id: 'health', name: 'Health & Medical', color: '#06b6d4' },
  { id: 'income', name: 'Income', color: '#22c55e' },
  { id: 'other', name: 'Other', color: '#64748b' },
];

export const generateMockTransactions = () => {
  const transactions = [
    { id: 1, date: '2026-03-28', description: 'Salary Deposit', amount: 5000, category: 'income', type: 'income' },
    { id: 2, date: '2026-03-27', description: 'Grocery Shopping', amount: -85.50, category: 'food', type: 'expense' },
    { id: 3, date: '2026-03-26', description: 'Uber Ride', amount: -24.99, category: 'transport', type: 'expense' },
    { id: 4, date: '2026-03-25', description: 'Electric Bill', amount: -120.00, category: 'bills', type: 'expense' },
    { id: 5, date: '2026-03-24', description: 'Netflix Subscription', amount: -15.99, category: 'entertainment', type: 'expense' },
    { id: 6, date: '2026-03-23', description: 'Amazon Purchase', amount: -156.78, category: 'shopping', type: 'expense' },
    { id: 7, date: '2026-03-22', description: 'Freelance Project', amount: 1200, category: 'income', type: 'income' },
    { id: 8, date: '2026-03-21', description: 'Restaurant Dinner', amount: -65.00, category: 'food', type: 'expense' },
    { id: 9, date: '2026-03-20', description: 'Gas Station', amount: -45.00, category: 'transport', type: 'expense' },
    { id: 10, date: '2026-03-19', description: 'Doctor Visit', amount: -50.00, category: 'health', type: 'expense' },
    { id: 11, date: '2026-03-18', description: 'Online Course', amount: -49.99, category: 'other', type: 'expense' },
    { id: 12, date: '2026-03-17', description: 'Grocery Shopping', amount: -92.30, category: 'food', type: 'expense' },
    { id: 13, date: '2026-03-16', description: 'Bonus', amount: 500, category: 'income', type: 'income' },
    { id: 14, date: '2026-03-15', description: 'Internet Bill', amount: -79.99, category: 'bills', type: 'expense' },
    { id: 15, date: '2026-03-14', description: 'Movie Tickets', amount: -32.00, category: 'entertainment', type: 'expense' },
    { id: 16, date: '2026-03-13', description: 'Pharmacy', amount: -28.50, category: 'health', type: 'expense' },
    { id: 17, date: '2026-03-12', description: 'Clothing Store', amount: -89.99, category: 'shopping', type: 'expense' },
    { id: 18, date: '2026-03-11', description: 'Salary Deposit', amount: 5000, category: 'income', type: 'income' },
    { id: 19, date: '2026-03-10', description: 'Coffee Shop', amount: -12.50, category: 'food', type: 'expense' },
    { id: 20, date: '2026-03-09', description: 'Public Transit', amount: -25.00, category: 'transport', type: 'expense' },
    { id: 21, date: '2026-03-08', description: 'Water Bill', amount: -45.00, category: 'bills', type: 'expense' },
    { id: 22, date: '2026-03-07', description: 'Gym Membership', amount: -50.00, category: 'health', type: 'expense' },
    { id: 23, date: '2026-03-06', description: 'Video Game', amount: -59.99, category: 'entertainment', type: 'expense' },
    { id: 24, date: '2026-03-05', description: 'Grocery Shopping', amount: -78.25, category: 'food', type: 'expense' },
    { id: 25, date: '2026-03-04', description: 'Side Project Income', amount: 800, category: 'income', type: 'income' },
    { id: 26, date: '2026-03-03', description: 'Book Store', amount: -35.00, category: 'shopping', type: 'expense' },
    { id: 27, date: '2026-03-02', description: 'Phone Bill', amount: -85.00, category: 'bills', type: 'expense' },
    { id: 28, date: '2026-03-01', description: 'Salary Deposit', amount: 5000, category: 'income', type: 'income' },
    { id: 29, date: '2026-02-28', description: 'Grocery Shopping', amount: -95.00, category: 'food', type: 'expense' },
    { id: 30, date: '2026-02-27', description: 'Uber', amount: -35.00, category: 'transport', type: 'expense' },
  ];

  return transactions;
};

export const mockTransactions = generateMockTransactions();