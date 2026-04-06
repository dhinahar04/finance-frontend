import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockTransactions } from '../data/mockTransactions';

export const useStore = create(
  persist(
    (set) => ({
      transactions: mockTransactions,
      role: 'viewer',
      currentView: 'dashboard',
      setTransactions: (transactions) => set({ transactions }),
      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [transaction, ...state.transactions],
        })),
      setRole: (role) => set({ role }),
      setCurrentView: (view) => set({ currentView: view }),
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
