import React, { createContext, useContext, useMemo, useState } from 'react';
import { MOCK_TRANSACTIONS } from '../data/mockTransactions';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

  const login = (email) => setUser({ name: email.split('@')[0], email });
  const logout = () => setUser(null);

  const addTransaction = (data) =>
    setTransactions((prev) => [{ ...data, id: String(Date.now()) }, ...prev]);

  const updateTransaction = (id, data) =>
    setTransactions((prev) => prev.map((t) => (t.id === id ? { ...t, ...data } : t)));

  const deleteTransaction = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  const totals = useMemo(() => {
    const income = transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expense = transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const sorted = useMemo(
    () => [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)),
    [transactions]
  );

  return (
    <AppContext.Provider
      value={{ user, login, logout, transactions: sorted, totals, addTransaction, updateTransaction, deleteTransaction }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
