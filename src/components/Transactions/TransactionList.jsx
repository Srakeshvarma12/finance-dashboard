import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Trash2, Plus, Search, Calendar, Tag, DollarSign, AlignLeft } from 'lucide-react';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';
import TransactionFilters from './TransactionFilters';
import TransactionModal from './TransactionModal';
import ExportButton from './ExportButton';
import EmptyState from '../common/EmptyState';

const TransactionList = () => {
  const { role, getFilteredTransactions, deleteTransaction, darkMode, filters, resetFilters } = useStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  const transactions = getFilteredTransactions();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(Math.abs(amount));
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category?.name || categoryId;
  };

  const getCategoryColor = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category?.color || '#64748b';
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  const handleAddNew = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  // Mobile card component
  const TransactionCard = ({ transaction, index }) => (
    <motion.div
      key={transaction.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ delay: index * 0.03 }}
      className={`p-4 rounded-xl border mb-3 ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <h3 className={`font-medium truncate ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {transaction.description}
          </h3>
          <p className={`text-xs mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {formatDate(transaction.date)}
          </p>
        </div>
        <div className={`text-right font-semibold ${
          transaction.type === 'income' ? 'text-green-500' : 'text-red-500'
        }`}>
          {transaction.type === 'income' ? '+' : '-'}
          {formatCurrency(transaction.amount)}
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-3">
        <span
          className="inline-flex px-2 py-1 text-xs font-medium rounded-full"
          style={{
            backgroundColor: `${getCategoryColor(transaction.category)}20`,
            color: getCategoryColor(transaction.category),
          }}
        >
          {getCategoryName(transaction.category)}
        </span>
        <span
          className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
            transaction.type === 'income'
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}
        >
          {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
        </span>
      </div>

      {role === 'admin' && (
        <div className="flex items-center gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={() => handleEdit(transaction)}
            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm font-medium transition-all ${
              darkMode
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30'
                : 'glass-btn text-blue-600'
            }`}
          >
            <Edit2 className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => handleDelete(transaction.id)}
            className={`flex-1 flex items-center justify-center gap-1 py-2 rounded-xl text-sm font-medium transition-all ${
              darkMode
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-900/30'
                : 'glass-btn text-red-600'
            }`}
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      )}
    </motion.div>
  );

  return (
    <div>
      <motion.div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <motion.h2
          className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
        >
          Transactions
        </motion.h2>
        <div className="flex items-center gap-2">
          <ExportButton />
          {role === 'admin' && (
            <motion.button
              onClick={handleAddNew}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                darkMode
                  ? 'glass-btn-dark text-white'
                  : 'glass-btn text-gray-800'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Transaction</span>
              <span className="sm:hidden">Add</span>
            </motion.button>
          )}
        </div>
      </motion.div>

      <TransactionFilters />

      <motion.div
        className={`rounded-xl shadow-sm border transition-colors ${
          darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        {transactions.length === 0 ? (
          <EmptyState 
            type={(filters.search || filters.category || filters.type) ? 'search' : 'transactions'}
            searchTerm={filters.search}
            onReset={(filters.search || filters.category || filters.type) ? resetFilters : undefined}
          />
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
              <table className="w-full">
                <thead className={darkMode ? 'bg-gray-700 border-b border-gray-600' : 'bg-gray-50 border-b border-gray-100'}>
                  <tr>
                    <th className={`text-left px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Date</th>
                    <th className={`text-left px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Description</th>
                    <th className={`text-left px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Category</th>
                    <th className={`text-left px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Type</th>
                    <th className={`text-right px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Amount</th>
                    {role === 'admin' && <th className={`text-right px-4 py-3 text-xs font-medium uppercase tracking-wider ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Actions</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  <AnimatePresence>
                    {transactions.map((transaction) => (
                      <motion.tr
                        key={transaction.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`transition-colors ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}`}
                      >
                        <td className={`px-4 py-3 text-sm whitespace-nowrap ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                          {formatDate(transaction.date)}
                        </td>
                        <td className={`px-4 py-3 text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                          {transaction.description}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-medium rounded-full" style={{ backgroundColor: `${getCategoryColor(transaction.category)}20`, color: getCategoryColor(transaction.category) }}>
                            {getCategoryName(transaction.category)}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm">
                          <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${transaction.type === 'income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                            {transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}
                          </span>
                        </td>
                        <td className={`px-4 py-3 text-sm font-semibold text-right ${transaction.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                          {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                        </td>
                        {role === 'admin' && (
                          <td className="px-4 py-3 whitespace-nowrap text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button onClick={() => handleEdit(transaction)} className={`p-2 rounded-xl ${darkMode ? 'bg-blue-600 hover:bg-blue-500 shadow-lg' : 'glass-btn'}`}>
                                <Edit2 className={`w-4 h-4 ${darkMode ? 'text-white' : 'text-blue-600'}`} />
                              </button>
                              <button onClick={() => handleDelete(transaction.id)} className={`p-2 rounded-xl ${darkMode ? 'bg-red-600 hover:bg-red-500 shadow-lg' : 'glass-btn'}`}>
                                <Trash2 className={`w-4 h-4 ${darkMode ? 'text-white' : 'text-red-600'}`} />
                              </button>
                            </div>
                          </td>
                        )}
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile/Tablet Card View */}
            <div className="lg:hidden p-4">
              <AnimatePresence>
                {transactions.map((transaction, index) => (
                  <TransactionCard key={transaction.id} transaction={transaction} index={index} />
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </motion.div>

      <TransactionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTransaction(null);
        }}
        editingTransaction={editingTransaction}
      />
    </div>
  );
};

export default TransactionList;