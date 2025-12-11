import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Reports from './pages/Reports';
import Categories from './pages/Categories';
import Settings from './pages/Settings';
import AddExpenseModal from './components/AddExpenseModal';
import { Transaction } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', merchant: 'Apple Store', description: 'iPhone 15 Case', category: 'Shopping', amount: 49.00, date: 'Oct 24, 2023', type: 'expense' },
    { id: '2', merchant: 'Upwork Freelance', description: 'Design Project', category: 'Income', amount: 850.00, date: 'Oct 23, 2023', type: 'income' },
    { id: '3', merchant: 'Starbucks', description: 'Coffee & Snacks', category: 'Food & Dining', amount: 12.50, date: 'Oct 22, 2023', type: 'expense' },
    { id: '4', merchant: 'Netflix', description: 'Monthly Subscription', category: 'Entertainment', amount: 15.99, date: 'Oct 21, 2023', type: 'expense' },
  ]);

  const handleAddTransaction = (newTx: Transaction) => {
    setTransactions(prev => [newTx, ...prev]);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard transactions={transactions} onOpenAddModal={() => setIsModalOpen(true)} />;
      case 'reports':
        return <Reports />;
      case 'categories':
        return <Categories />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard transactions={transactions} onOpenAddModal={() => setIsModalOpen(true)} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <main className="flex-1 overflow-hidden relative flex flex-col">
        {renderPage()}
      </main>
      <AddExpenseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAddTransaction={handleAddTransaction}
      />
    </div>
  );
};

export default App;
