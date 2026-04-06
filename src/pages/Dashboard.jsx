import React from 'react';
import SummaryCards from '../components/SummaryCards';
import Charts from '../components/Charts';
import TransactionsTable from '../components/TransactionsTable';
import AddTransactionForm from '../components/AddTransactionForm';
import Insights from '../components/Insights';

const Dashboard = () => {
  return (
    <div className="max-w-[1700px] mx-auto p-8 lg:p-16 lg:pt-8 space-y-16 animate-in fade-in duration-1000">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/10 dark:border-zinc-800/50">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-500/10 text-indigo-500 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-500/20 shadow-sm shadow-indigo-500/10">
             <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
             Live Wealth Tracking
          </div>
          <h2 className="text-6xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter leading-none"> Your Wealth </h2>
          <p className="text-zinc-400 dark:text-zinc-500 font-medium tracking-tight text-xl max-w-lg"> Real-time tracking of your financial freedom journey. </p>
        </div>
        <AddTransactionForm />
      </header>

      <SummaryCards />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
        <div className="xl:col-span-2 space-y-12">
          <Charts />
        </div>
        <div className="xl:col-span-1">
          <Insights />
        </div>
      </div>

      <div className="glass-card rounded-[3rem] overflow-hidden shadow-2xl">
         <TransactionsTable />
      </div>
    </div>
  );
};

export default Dashboard;
