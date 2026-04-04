import { useState, Suspense, lazy } from 'react';
import { Toaster, toast } from 'sonner';
import { motion } from 'framer-motion';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard';
import ErrorBoundary from './components/common/ErrorBoundary';
import QuickAddButton from './components/Layout/QuickAddButton';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  return (
    <ErrorBoundary>
      <Layout activeView={activeView} setActiveView={setActiveView}>
        <Dashboard activeView={activeView} />
      </Layout>
      <QuickAddButton />
      <Toaster
        position="top-right"
        expand={false}
        richColors
        toastOptions={{
          style: {
            background: '#1f2937',
            color: '#fff',
            borderRadius: '8px',
          },
        }}
      />
    </ErrorBoundary>
  );
}

export default App;