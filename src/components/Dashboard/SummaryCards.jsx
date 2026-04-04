import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Wallet } from 'lucide-react';
import useStore from '../../store/useStore';

const SummaryCards = () => {
  const { getTotalBalance, getTotalIncome, getTotalExpenses, darkMode } = useStore();

  const balance = getTotalBalance();
  const income = getTotalIncome();
  const expenses = getTotalExpenses();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const cards = [
    {
      title: 'Total Balance',
      amount: formatCurrency(balance),
      icon: Wallet,
      color: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      textColor: balance >= 0 ? 'text-green-600' : 'text-red-600',
    },
    {
      title: 'Total Income',
      amount: formatCurrency(income),
      icon: ArrowUpRight,
      color: 'from-green-500 to-green-600',
      bgGradient: 'from-green-50 to-green-100',
      textColor: 'text-green-600',
    },
    {
      title: 'Total Expenses',
      amount: formatCurrency(expenses),
      icon: ArrowDownRight,
      color: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
      textColor: 'text-red-600',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  };

  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          variants={cardVariants}
          className={`relative overflow-hidden rounded-2xl p-4 md:p-6 shadow-lg border transition-all hover:shadow-xl hover:scale-[1.02] cursor-default backdrop-blur-sm ${
            darkMode
              ? 'bg-gray-800/80 border-gray-700'
              : `bg-gradient-to-br ${card.bgGradient} border-gray-100/50`
          }`}
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <span className={`text-xs md:text-sm font-semibold uppercase tracking-wider ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              {card.title}
            </span>
            <motion.div
              className={`p-2 md:p-3 rounded-2xl bg-gradient-to-br ${card.color} shadow-lg`}
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <card.icon className="w-4 h-4 md:w-5 md:h-5 text-white" />
            </motion.div>
          </div>

          <motion.p
            className={`text-xl md:text-3xl font-bold tracking-tight ${darkMode ? 'text-white' : card.textColor}`}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 + index * 0.1 }}
          >
            {card.amount}
          </motion.p>

          {/* Decorative elements */}
          <div className={`absolute -bottom-4 -right-4 w-16 md:w-24 h-16 md:h-24 rounded-full opacity-10 bg-gradient-to-br ${card.color}`} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SummaryCards;