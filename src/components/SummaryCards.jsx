import React from 'react';
import { Wallet, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { useStore } from '../store/useStore';

const SummaryCards = () => {
  const transactions = useStore((state) => state.transactions);

  const totalIncome = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  const cards = [
    {
      title: 'Current Balance',
      value: `$${balance.toLocaleString()}`,
      icon: <Wallet size={20} />,
      accent: 'linear-gradient(135deg, #7c3aed 0%, #c026d3 100%)',
    },
    {
      title: 'Total Inflow',
      value: `$${totalIncome.toLocaleString()}`,
      icon: <TrendingUp size={20} />,
      accent: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    },
    {
      title: 'Total Outflow',
      value: `$${totalExpenses.toLocaleString()}`,
      icon: <TrendingDown size={20} />,
      accent: 'linear-gradient(135deg, #f43f5e 0%, #fb923c 100%)',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {cards.map((card, index) => (
        <div
          key={index}
          className="group glass-card p-8 rounded-[2rem] relative overflow-hidden transition-all hover:scale-[1.02] hover:shadow-indigo-500/10 active:scale-95"
        >
          <div
            className="absolute top-0 right-0 w-32 h-32 opacity-10 transition-transform group-hover:scale-125 group-hover:rotate-12"
            style={{ backgroundImage: card.accent, maskImage: 'radial-gradient(circle, black, transparent 70%)' }}
          />
          <div className="flex items-center justify-between mb-6">
            <div className="p-4 rounded-2xl bg-white/50 dark:bg-black/20 text-zinc-900 dark:text-zinc-100 shadow-inner">
               {card.icon}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest px-1"> {card.title} </p>
            <div className="flex items-baseline gap-2 mt-2">
               <h4 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-100 mono-stat leading-none"> {card.value} </h4>
               <ArrowUpRight size={14} className="text-zinc-400" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
