export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: string;
  date: string;
  source: string;
}

export interface FixedExpense {
  id: string;
  title: string;
  amount: number;
  category: string;
  dueDate: string; 
}

export interface FinanceContextType {
  transactions: Transaction[];
  fixedExpenses: FixedExpense[];
  addTransaction: (t: Omit<Transaction, 'id'>) => void;
  addFixedExpense: (e: Omit<FixedExpense, 'id'>) => void;
  metrics: {
    balance: number;
    totalIncome: number;
    totalExpenses: number;
    totalFixedExpenses: number;
  };
}
