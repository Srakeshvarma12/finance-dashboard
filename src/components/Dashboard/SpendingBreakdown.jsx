import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import useStore from '../../store/useStore';
import { categories } from '../../data/mockData';
import EmptyState from '../common/EmptyState';

const SpendingBreakdown = () => {
  const { transactions, darkMode } = useStore();

  const chartData = useMemo(() => {
    const categoryTotals = {};

    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        if (!categoryTotals[t.category]) {
          categoryTotals[t.category] = 0;
        }
        categoryTotals[t.category] += Math.abs(t.amount);
      });

    return Object.entries(categoryTotals).map(([categoryId, total]) => {
      const category = categories.find((c) => c.id === categoryId);
      return {
        name: category?.name || categoryId,
        value: total,
        color: category?.color || '#64748b',
      };
    });
  }, [transactions]);

  const formatCurrency = (value) => {
    if (Math.abs(value) >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const totalExpenses = useMemo(() => {
    return chartData.reduce((sum, item) => sum + item.value, 0);
  }, [chartData]);

  const textColor = darkMode ? '#9ca3af' : '#64748b';

  return (
    <motion.div
      className={`rounded-2xl p-4 md:p-6 shadow-lg border transition-colors card-hover ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className={`text-base md:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Spending Breakdown
          </h3>
          <p className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            By category
          </p>
        </div>
        <div className="mt-2 sm:mt-0 text-right">
          <p className={`text-lg md:text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {formatCurrency(totalExpenses)}
          </p>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Total
          </p>
        </div>
      </div>

      {chartData.length > 0 ? (
        <div className="h-[260px] md:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart margin={{ top: 20, right: 0, bottom: 20, left: 0 }}>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={70}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name) => [formatCurrency(value), name]}
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#fff',
                  border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: darkMode ? '#fff' : '#1e293b',
                }}
                labelStyle={{ color: darkMode ? '#9ca3af' : '#64748b' }}
              />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                iconType="circle"
                iconSize={8}
                formatter={(value) => (
                  <span style={{ color: textColor, fontSize: '11px' }}>{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <EmptyState type="transactions" />
      )}

      {/* Mobile-friendly category list */}
      <div className="mt-4 space-y-2 md:hidden">
        {chartData.slice(0, 4).map((item) => (
          <div key={item.name} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-sm text-gray-600 dark:text-gray-300">{item.name}</span>
            </div>
            <span className="text-sm font-medium">{formatCurrency(item.value)}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default SpendingBreakdown;