import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Eye, Sun, Moon, Menu, ChevronDown } from 'lucide-react';
import useStore from '../../store/useStore';

const Header = ({ onMenuClick }) => {
  const { role, setRole, darkMode, toggleDarkMode } = useStore();
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  return (
    <header className={`border-b px-3 md:px-6 py-2 md:py-4 flex items-center justify-between ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
    }`}>
      {/* Mobile: Menu Button + Title */}
      <div className="flex items-center gap-2 md:gap-3">
        <button
          onClick={onMenuClick}
          className={`md:hidden p-2 rounded-lg ${darkMode ? 'hover:bg-gray-700 text-white' : 'hover:bg-gray-100 text-gray-800'}`}
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <motion.div
            className="w-7 h-7 md:w-8 md:h-8 bg-gradient-to-br from-blue-500 via-green-500 to-emerald-500 rounded-lg"
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          />
          <motion.h1
            className={`text-base md:text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="hidden sm:inline">Finance Dashboard</span>
            <span className="sm:hidden">Dashboard</span>
          </motion.h1>
        </div>
      </div>

      {/* Controls - Fully Responsive */}
      <div className="flex items-center gap-1 md:gap-3">
        {/* Dark Mode Toggle - Icon Only */}
        <motion.button
          onClick={toggleDarkMode}
          className={`p-2 rounded-lg ${darkMode ? 'bg-yellow-500 hover:bg-yellow-400' : 'bg-gray-700 hover:bg-gray-600'}`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <motion.div
            animate={{ rotate: darkMode ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {darkMode ? <Sun className="w-4 h-4 text-gray-900" /> : <Moon className="w-4 h-4 text-white" />}
          </motion.div>
        </motion.button>

        {/* Role Selector - Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
            className={`flex items-center gap-1 px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm font-medium border transition-colors ${
              darkMode
                ? 'bg-gray-700 border-gray-600 text-white hover:bg-gray-600'
                : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'
            }`}
          >
            <User className="w-3 h-3 md:w-4 md:h-4" />
            <span className="hidden xs:inline">{role === 'admin' ? 'Admin' : 'Viewer'}</span>
            <ChevronDown className={`w-3 h-3 transition-transform ${isRoleDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {/* Dropdown Menu */}
          {isRoleDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setIsRoleDropdownOpen(false)}
              />
              <motion.div
                className={`absolute right-0 mt-1 w-32 md:w-36 rounded-lg shadow-lg border z-20 overflow-hidden ${
                  darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'
                }`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <button
                  onClick={() => { setRole('viewer'); setIsRoleDropdownOpen(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                    role === 'viewer'
                      ? 'bg-blue-500 text-white'
                      : darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Eye className="w-4 h-4" />
                  Viewer
                </button>
                <button
                  onClick={() => { setRole('admin'); setIsRoleDropdownOpen(false); }}
                  className={`w-full flex items-center gap-2 px-3 py-2 text-sm transition-colors ${
                    role === 'admin'
                      ? 'bg-blue-500 text-white'
                      : darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <User className="w-4 h-4" />
                  Admin
                </button>
              </motion.div>
            </>
          )}
        </div>

        {/* Read-only Badge - Only on viewer mode */}
        {role === 'viewer' && (
          <motion.div
            className="hidden xs:flex items-center gap-1 px-2 py-1 bg-yellow-50 text-yellow-700 text-xs font-medium rounded-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Eye className="w-3 h-3" />
            <span>Read-only</span>
          </motion.div>
        )}
      </div>
    </header>
  );
};

export default Header;