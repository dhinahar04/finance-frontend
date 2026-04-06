import React from 'react';
import { LayoutDashboard, ReceiptText, ChartLine, User } from 'lucide-react';
import { useStore } from '../store/useStore';

const Sidebar = () => {
  const { currentView, setCurrentView, role } = useStore();

  const links = [
    { name: 'Dashboard', icon: <LayoutDashboard size={18} />, id: 'dashboard' },
    { name: 'Transactions', icon: <ReceiptText size={18} />, id: 'transactions' },
    { name: 'Insights', icon: <ChartLine size={18} />, id: 'insights' },
  ];

  return (
    <aside className="fixed left-8 top-1/2 -translate-y-1/2 h-[70vh] w-20 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-3xl border border-white/20 dark:border-zinc-800/40 rounded-full hidden lg:flex flex-col items-center justify-between p-4 py-10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.1)] transition-all z-[100] group hover:w-64">
      <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform shadow-lg shadow-indigo-600/30"> F </div>
      <nav className="flex flex-col gap-6">
        {links.map((link) => {
          const isActive = currentView === link.id;
          return (
            <button
              key={link.id}
              onClick={() => setCurrentView(link.id)}
              className={`flex items-center gap-4 px-3 py-3 rounded-full transition-all group/btn ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30'
                  : 'text-zinc-500 hover:bg-white/50 dark:hover:bg-zinc-800/50'
              }`}
            >
              <div className="min-w-[24px] flex justify-center"> {link.icon} </div>
              <span className={`font-semibold text-sm transition-all duration-300 opacity-0 invisible group-hover:opacity-100 group-hover:visible absolute left-16 group-hover:static`}> {link.name} </span>
            </button>
          );
        })}
      </nav>
      <div className="p-1 bg-white/50 dark:bg-zinc-800/50 rounded-full flex items-center justify-center group-hover:px-4 group-hover:py-2 transition-all">
         <User size={18} className="text-indigo-600 group-hover:mr-2" />
         <span className="hidden group-hover:inline text-[10px] uppercase font-bold text-zinc-500"> {role} </span>
      </div>
    </aside>
  );
};

export default Sidebar;
