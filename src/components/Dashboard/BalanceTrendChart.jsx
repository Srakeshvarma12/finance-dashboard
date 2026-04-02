import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import useStore from '../../store/useStore';
import EmptyState from '../common/EmptyState';

const BalanceTrendChart = () => {
  const { transactions, darkMode } = useStore();

  const chartData = useMemo(() => {
    const monthlyData = {};

    transactions.forEach((t) => {
      const month = t.date.substring(0, 7);
      if (!monthlyData[month]) {
        monthlyData[month] = { month, balance: 0 };
      }
      monthlyData[month].balance += t.amount;
    });

    const sortedMonths = Object.keys(monthlyData).sort();
    let runningBalance = 0;

    return sortedMonths.map((month) => {
      runningBalance += monthlyData[month].balance;
      return {
        ...monthlyData[month],
        balance: runningBalance,
        month: new Date(month + '-01').toLocaleDateString('en-US', {
          month: 'short',
          year: '2-digit',
        }),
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
      maximumSignificantDigits: 3,
    }).format(value);
  };

  const textColor = darkMode ? '#9ca3af' : '#94a3b8';
  const gridColor = darkMode ? '#374151' : '#f0f0f0';

  return (
    <motion.div
      className={`rounded-2xl p-4 md:p-6 shadow-lg border transition-colors ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 md:mb-6">
        <div>
          <h3 className={`text-base md:text-lg font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            Balance Trend
          </h3>
          <p className={`text-xs md:text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Your balance over time
          </p>
        </div>
        <div className={`mt-2 sm:mt-0 px-3 py-1.5 rounded-full text-xs font-medium ${
          chartData.length === 0 ? 'bg-gray-100 text-gray-500 dark:bg-gray-700 dark:text-gray-400' :
          chartData[chartData.length - 1].balance >= 0
            ? 'bg-green-100 text-green-700'
            : 'bg-red-100 text-red-700'
        }`}>
          {chartData.length === 0 ? 'No Data' : chartData[chartData.length - 1].balance >= 0 ? 'Positive' : 'Negative'}
        </div>
      </div>

      <div className="h-48 md:h-72">
        {transactions.length === 0 ? (
          <EmptyState type="transactions" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 10, fill: textColor }}
                stroke={textColor}
                axisLine={{ stroke: gridColor }}
                tickLine={false}
                interval={0}
              />
              <YAxis
                tick={{ fontSize: 10, fill: textColor }}
                stroke={textColor}
                axisLine={false}
                tickLine={false}
                tickFormatter={formatCurrency}
                width={60}
              />
              <Tooltip
                formatter={(value) => [formatCurrency(value), 'Balance']}
                contentStyle={{
                  backgroundColor: darkMode ? '#1f2937' : '#fff',
                  border: `1px solid ${darkMode ? '#374151' : '#e2e8f0'}`,
                  borderRadius: '12px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="balance"
                stroke="#3b82f6"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorBalance)"
                dot={{ fill: '#3b82f6', strokeWidth: 2, r: 3, stroke: '#fff' }}
                activeDot={{ r: 5, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
};

export default BalanceTrendChart;