import { Search, Filter, RotateCcw, X, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';

const TransactionFilters = () => {
  const { filters, setFilters, resetFilters, darkMode } = useStore();
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const inputClass = `w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${
    darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'
  }`;

  const selectClass = `px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'
  }`;

  const dateInputClass = `w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
    darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200 text-gray-800'
  }`;

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Focus search with "/"
      if (e.key === '/' && !searchFocused) {
        e.preventDefault();
        document.getElementById('transaction-search')?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchFocused]);

  const hasActiveFilters = filters.search || filters.category || filters.type || filters.dateFrom || filters.dateTo;

  // Quick date filters
  const quickDateFilters = [
    { label: 'Today', get: () => ({ dateFrom: new Date().toISOString().substring(0, 10), dateTo: new Date().toISOString().substring(0, 10) }) },
    { label: 'Last 7 days', get: () => { const d = new Date(); d.setDate(d.getDate() - 7); return { dateFrom: d.toISOString().substring(0, 10), dateTo: new Date().toISOString().substring(0, 10) } } },
    { label: 'Last 30 days', get: () => { const d = new Date(); d.setDate(d.getDate() - 30); return { dateFrom: d.toISOString().substring(0, 10), dateTo: new Date().toISOString().substring(0, 10) } } },
    { label: 'This Month', get: () => ({ dateFrom: new Date().toISOString().substring(0, 7) + '-01', dateTo: new Date().toISOString().substring(0, 10) }) },
    { label: 'Last Month', get: () => { const d = new Date(); d.setMonth(d.getMonth() - 1); return { dateFrom: d.toISOString().substring(0, 7) + '-01', dateTo: new Date(d.getFullYear(), d.getMonth() + 1, 0).toISOString().substring(0, 10) } } },
  ];

  return (
    <div className={`rounded-xl shadow-sm border mb-6 transition-colors ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      {/* Mobile Search Bar */}
      <div className="p-4 pb-0 md:p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            id="transaction-search"
            type="text"
            placeholder="Search transactions... (Press '/')"
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
            className={`${inputClass} pl-10`}
          />
          {filters.search && (
            <button
              onClick={() => setFilters({ search: '' })}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Date Filters */}
      <div className="px-4 py-2 overflow-x-auto">
        <div className="flex gap-2">
          {quickDateFilters.map((filter) => {
            const { dateFrom: fDateFrom, dateTo: fDateTo } = filter.get();
            const isActive = filters.dateFrom === fDateFrom && filters.dateTo === fDateTo;

            return (
              <button
                key={filter.label}
                onClick={() => {
                  const { dateFrom, dateTo } = filter.get();
                  setFilters({ dateFrom, dateTo });
                }}
                className={`px-3 py-1 text-xs font-medium rounded-full whitespace-nowrap transition-colors ${
                  isActive
                    ? (darkMode ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30' : 'bg-blue-500 text-white shadow-lg shadow-blue-500/30')
                    : (darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Filter Toggle */}
      <div className="md:hidden px-4 py-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className={`w-full flex items-center justify-between px-4 py-2 rounded-xl ${
            darkMode ? 'glass-btn-dark text-white' : 'glass-btn text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span className="text-sm font-medium">More Filters</span>
            {hasActiveFilters && (
              <span className="px-2 py-0.5 text-xs bg-blue-500 text-white rounded-full">
                Active
              </span>
            )}
          </div>
          <motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </button>
      </div>

      {/* Expandable Filters */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            className="md:hidden overflow-hidden"
            initial={false}
            animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-4 pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Date From */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  From Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={filters.dateFrom}
                    onChange={(e) => setFilters({ dateFrom: e.target.value })}
                    className={`${dateInputClass} pl-10`}
                  />
                </div>
              </div>

              {/* Date To */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  To Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="date"
                    value={filters.dateTo}
                    onChange={(e) => setFilters({ dateTo: e.target.value })}
                    className={`${dateInputClass} pl-10`}
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => setFilters({ category: e.target.value })}
                  className={selectClass}
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Type
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ type: e.target.value })}
                  className={selectClass}
                >
                  <option value="">All Types</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Sort By
                </label>
                <select
                  value={`${filters.sortBy}-${filters.sortOrder}`}
                  onChange={(e) => {
                    const [sortBy, sortOrder] = e.target.value.split('-');
                    setFilters({ sortBy, sortOrder });
                  }}
                  className={selectClass}
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="amount-desc">Highest Amount</option>
                  <option value="amount-asc">Lowest Amount</option>
                  <option value="category-asc">Category A-Z</option>
                </select>
              </div>

              {/* Reset Button */}
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  disabled={!hasActiveFilters}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                    hasActiveFilters
                      ? (darkMode ? 'glass-btn-dark text-gray-300' : 'glass-btn text-gray-600')
                      : 'text-gray-400 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span className="text-sm">Reset</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Always Visible Filters */}
      <div className="hidden md:block p-4 pt-2">
        <div className="grid grid-cols-6 gap-4">
          {/* Date From */}
          <div>
            <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              From Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => setFilters({ dateFrom: e.target.value })}
                className={`${dateInputClass} pl-10`}
              />
            </div>
          </div>

          {/* Date To */}
          <div>
            <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              To Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="date"
                value={filters.dateTo}
                onChange={(e) => setFilters({ dateTo: e.target.value })}
                className={`${dateInputClass} pl-10`}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Category
            </label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ category: e.target.value })}
              className={selectClass}
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Type Filter */}
          <div>
            <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Type
            </label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ type: e.target.value })}
              className={selectClass}
            >
              <option value="">All Types</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Sort By Filter */}
          <div>
            <label className={`block text-xs font-medium mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Sort By
            </label>
            <select
              value={`${filters.sortBy}-${filters.sortOrder}`}
              onChange={(e) => {
                const [sortBy, sortOrder] = e.target.value.split('-');
                setFilters({ sortBy, sortOrder });
              }}
              className={selectClass}
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="amount-desc">Highest Amount</option>
              <option value="amount-asc">Lowest Amount</option>
              <option value="category-asc">Category A-Z</option>
            </select>
          </div>

          {/* Reset Button */}
          <div className="flex items-end">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilters}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ml-auto ${
                hasActiveFilters
                  ? (darkMode ? 'glass-btn-dark text-gray-300' : 'glass-btn text-gray-600')
                  : 'text-gray-400 opacity-50 cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              <span className="text-sm">Reset</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionFilters;