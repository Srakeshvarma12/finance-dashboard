import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, AlertCircle, DollarSign, PieChart, Calendar, Target, Wallet, PiggyBank, Zap } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from 'recharts';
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

    // Additional insights
    const avgDailySpending = expenses.length > 0 ? totalExpenses / 30 : 0;
    const transactionCount = transactions.length;
    const avgTransaction = transactionCount > 0 ? totalExpenses / expenses.length : 0;

    return {
      highestCategory: highestCategoryInfo,
      highestAmount: highestCategory.total,
      monthlyComparison,
      savingsRate,
      avgDailySpending,
      transactionCount,
      avgTransaction,
      totalIncome,
      totalExpenses
    };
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

  const cardClass = `rounded-2xl p-4 md:p-6 shadow-lg border transition-colors card-hover backdrop-blur-sm ${
    darkMode ? 'bg-gray-800/80 border-gray-700' : 'bg-white/80 border-gray-100'
  }`;

  const statCardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        delay: i * 0.1,
        type: 'spring',
        stiffness: 100,
        damping: 15
      }
    })
  };

  if (transactions.length === 0) {
    return (
      <div className="space-y-4 md:space-y-6">
        <motion.h2
          className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Insights
        </motion.h2>
        <motion.div className={cardClass} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <EmptyState type="transactions" />
        </motion.div>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-6">
      <motion.h2
        className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        Insights
      </motion.h2>

      {/* Hero Stats Cards - Enhanced */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {[
          {
            icon: Wallet,
            label: 'Total Income',
            value: insights.totalIncome,
            color: 'from-green-400 to-emerald-500',
            bgGradient: 'from-green-50/80 to-emerald-100/80',
            textColor: 'text-green-600',
            glowColor: 'green'
          },
          {
            icon: Target,
            label: 'Total Expenses',
            value: insights.totalExpenses,
            color: 'from-red-400 to-rose-500',
            bgGradient: 'from-red-50/80 to-rose-100/80',
            textColor: 'text-red-600',
            glowColor: 'red'
          },
          {
            icon: PiggyBank,
            label: 'Savings Rate',
            value: `${insights.savingsRate.toFixed(1)}%`,
            color: insights.savingsRate >= 20 ? 'from-blue-400 to-cyan-500' : insights.savingsRate >= 0 ? 'from-yellow-400 to-orange-500' : 'from-red-400 to-pink-500',
            bgGradient: insights.savingsRate >= 20 ? 'from-blue-50/80 to-cyan-100/80' : insights.savingsRate >= 0 ? 'from-yellow-50/80 to-orange-100/80' : 'from-red-50/80 to-pink-100/80',
            textColor: insights.savingsRate >= 20 ? 'text-blue-600' : insights.savingsRate >= 0 ? 'text-yellow-600' : 'text-red-600',
            glowColor: insights.savingsRate >= 20 ? 'blue' : insights.savingsRate >= 0 ? 'yellow' : 'red',
            isPercent: true
          },
          {
            icon: Zap,
            label: 'Daily Avg',
            value: insights.avgDailySpending,
            color: 'from-purple-400 to-violet-500',
            bgGradient: 'from-purple-50/80 to-violet-100/80',
            textColor: 'text-purple-600',
            glowColor: 'purple'
          }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            custom={index}
            variants={statCardVariants}
            initial="hidden"
            animate="visible"
            className={`relative overflow-hidden rounded-2xl p-3 md:p-5 shadow-lg border backdrop-blur-sm ${
              darkMode ? 'bg-gray-800/80 border-gray-700' : `bg-gradient-to-br ${stat.bgGradient} border-gray-100`
            }`}
          >
            {/* Glow effect */}
            <div className={`absolute -top-8 -right-8 w-16 h-16 rounded-full opacity-20 bg-gradient-to-br ${stat.color}`} />

            <div className="flex items-start justify-between">
              <div className={`p-2 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
              </div>
            </div>

            <div className="mt-2 md:mt-3">
              <p className={`text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {stat.label}
              </p>
              <p className={`text-sm md:text-xl font-bold mt-0.5 ${darkMode ? 'text-white' : stat.textColor}`}>
                {stat.isPercent ? stat.value : formatCurrency(stat.value)}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Insights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        {/* Highest Spending Category - Enhanced */}
        {insights.highestCategory && (
          <motion.div
            className={cardClass}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl" style={{ backgroundColor: `${insights.highestCategory.color}20` }}>
                <PieChart className="w-5 h-5" style={{ color: insights.highestCategory.color }} />
              </div>
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Highest Spending Category
                </p>
                <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                  {insights.highestCategory.name}
                </p>
              </div>
            </div>

            {/* Animated progress bar */}
            <div className="relative h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ backgroundColor: insights.highestCategory.color }}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
              />
            </div>
            <p className={`text-sm mt-2 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              Total: <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {formatCurrency(insights.highestAmount)}
              </span>
            </p>
          </motion.div>
        )}

        {/* Monthly Comparison - Enhanced */}
        {insights.monthlyComparison && (
          <motion.div
            className={cardClass}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-gray-400" />
              <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Monthly Comparison
              </p>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <motion.div
                className={`flex items-center gap-2 px-3 py-2 rounded-xl ${
                  insights.monthlyComparison.isIncrease
                    ? 'bg-red-100 dark:bg-red-900/30'
                    : 'bg-green-100 dark:bg-green-900/30'
                }`}
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.6 }}
              >
                {insights.monthlyComparison.isIncrease
                  ? <TrendingUp className="w-5 h-5 text-red-500" />
                  : <TrendingDown className="w-5 h-5 text-green-500" />
                }
                <span className={`text-xl font-bold ${
                  insights.monthlyComparison.isIncrease ? 'text-red-500' : 'text-green-500'
                }`}>
                  {Math.abs(insights.monthlyComparison.percentChange).toFixed(1)}%
                </span>
              </motion.div>
              <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {insights.monthlyComparison.isIncrease ? 'expenses increased' : 'expenses decreased'}
              </span>
            </div>

            {/* Comparison bars */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>This Month</span>
                  <span className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                    {formatCurrency(insights.monthlyComparison.current)}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${insights.monthlyComparison.isIncrease ? 'bg-red-500' : 'bg-green-500'}`}
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>Last Month</span>
                  <span className={`font-semibold ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                    {formatCurrency(insights.monthlyComparison.previous)}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div className="h-full w-[60%] bg-gray-400 dark:bg-gray-500 rounded-full" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Top Categories Chart - Enhanced */}
      {categoryChartData.length > 0 && (
        <motion.div
          className={cardClass}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                Spending by Category
              </p>
              <p className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                Top Categories
              </p>
            </div>
            <div className="flex items-center gap-1">
              {categoryChartData.slice(0, 3).map((cat, i) => (
                <div
                  key={i}
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
              ))}
            </div>
          </div>

          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryChartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <defs>
                  {categoryChartData.map((entry, index) => (
                    <linearGradient key={`gradient-${index}`} id={`barGradient${index}`} x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor={entry.color} stopOpacity={0.8} />
                      <stop offset="100%" stopColor={entry.color} stopOpacity={1} />
                    </linearGradient>
                  ))}
                </defs>
                <XAxis
                  type="number"
                  tickFormatter={(v) => `$${v}`}
                  stroke={darkMode ? '#9ca3af' : '#94a3b8'}
                  fontSize={10}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke={darkMode ? '#9ca3af' : '#94a3b8'}
                  fontSize={10}
                  width={80}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), 'Total']}
                  contentStyle={{
                    backgroundColor: darkMode ? '#1f2937' : '#fff',
                    border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: darkMode ? '#fff' : '#1e293b',
                  }}
                  labelStyle={{ color: darkMode ? '#9ca3af' : '#64748b' }}
                />
                <Bar
                  dataKey="total"
                  radius={[0, 8, 8, 0]}
                  fill={`url(#barGradient0)`}
                >
                  {categoryChartData.map((entry, index) => (
                    <Bar
                      key={`bar-${index}`}
                      fill={`url(#barGradient${index})`}
                      dataKey="total"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Quick Observation - Animated */}
      <motion.div
        className={`rounded-2xl p-5 border overflow-hidden relative ${
          darkMode ? 'bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-blue-800/50' : 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-100'
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full" />
        <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-gradient-to-br from-purple-400/10 to-pink-400/10 rounded-full" />

        <div className="flex gap-4 items-start relative">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8, type: 'spring' }}
            className={`p-3 rounded-xl ${
              insights.savingsRate >= 20
                ? 'bg-green-500'
                : insights.savingsRate >= 0
                  ? 'bg-yellow-500'
                  : 'bg-red-500'
            }`}
          >
            <AlertCircle className="w-5 h-5 text-white" />
          </motion.div>
          <div className="flex-1">
            <p className={`font-semibold text-sm ${darkMode ? 'text-blue-300' : 'text-blue-800'}`}>
              Financial Insight
            </p>
            <p className={`text-sm mt-1 leading-relaxed ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              {insights.savingsRate >= 20
                ? `Excellent! You're saving ${insights.savingsRate.toFixed(1)}% of your income. That's above the recommended 20% threshold. Keep maintaining this healthy habit!`
                : insights.savingsRate >= 0
                ? `Your savings rate is ${insights.savingsRate.toFixed(1)}%. Aim for at least 20% to build a strong financial foundation. Consider tracking your expenses more closely.`
                : `Alert: You've spent more than you've earned! Your savings rate is negative at ${insights.savingsRate.toFixed(1)}%. Review your recent expenses and create a budget to get back on track.`
              }
            </p>

            {/* Additional tip */}
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              transition={{ delay: 0.9 }}
              className={`mt-3 p-3 rounded-xl ${
                darkMode ? 'bg-gray-800/50' : 'bg-white/50'
              }`}
            >
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <span className="font-medium">Tip:</span> Your average transaction is{' '}
                <span className={darkMode ? 'text-white font-semibold' : 'text-gray-800 font-semibold'}>
                  {formatCurrency(insights.avgTransaction)}
                </span>.
                {insights.avgTransaction > 100
                  ? ' Consider breaking down larger purchases into smaller installments.'
                  : ' Keep your spending consistent!'
                }
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Stats Summary */}
      <motion.div
        className={cardClass}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <p className={`text-sm font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-4`}>
          Quick Stats
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Transactions', value: insights.transactionCount },
            { label: 'Income Count', value: transactions.filter(t => t.type === 'income').length },
            { label: 'Expense Count', value: transactions.filter(t => t.type === 'expense').length },
            { label: 'Categories Used', value: Object.keys(categoryChartData).length },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className={`text-center p-3 rounded-xl ${darkMode ? 'bg-gray-700/50' : 'bg-gray-50'}`}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.9 + index * 0.1 }}
            >
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
                {stat.value}
              </p>
              <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default InsightsPanel;