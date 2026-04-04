import { motion } from 'framer-motion';
import { FileX, RefreshCw, Search, Wallet, TrendingUp, PieChart } from 'lucide-react';

const EmptyState = ({ type = 'general', onReset, searchTerm, darkMode }) => {
  const getContent = () => {
    switch (type) {
      case 'search':
        return {
          icon: Search,
          title: 'No results found',
          description: searchTerm
            ? `No transactions matching "${searchTerm}"`
            : 'Try adjusting your search or filters',
          gradient: 'from-yellow-400 to-orange-500',
        };
      case 'transactions':
        return {
          icon: Wallet,
          title: 'No transactions yet',
          description: 'Add your first transaction to get started tracking your finances',
          gradient: 'from-blue-400 to-purple-500',
        };
      default:
        return {
          icon: FileX,
          title: 'Nothing here',
          description: 'There\'s nothing to display',
          gradient: 'from-gray-400 to-gray-600',
        };
    }
  };

  const content = getContent();
  const Icon = content.icon;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 px-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Icon Container with Glow */}
      <motion.div
        className="relative"
        variants={itemVariants}
      >
        {/* Glow effect */}
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${content.gradient} opacity-30 blur-xl transform scale-150`} />

        <motion.div
          className={`relative w-24 h-24 rounded-2xl bg-gradient-to-br ${content.gradient} flex items-center justify-center mb-6 shadow-xl`}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            delay: 0.2,
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <motion.div
            animate={{
              y: [0, -3, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
              ease: 'easeInOut',
            }}
          >
            <Icon className="w-12 h-12 text-white" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Title */}
      <motion.h3
        className="text-2xl font-bold mb-2 bg-gradient-to-r from-gray-800 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent"
        variants={itemVariants}
      >
        {content.title}
      </motion.h3>

      {/* Description */}
      <motion.p
        className="text-gray-500 dark:text-gray-400 text-center max-w-sm mb-8"
        variants={itemVariants}
      >
        {content.description}
      </motion.p>

      {/* Action Button */}
      {onReset && (
        <motion.button
          onClick={onReset}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all ${
            darkMode
              ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30'
              : 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30 hover:shadow-xl'
          }`}
          variants={itemVariants}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.98 }}
        >
          <RefreshCw className="w-4 h-4" />
          Reset Filters
        </motion.button>
      )}

      {/* Decorative Dots */}
      {!onReset && (
        <motion.div
          className="flex items-center gap-2"
          variants={itemVariants}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-2 h-2 rounded-full bg-gradient-to-r ${content.gradient}`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                repeat: Infinity,
                duration: 1.5,
                delay: i * 0.2,
                ease: 'easeInOut',
              }}
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

export default EmptyState;