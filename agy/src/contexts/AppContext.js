import React, { createContext, useContext, useState, useMemo } from 'react';
import { MOCK_TRANSACTIONS, MOCK_USER } from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(MOCK_USER);
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);

  const summary = useMemo(() => {
    const entradas = transactions
      .filter((t) => t.type === 'entrada')
      .reduce((sum, t) => sum + t.value, 0);
    const saidas = transactions
      .filter((t) => t.type === 'saida')
      .reduce((sum, t) => sum + t.value, 0);
    return { entradas, saidas, saldo: entradas - saidas };
  }, [transactions]);

  const login = (email, _password) => {
    setIsAuthenticated(true);
    setUser({ ...MOCK_USER, email });
  };

  const logout = () => setIsAuthenticated(false);

  const addTransaction = (transaction) => {
    const newTransaction = { ...transaction, id: Date.now().toString() };
    setTransactions((prev) => [newTransaction, ...prev]);
  };

  const updateTransaction = (id, updated) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        user,
        transactions,
        summary,
        login,
        logout,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
