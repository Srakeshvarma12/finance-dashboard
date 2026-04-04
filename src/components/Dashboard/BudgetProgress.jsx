import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingDown, TrendingUp, AlertTriangle, Edit2, Check, X } from 'lucide-react';
import useStore from '../../store/useStore';

const BudgetProgress = () => {
  const { transactions, darkMode, customBudget, setCustomBudget, role } = useStore();
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState('');

  const budgetData = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const income = transactions.filter((t) => t.type === 'income');

    const currentMonth = new Date().toISOString().substring(0, 7);
    const monthlyExpenses = expenses
      .filter((t) => t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const monthlyIncome = income
      .filter((t) => t.date.startsWith(currentMonth))
      .reduce((sum, t) => sum + t.amount, 0);

    // Use custom budget if set, otherwise calculate default
    const budget = customBudget ? parseFloat(customBudget) : Math.max(monthlyIncome * 0.5, 2000);
    const remaining = budget - monthlyExpenses;
    const percentage = (monthlyExpenses / budget) * 100;
    const isOverBudget = remaining < 0;

    return {
      budget,
      spent: monthlyExpenses,
      remaining: Math.abs(remaining),
      percentage: Math.min(percentage, 100),
      isOverBudget,
      daysLeft: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate(),
      dailyBudget: Math.abs(remaining) / Math.max(new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0).getDate() - new Date().getDate(), 1)
    };
  }, [transactions, customBudget]);

  const formatCurrency = (value) => {
    if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(1)}k`;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  const getRingColor = () => {
    if (budgetData.percentage >= 90) return '#ef4444';
    if (budgetData.percentage >= 70) return '#f59e0b';
    return '#10b981';
  };

  const getStatus = () => {
    if (budgetData.isOverBudget) {
      return { text: 'Over Budget', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' };
    }
    if (budgetData.percentage >= 90) {
      return { text: 'Critical', color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' };
    }
    if (budgetData.percentage >= 70) {
      return { text: 'Warning', color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900/30' };
    }
    return { text: 'On Track', color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' };
  };

  const handleSaveBudget = () => {
    if (budgetInput && parseFloat(budgetInput) > 0) {
      setCustomBudget(budgetInput);
      setIsEditingBudget(false);
      setBudgetInput('');
    }
  };

  const handleClearBudget = () => {
    setCustomBudget(null);
    setIsEditingBudget(false);
    setBudgetInput('');
  };

  const status = getStatus();
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (budgetData.percentage / 100) * circumference;

  return (
    <motion.div
      className={`rounded-2xl p-4 md:p-6 shadow-lg border backdrop-blur-sm ${
        darkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-100'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className={`text-base md:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Monthly Budget
          </h3>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
            {budgetData.isOverBudget ? <AlertTriangle className="w-3 h-3" /> : <Target className="w-3 h-3" />}
            {status.text}
          </div>
          {/* Edit Budget Button */}
          {role === 'admin' && (
            <button
              onClick={() => {
                setBudgetInput(customBudget || budgetData.budget.toString());
                setIsEditingBudget(true);
              }}
              className={`p-1.5 rounded-lg ${darkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-500'}`}
              title="Set custom budget"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Budget Input (when editing) */}
      {isEditingBudget && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className={`mb-4 p-3 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}
        >
          <p className={`text-xs mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Set your monthly budget limit
          </p>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <span className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                $
              </span>
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                placeholder="Enter budget amount"
                className={`w-full pl-7 pr-3 py-2 text-sm rounded-lg border ${
                  darkMode ? 'bg-gray-600 border-gray-500 text-white' : 'bg-white border-gray-200 text-gray-800'
                } focus:outline-none focus:ring-2 focus:ring-blue-500`}
              />
            </div>
            <button
              onClick={handleSaveBudget}
              className="p-2 rounded-lg bg-green-500 hover:bg-green-600 text-white"
              title="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            {customBudget && (
              <button
                onClick={handleClearBudget}
                className="p-2 rounded-lg bg-gray-500 hover:bg-gray-600 text-white"
                title="Use auto-calculated"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          {customBudget && (
            <p className={`text-xs mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Click X to use auto-calculated budget (50% of income or $2000 min)
            </p>
          )}
        </motion.div>
      )}

      {/* SVG Ring Chart */}
      <div className="flex items-center justify-center mb-4">
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke={darkMode ? '#374151' : '#e5e7eb'}
              strokeWidth="10"
              fill="none"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="45"
              stroke={getRingColor()}
              strokeWidth="10"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              {budgetData.percentage.toFixed(0)}%
            </span>
            <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Spent
            </span>
          </div>
        </div>
      </div>

      {/* Budget details */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {customBudget ? 'Your Budget' : 'Budget'}
          </p>
          <p className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {formatCurrency(budgetData.budget)}
          </p>
          {customBudget && (
            <p className={`text-xs text-green-500`}>Custom</p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {budgetData.isOverBudget ? 'Over by' : 'Remaining'}
          </p>
          <p className={`text-sm font-semibold ${budgetData.isOverBudget ? 'text-red-500' : 'text-green-500'}`}>
            {formatCurrency(budgetData.remaining)}
            {budgetData.isOverBudget ? '' : ' left'}
          </p>
        </div>
      </div>

      {/* Daily budget */}
      <div className={`mt-3 p-3 rounded-xl flex items-center justify-between ${
        darkMode ? 'bg-gray-700/30' : 'bg-blue-50'
      }`}>
        <div className="flex items-center gap-2">
          {budgetData.isOverBudget ? (
            <TrendingDown className="w-4 h-4 text-red-500" />
          ) : (
            <TrendingUp className="w-4 h-4 text-green-500" />
          )}
          <span className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {budgetData.isOverBudget ? 'Over daily limit' : 'Daily budget'}
          </span>
        </div>
        <span className={`text-sm font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          {formatCurrency(budgetData.dailyBudget)}/day
        </span>
      </div>
    </motion.div>
  );
};

export default BudgetProgress;