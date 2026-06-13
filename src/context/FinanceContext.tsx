"use client";

import React, { createContext, useContext, useState, useMemo } from 'react';
import { Transaction, FixedExpense, FinanceContextType } from '@/types/finance';

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: React.ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([
    // Mock initial data
    { id: '1', title: 'Salary', amount: 5200, type: 'income', category: 'Salary', date: new Date().toISOString(), source: 'Bank' },
    { id: '2', title: 'Groceries', amount: 787, type: 'expense', category: 'Food', date: new Date().toISOString(), source: 'Credit Card' },
    { id: '3', title: 'Uber', amount: 472, type: 'expense', category: 'Transport', date: new Date().toISOString(), source: 'Credit Card' },
    { id: '4', title: 'Movie Tickets', amount: 315, type: 'expense', category: 'Leisure', date: new Date().toISOString(), source: 'Debit Card' },
    { id: '5', title: 'Gym', amount: 315, type: 'expense', category: 'Others', date: new Date().toISOString(), source: 'Credit Card' },
    { id: '6', title: 'Rent', amount: 1260, type: 'expense', category: 'Housing', date: new Date().toISOString(), source: 'Bank Transfer' },
  ]);

  const [fixedExpenses, setFixedExpenses] = useState<FixedExpense[]>([
    { id: '1', title: 'Rent', amount: 1200, category: 'Housing', dueDate: '3' },
    { id: '2', title: 'Netflix', amount: 15.99, category: 'Leisure', dueDate: '1' },
    { id: '3', title: 'Electricity', amount: 85, category: 'Housing', dueDate: '10' },
  ]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    setTransactions(prev => [...prev, { ...t, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const addFixedExpense = (e: Omit<FixedExpense, 'id'>) => {
    setFixedExpenses(prev => [...prev, { ...e, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const metrics = useMemo(() => {
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const totalFixedExpenses = fixedExpenses.reduce((acc, e) => acc + e.amount, 0);
    const balance = totalIncome - totalExpenses;

    return { balance, totalIncome, totalExpenses, totalFixedExpenses };
  }, [transactions, fixedExpenses]);

  return (
    <FinanceContext.Provider value={{ transactions, fixedExpenses, addTransaction, addFixedExpense, metrics }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
}
