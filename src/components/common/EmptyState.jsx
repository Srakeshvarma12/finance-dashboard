import { motion } from 'framer-motion';
import { FileX, RefreshCw, Search } from 'lucide-react';

interface EmptyStateProps {
  type?: 'transactions' | 'search' | 'general';
  onReset?: () => void;
  searchTerm?: string;
}

const EmptyState = ({ type = 'general', onReset, searchTerm }: EmptyStateProps) => {
  const getContent = () => {
    switch (type) {
      case 'search':
        return {
          icon: Search,
          title: 'No results found',
          description: searchTerm
            ? `No transactions matching "${searchTerm}"`
            : 'Try adjusting your search or filters',
        };
      case 'transactions':
        return {
          icon: FileX,
          title: 'No transactions yet',
          description: 'Add your first transaction to get started',
        };
      default:
        return {
          icon: FileX,
          title: 'Nothing here',
          description: 'There\'s nothing to display',
        };
    }
  };

  const content = getContent();
  const Icon = content.icon;

  return (
    <motion.div
      className="flex flex-col items-center justify-center py-16 px-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <motion.div
        className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center mb-6"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
      >
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <Icon className="w-10 h-10 text-gray-400" />
        </motion.div>
      </motion.div>

      <motion.h3
        className="text-xl font-semibold text-gray-800 dark:text-white mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {content.title}
      </motion.h3>

      <motion.p
        className="text-gray-500 dark:text-gray-400 text-center max-w-sm mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {content.description}
      </motion.p>

      {onReset && (
        <motion.button
          onClick={onReset}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <RefreshCw className="w-4 h-4" />
          Reset Filters
        </motion.button>
      )}
    </motion.div>
  );
};

export default EmptyState;