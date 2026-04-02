import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, DollarSign, PieChart, Calendar } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';
import EmptyState from '../common/EmptyState';

const InsightsPanel = () => {
  const { transactions, darkMode } = useStore();

  const insights = useMemo(() => {
    const expenses = transactions.filter((t) => t.type === 'expense');
    const income = transactions.filter((t) => t.type === 'income');

    const categoryTotals = {};
    expenses.forEach((t) => {
      if (!categoryTotals[t.category]) categoryTotals[t.category] = 0;
      categoryTotals[t.category] += Math.abs(t.amount);
    });

    const highestCategory = Object.entries(categoryTotals).reduce(
      (max, [cat, total]) => (total > max.total ? { id: cat, total } : max),
      { id: null, total: 0 }
    );

    const highestCategoryInfo = categories.find((c) => c.id === highestCategory.id);

    const months = [...new Set(transactions.map((t) => t.date.substring(0, 7)))].sort();

    let monthlyComparison = null;
    if (months.length >= 2) {
      const currentMonth = months[months.length - 1];
      const prevMonth = months[months.length - 2];

      const currentExpenses = expenses.filter((t) => t.date.startsWith(currentMonth))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
      const prevExpenses = expenses.filter((t) => t.date.startsWith(prevMonth))
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

      const percentChange = prevExpenses > 0
        ? ((currentExpenses - prevExpenses) / prevExpenses) * 100
        : 0;

      monthlyComparison = { current: currentExpenses, previous: prevExpenses, percentChange, isIncrease: currentExpenses > prevExpenses };
    }

    const totalIncome = income.reduce((sum, t) => sum + t.amount, 0);
    const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    return { highestCategory: highestCategoryInfo, highestAmount: highestCategory.total, monthlyComparison, savingsRate };
  }, [transactions]);

  const formatCurrency = (value) => {
    if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(1)}k`;
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  const categoryChartData = useMemo(() => {
    const categoryTotals = {};
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      if (!categoryTotals[t.category]) categoryTotals[t.category] = 0;
      categoryTotals[t.category] += Math.abs(t.amount);
    });
    return Object.entries(categoryTotals)
      .map(([id, total]) => ({ name: categories.find((c) => c.id === id)?.name || id, total, color: categories.find((c) => c.id === id)?.color || '#64748b' }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);
  }, [transactions]);

  const cardClass = `rounded-2xl p-4 md:p-6 shadow-lg border transition-colors ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'}`;
  const titleClass = `text-xs md:text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`;
  const textClass = darkMode ? 'text-white' : 'text-gray-800';
  const textSecondaryClass = darkMode ? 'text-gray-400' : 'text-gray-500';

  if (transactions.length === 0) {
    return (
      <div className="space-y-4 md:space-y-6">
        <h2 className={`text-xl font-semibold ${textClass}`}>Insights</h2>
        <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <EmptyState type="transactions" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <h2 className={`text-xl font-semibold ${textClass}`}>Insights</h2>

      {/* Stats Cards - Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {insights.highestCategory && (
          <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-start gap-3">
              <div className="p-2 md:p-3 rounded-xl" style={{ backgroundColor: `${insights.highestCategory.color}20` }}>
                <PieChart className="w-5 h-5" style={{ color: insights.highestCategory.color }} />
              </div>
              <div className="flex-1">
                <p className={titleClass}>Highest Spending</p>
                <p className={`text-lg md:text-xl font-semibold mt-1 ${textClass}`}>{insights.highestCategory.name}</p>
                <p className={`text-sm ${textSecondaryClass}`}>{formatCurrency(insights.highestAmount)}</p>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-start gap-3">
            <div className={`p-2 md:p-3 rounded-xl ${insights.savingsRate >= 20 ? 'bg-green-100' : insights.savingsRate >= 0 ? 'bg-yellow-100' : 'bg-red-100'}`}>
              <DollarSign className={`w-5 h-5 ${insights.savingsRate >= 20 ? 'text-green-600' : insights.savingsRate >= 0 ? 'text-yellow-600' : 'text-red-600'}`} />
            </div>
            <div className="flex-1">
              <p className={titleClass}>Savings Rate</p>
              <p className={`text-lg md:text-xl font-semibold mt-1 ${textClass}`}>{insights.savingsRate.toFixed(1)}%</p>
              <p className={`text-sm ${textSecondaryClass}`}>{insights.savingsRate >= 20 ? 'Great savings!' : insights.savingsRate >= 0 ? 'Room for improvement' : 'Spending more than earning'}</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Monthly Comparison */}
      {insights.monthlyComparison && (
        <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div className="flex items-center gap-2 mb-4">
            <Calendar className="w-4 h-4 text-gray-400" />
            <p className={titleClass}>Monthly Comparison</p>
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className={`flex items-center gap-1 ${insights.monthlyComparison.isIncrease ? 'text-red-500' : 'text-green-500'}`}>
              {insights.monthlyComparison.isIncrease ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
              <span className="text-lg font-semibold">{Math.abs(insights.monthlyComparison.percentChange).toFixed(1)}%</span>
            </div>
            <span className={`text-sm ${textSecondaryClass}`}>{insights.monthlyComparison.isIncrease ? 'increase' : 'decrease'}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <p className={`text-xs ${textSecondaryClass}`}>This Month</p>
              <p className={`text-base font-semibold ${textClass}`}>{formatCurrency(insights.monthlyComparison.current)}</p>
            </div>
            <div className={`p-3 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
              <p className={`text-xs ${textSecondaryClass}`}>Last Month</p>
              <p className={`text-base font-semibold ${textClass}`}>{formatCurrency(insights.monthlyComparison.previous)}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Top Categories Chart */}
      {categoryChartData.length > 0 && (
        <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <p className={`${titleClass} mb-4`}>Top Categories</p>
          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} layout="vertical" margin={{ left: 10 }}>
                <XAxis type="number" tickFormatter={(v) => `$${v}`} stroke={darkMode ? '#9ca3af' : '#94a3b8'} fontSize={10} />
                <YAxis type="category" dataKey="name" stroke={darkMode ? '#9ca3af' : '#94a3b8'} fontSize={10} width={70} />
                <Tooltip formatter={(value) => [formatCurrency(value), 'Total']} contentStyle={{ fontSize: '12px' }} />
                <Bar dataKey="total" radius={[0, 4, 4, 0]}>
                  {categoryChartData.map((entry, index) => (
                    <Bar key={`bar-${index}`} fill={entry.color} dataKey="total" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Quick Observation */}
      <motion.div
        className={`rounded-2xl p-4 md:p-5 border ${
          darkMode ? 'bg-blue-900/30 border-blue-800' : 'bg-blue-50 border-blue-100'
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <div className="flex gap-3">
          <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
          <div>
            <p className={`font-medium text-sm ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>Quick Observation</p>
            <p className={`text-sm mt-1 ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              {insights.savingsRate >= 20
                ? `Great job! You're saving ${insights.savingsRate.toFixed(1)}% of your income. Keep it up!`
                : insights.savingsRate >= 0
                ? 'Try to save at least 20% of your income for better financial health.'
                : "You've spent more than you've earned this month. Consider reviewing your expenses."}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default InsightsPanel;