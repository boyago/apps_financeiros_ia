import { PropsWithChildren, createContext, useContext, useMemo, useState } from 'react';
import { mockTransactions } from '../data/mockTransactions';
import { Transaction, TransactionDraft } from '../types/finance';

type FinanceContextValue = {
  transactions: Transaction[];
  balance: number;
  totalIncome: number;
  totalExpense: number;
  addTransaction: (draft: TransactionDraft) => void;
  updateTransaction: (id: string, draft: TransactionDraft) => void;
  deleteTransaction: (id: string) => void;
  getTransaction: (id: string) => Transaction | undefined;
};

const FinanceContext = createContext<FinanceContextValue | null>(null);

export function FinanceProvider({ children }: PropsWithChildren) {
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);

  const sortedTransactions = useMemo(
    () => [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
    [transactions],
  );

  const totals = useMemo(
    () =>
      transactions.reduce(
        (result, transaction) => {
          if (transaction.type === 'income') result.totalIncome += transaction.amount;
          else result.totalExpense += transaction.amount;
          return result;
        },
        { totalIncome: 0, totalExpense: 0 },
      ),
    [transactions],
  );

  const value = useMemo<FinanceContextValue>(
    () => ({
      transactions: sortedTransactions,
      totalIncome: totals.totalIncome,
      totalExpense: totals.totalExpense,
      balance: totals.totalIncome - totals.totalExpense,
      addTransaction: (draft) => {
        setTransactions((current) => [
          { ...draft, id: `${Date.now()}-${Math.random().toString(16).slice(2)}` },
          ...current,
        ]);
      },
      updateTransaction: (id, draft) => {
        setTransactions((current) =>
          current.map((transaction) =>
            transaction.id === id ? { ...draft, id } : transaction,
          ),
        );
      },
      deleteTransaction: (id) => {
        setTransactions((current) => current.filter((transaction) => transaction.id !== id));
      },
      getTransaction: (id) => transactions.find((transaction) => transaction.id === id),
    }),
    [sortedTransactions, totals, transactions],
  );

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance deve ser usado dentro de FinanceProvider');
  return context;
}
