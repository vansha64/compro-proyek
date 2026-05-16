import React, { createContext, useContext, useState, useCallback } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((message, type = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeNotification(id);
    }, 5000);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ addNotification }}>
      {children}
      {/* Toast Container */}
      <div className="fixed bottom-6 right-6 z-[100] space-y-4 w-full max-w-sm">
        {notifications.map((n) => (
          <div 
            key={n.id} 
            className={`flex items-center justify-between p-4 rounded-2xl shadow-premium border animate-slide-up bg-white ${
              n.type === 'success' ? 'border-green-100' : 
              n.type === 'error' ? 'border-red-100' : 'border-slate-100'
            }`}
          >
            <div className="flex items-center space-x-3">
              {n.type === 'success' && <CheckCircle className="text-green-500" size={20} />}
              {n.type === 'error' && <AlertCircle className="text-red-500" size={20} />}
              {n.type === 'info' && <Info className="text-accent" size={20} />}
              <span className="text-sm font-medium text-slate-700">{n.message}</span>
            </div>
            <button onClick={() => removeNotification(n.id)} className="text-slate-400 hover:text-slate-600">
              <X size={18} />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
