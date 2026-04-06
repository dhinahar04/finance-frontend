import React from 'react';
import { Lightbulb, TrendingUp, TrendingDown, Target, Info } from 'lucide-react';
import { useStore } from '../store/useStore';
import { subMonths, isSameMonth, parseISO } from 'date-fns';

const Insights = () => {
  const transactions = useStore((state) => state.transactions);

  // Highest spending category
  const expensesByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const highestCategory = Object.keys(expensesByCategory).reduce((a, b) =>
    expensesByCategory[a] > expensesByCategory[b] ? a : b, 'None'
  );

  // This month vs last month spending
  const now = new Date();
  const lastMonth = subMonths(now, 1);

  const thisMonthSpending = transactions
    .filter((t) => t.type === 'expense' && isSameMonth(parseISO(t.date), now))
    .reduce((sum, t) => sum + t.amount, 0);

  const lastMonthSpending = transactions
    .filter((t) => t.type === 'expense' && isSameMonth(parseISO(t.date), lastMonth))
    .reduce((sum, t) => sum + t.amount, 0);

  const diff = thisMonthSpending - lastMonthSpending;
  const percentChange = lastMonthSpending !== 0 ? (diff / lastMonthSpending) * 100 : 0;

  return (
    <div className="grid grid-cols-1 gap-12 mb-12 h-full">
      <div className="bg-gradient-to-br from-indigo-500 to-indigo-700 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-500/20 transition-all hover:scale-[1.02] flex flex-col justify-between min-h-[400px]">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md border border-white/30 transition-all group-hover:scale-110">
            <Lightbulb size={24} className="text-white" />
          </div>
          <h3 className="text-xl font-bold"> Smart Insights </h3>
        </div>
        <div className="space-y-6">
          <div className="bg-white/10 p-5 rounded-2xl border border-white/10 shadow-lg backdrop-blur-xl group hover:border-white/30 transition-all">
            <p className="text-sm font-medium text-white/70 flex items-center gap-2 mb-2 uppercase tracking-widest px-1">
              <Target size={14} className="text-indigo-200" /> Top Spending
            </p>
            <p className="text-2xl font-bold"> {highestCategory} </p>
            <p className="text-sm text-indigo-100 mt-2"> You spend more on {highestCategory} than any other category. Consider setting a budget here. </p>
          </div>
          <div className="p-1 flex items-center gap-3">
             <div className={`p-2 rounded-full ${diff <= 0 ? 'bg-green-400' : 'bg-orange-400'}`}>
                {diff <= 0 ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
             </div>
             <p className="text-sm font-medium">
               Your spending is <span className="font-bold underline underline-offset-4 decoration-2"> {Math.abs(percentChange).toFixed(1)}% {diff <= 0 ? 'lower' : 'higher'} </span> than last month.
             </p>
          </div>
        </div>
      </div>

      <div className="glass-card p-10 rounded-[2.5rem] flex flex-col gap-10 min-h-[300px]">
         <div className="flex items-center gap-3">
            <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-2xl border border-zinc-200 dark:border-zinc-700 transition-colors">
              <Info size={24} className="text-zinc-600 dark:text-zinc-400" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100"> Financial Tip </h3>
         </div>
         <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed font-medium italic pr-4">
           "The best way to save money is to stop trying to impress people who don't care about you. Focus on your long-term goals and automate your savings."
         </p>
         <div className="mt-auto flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl transition-colors">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest"> AI Recommendation </p>
         </div>
      </div>
    </div>
  );
};

export default Insights;
