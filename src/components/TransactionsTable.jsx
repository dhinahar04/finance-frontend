import React, { useState } from 'react';
import { Search, ChevronUp, ChevronDown, Filter } from 'lucide-react';
import { useStore } from '../store/useStore';

const TransactionsTable = () => {
  const transactions = useStore((state) => state.transactions);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const filtered = transactions
    .filter((t) => t.category.toLowerCase().includes(search.toLowerCase()))
    .filter((t) => (filterType === 'all' ? true : t.type === filterType))
    .sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

  const handleSort = (key) => {
    let direction = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm transition-colors">
      <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row gap-4 items-center justify-between">
        <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100"> Transactions </h3>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
            <input
              type="text"
              placeholder="Search category..."
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all text-zinc-900 dark:text-zinc-100"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="px-4 py-2.5 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-sm border-none focus:ring-2 focus:ring-blue-500 transition-all text-zinc-900 dark:text-zinc-100"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
          >
            <option value="all"> All Types </option>
            <option value="income"> Income </option>
            <option value="expense"> Expense </option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 dark:text-zinc-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold cursor-pointer group" onClick={() => handleSort('date')}>
                <div className="flex items-center gap-2"> Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)} </div>
              </th>
              <th className="px-6 py-4 font-semibold cursor-pointer group" onClick={() => handleSort('category')}>
                <div className="flex items-center gap-2"> Category {sortConfig.key === 'category' && (sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)} </div>
              </th>
              <th className="px-6 py-4 font-semibold cursor-pointer group text-right" onClick={() => handleSort('amount')}>
                <div className="flex items-center gap-2 justify-end"> Amount {sortConfig.key === 'amount' && (sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />)} </div>
              </th>
              <th className="px-6 py-4 font-semibold text-right"> Type </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {filtered.length > 0 ? (
              filtered.map((t) => (
                <tr key={t.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-colors">
                  <td className="px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400"> {t.date} </td>
                  <td className="px-6 py-4 text-sm font-medium text-zinc-900 dark:text-zinc-100"> {t.category} </td>
                  <td className="px-6 py-4 text-sm font-bold text-right text-zinc-900 dark:text-zinc-100"> ${t.amount.toLocaleString()} </td>
                  <td className="px-6 py-4 text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${t.type === 'income' ? 'bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400'}`}
                    >
                      {t.type}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="px-6 py-12 text-center text-zinc-500 font-medium italic"> No transactions found matching your criteria. </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionsTable;
