import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';
import { useState } from 'react';

const RecentTransactions = ({ onViewAll }) => {
  const { transactions, darkMode, role, setActiveView } = useStore();
  const [showAll, setShowAll] = useState(false);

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

  const recentTransactions = showAll ? transactions.slice(0, 10) : transactions.slice(0, 5);

  const handleViewAll = () => {
    setActiveView('transactions');
  };

  return (
    <motion.div
      className={`rounded-2xl p-4 md:p-6 shadow-lg border backdrop-blur-sm ${
        darkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-100'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className={`text-base md:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Recent Transactions
          </h3>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Your latest activity
          </p>
        </div>
        <button
          onClick={handleViewAll}
          className={`flex items-center gap-1 text-sm font-medium ${
            darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'
          }`}
        >
          View All
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        {recentTransactions.map((transaction, index) => (
          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + index * 0.05 }}
            className={`flex items-center justify-between p-3 rounded-xl ${
              darkMode ? 'bg-gray-700/50 hover:bg-gray-700' : 'bg-gray-50 hover:bg-gray-100'
            } transition-colors`}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${getCategoryColor(transaction.category)}20` }}
              >
                <span
                  className="text-xs font-medium"
                  style={{ color: getCategoryColor(transaction.category) }}
                >
                  {transaction.category.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {transaction.description}
                </p>
                <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  {getCategoryName(transaction.category)} • {formatDate(transaction.date)}
                </p>
              </div>
            </div>
            <div className={`text-sm font-semibold ${
              transaction.type === 'income' ? 'text-green-500' : 'text-red-500'
            }`}>
              {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
            </div>
          </motion.div>
        ))}
      </div>

      {transactions.length > 5 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className={`w-full mt-4 text-sm font-medium py-2 rounded-xl transition-colors ${
            darkMode
              ? 'text-gray-400 hover:text-gray-300 hover:bg-gray-700'
              : 'text-gray-600 hover:text-gray-700 hover:bg-gray-100'
          }`}
        >
          {showAll ? 'Show Less' : `Show ${transactions.length - 5} More`}
        </button>
      )}
    </motion.div>
  );
};

export default RecentTransactions;