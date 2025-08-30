import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext.jsx';
import { BalanceProvider } from './context/BalanceContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <BalanceProvider>
        <App />
        <Toaster />
      </BalanceProvider>
    </AuthProvider>
  </React.StrictMode>
);