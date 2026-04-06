import React, { useEffect, useState } from 'react';
import { Sun, Moon, ChevronDown, Bell } from 'lucide-react';
import { useStore } from '../store/useStore';

const Navbar = () => {
  const { role, setRole } = useStore();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('theme') === 'dark'
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  return (
    <nav className="h-24 bg-white/10 dark:bg-black/10 backdrop-blur-3xl border-b border-white/10 dark:border-zinc-800/50 sticky top-0 z-[60] px-4 lg:px-32 xl:px-48 flex items-center justify-between transition-all duration-500">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/30">
           <Bell size={20} />
        </div>
        <h1 className="text-xl font-black text-zinc-900 dark:text-zinc-100 tracking-tighter"> FINANCEDB </h1>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-3 rounded-2xl bg-white/50 dark:bg-zinc-900/50 hover:bg-white dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-white/20 dark:border-zinc-800/50 transition-all shadow-sm active:scale-95"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="relative group">
          <button className="flex items-center gap-3 px-6 py-3 bg-white/50 dark:bg-zinc-900/50 rounded-2xl hover:bg-white dark:hover:bg-zinc-800 transition-all text-zinc-900 dark:text-zinc-100 border border-white/20 dark:border-zinc-800/50 shadow-sm">
            <span className="text-xs font-black uppercase tracking-widest text-zinc-500"> {role} </span>
            <ChevronDown size={14} className="text-zinc-400 group-hover:rotate-180 transition-transform" />
          </button>
          <div className="absolute right-0 top-full mt-3 w-44 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-2xl rounded-2xl border border-white/20 dark:border-zinc-800 shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all py-2 z-50">
            <button
              onClick={() => setRole('viewer')}
              className={`w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-colors ${role === 'viewer' ? 'text-indigo-600' : 'text-zinc-600 dark:text-zinc-400'}`}
            >
              Viewer
            </button>
            <button
              onClick={() => setRole('admin')}
              className={`w-full text-left px-5 py-3 text-xs font-bold uppercase tracking-widest hover:bg-indigo-600 hover:text-white transition-colors ${role === 'admin' ? 'text-indigo-600' : 'text-zinc-600 dark:text-zinc-400'}`}
            >
              Admin
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
