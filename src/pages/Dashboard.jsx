import { motion, AnimatePresence } from 'framer-motion';
import SummaryCards from '../components/Dashboard/SummaryCards';
import BalanceTrendChart from '../components/Dashboard/BalanceTrendChart';
import SpendingBreakdown from '../components/Dashboard/SpendingBreakdown';
import RecentTransactions from '../components/Dashboard/RecentTransactions';
import BudgetProgress from '../components/Dashboard/BudgetProgress';
import TransactionList from '../components/Transactions/TransactionList';
import InsightsPanel from '../components/Insights/InsightsPanel';
import useStore from '../store/useStore';

const pageVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.3,
};

const Dashboard = ({ activeView }) => {
  const { darkMode } = useStore();

  const renderContent = () => {
    if (activeView === 'transactions') {
      return <TransactionList />;
    }

    if (activeView === 'insights') {
      return <InsightsPanel />;
    }

    return (
      <motion.div
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        transition={pageTransition}
      >
        <h2 className={`text-xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
          Dashboard Overview
        </h2>

        {/* Summary Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <SummaryCards />
        </motion.div>

        {/* Budget Progress - New! */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mb-6"
        >
          <BudgetProgress />
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <BalanceTrendChart />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <SpendingBreakdown />
          </motion.div>
        </div>

        {/* Recent Transactions - New! */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <RecentTransactions />
        </motion.div>
      </motion.div>
    );
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeView}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 10 }}
        transition={{ duration: 0.2 }}
      >
        {activeView === 'transactions' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <TransactionList />
          </motion.div>
        )}
        {activeView === 'insights' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <InsightsPanel />
          </motion.div>
        )}
        {activeView === 'dashboard' && renderContent()}
      </motion.div>
    </AnimatePresence>
  );
};

export default Dashboard;