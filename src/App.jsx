import React from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import TransactionsTable from './components/TransactionsTable';
import Insights from './components/Insights';
import { useStore } from './store/useStore';

function App() {
  const { currentView } = useStore();

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return (
          <div className="max-w-[1700px] mx-auto p-12 space-y-12 animate-in slide-in-from-bottom duration-700">
            <h2 className="text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-none mb-12 border-b border-white/10 pb-12"> All Transactions </h2>
            <div className="glass-card rounded-[2.5rem] overflow-hidden">
               <TransactionsTable />
            </div>
          </div>
        );
      case 'insights':
        return (
          <div className="max-w-[1700px] mx-auto p-12 space-y-12 animate-in slide-in-from-bottom duration-700">
             <h2 className="text-5xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-none mb-12 border-b border-white/10 pb-12"> Wealth Insights </h2>
             <Insights />
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen transition-colors font-sans selection:bg-indigo-600 selection:text-white">
      <Sidebar />
      <div className="min-h-screen flex flex-col relative transition-all duration-500">
        <Navbar />
        <main className="flex-1 w-full flex justify-center px-4 lg:px-32 xl:px-48">
          <div className="w-full">
            {renderContent()}
          </div>
        </main>
        <footer className="p-12 text-center text-xs font-black uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-600">
          FinanceDB &copy; 2024 / Deepmind Advanced Agentic Coding
        </footer>
      </div>
    </div>
  );
}

export default App;
