// src/context/AppContext.js

import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  const addNotification = (n) =>
    setNotifications((prev) => [n, ...prev]);

  const clearNotifications = () => setNotifications([]);

  return (
    <AppContext.Provider
      value={{
        notifications,
        addNotification,
        clearNotifications,
        loading,
        setLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be inside AppProvider');
  return ctx;
}

export default AppContext;