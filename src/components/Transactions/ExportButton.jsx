import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, FileJson, FileSpreadsheet, X, ChevronDown } from 'lucide-react';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';

const ExportButton = () => {
  const { getFilteredTransactions, darkMode } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const transactions = getFilteredTransactions();

  const getCategoryName = (categoryId) => {
    const category = categories.find((c) => c.id === categoryId);
    return category?.name || categoryId;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = transactions.map((t) => [
      formatDate(t.date),
      t.description,
      getCategoryName(t.category),
      t.type,
      t.type === 'expense' ? -t.amount : t.amount,
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    setIsOpen(false);
  };

  const exportToJSON = () => {
    const exportData = transactions.map((t) => ({
      date: formatDate(t.date),
      description: t.description,
      category: getCategoryName(t.category),
      type: t.type,
      amount: t.type === 'expense' ? -t.amount : t.amount,
    }));

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: 'application/json',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `transactions_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
          darkMode
            ? 'bg-gray-700 text-gray-200 hover:bg-gray-600 border border-gray-600'
            : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Download className="w-4 h-4" />
        Export
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className={`absolute left-0 sm:left-auto sm:right-0 mt-2 w-48 rounded-xl shadow-lg border z-20 overflow-hidden ${
                darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
              }`}
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.15 }}
            >
              <button
                onClick={exportToCSV}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  darkMode
                    ? 'hover:bg-gray-700 text-gray-200'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <FileSpreadsheet className="w-4 h-4 text-green-500" />
                <span className="text-sm">Export as CSV</span>
              </button>
              <button
                onClick={exportToJSON}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  darkMode
                    ? 'hover:bg-gray-700 text-gray-200'
                    : 'hover:bg-gray-50 text-gray-700'
                }`}
              >
                <FileJson className="w-4 h-4 text-blue-500" />
                <span className="text-sm">Export as JSON</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ExportButton;