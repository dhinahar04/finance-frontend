import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useStore } from '../store/useStore';

const COLORS = ['#3b82f6', '#ef4444', '#f97316', '#8b5cf6'];

const Charts = () => {
  const transactions = useStore((state) => state.transactions);

  // Line Chart Data: Balance over time
  const sortedTransactions = [...transactions]
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  let currentBalance = 0;
  const lineData = sortedTransactions.map((t) => {
    if (t.type === 'income') currentBalance += t.amount;
    else currentBalance -= t.amount;
    return { date: t.date, balance: currentBalance };
  });

  // Pie Chart Data: Expenses by category
  const expensesByCategory = transactions
    .filter((t) => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const pieData = Object.keys(expensesByCategory).map((key) => ({
    name: key,
    value: expensesByCategory[key],
  }));

  return (
    <div className="grid grid-cols-1 gap-12 mb-12">
      <div className="glass-card p-10 rounded-[2.5rem] transition-all duration-500">
        <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mb-8 flex items-center gap-3 tracking-tighter">
          Balance History
          <span className="text-[10px] font-black text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full uppercase tracking-widest border border-zinc-200 dark:border-zinc-700"> Overall </span>
        </h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" vertical={false} />
              <XAxis dataKey="date" hide />
              <YAxis stroke="#a1a1aa" fontSize={12} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181b',
                  borderColor: '#27272a',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
              <Line
                type="monotone"
                dataKey="balance"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-card p-10 rounded-[2.5rem] transition-all duration-500">
        <h3 className="text-xl font-black text-zinc-900 dark:text-zinc-100 mb-8 flex items-center gap-3 tracking-tighter">
          Expense Breakdown
          <span className="text-xs font-normal text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full"> By Category </span>
        </h3>
        <div className="h-[300px] w-full flex items-center justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#18181b',
                  borderColor: '#27272a',
                  borderRadius: '12px',
                  color: '#fff',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-col gap-3 mr-4">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center gap-3">
                <div
                  className="w-3 h-3 rounded-full shadow-sm"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                />
                <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400"> {entry.name} </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Charts;
