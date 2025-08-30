import { createContext, useState, useEffect, useContext } from 'react';
import api from '../config/axios.js';
import toast from 'react-hot-toast';

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState(null); // Novo: Armazena user data

  useEffect(() => {
    const validateTokens = async () => {
      const token = localStorage.getItem('token');
      const adminToken = localStorage.getItem('adminToken');

      if (token) {
        try {
          const res = await api.get('/api/auth/me');
          setUser(res.data); // Armazena user
          setIsAuthenticated(true);
        } catch (err) {
          toast.error('Sessão de usuário inválida. Fazendo logout...');
          logout();
        }
      }

      if (adminToken) {
        try {
          await api.get('/api/admin/stats');
          setIsAdmin(true);
        } catch (err) {
          toast.error('Sessão de admin inválida. Fazendo logout...');
          adminLogout();
        }
      }

      const isAdminRoute = window.location.pathname.startsWith('/admin');
      if (!token && !isAdminRoute) {
        const timer = setTimeout(() => setIsModalOpen(true), 1500);
        return () => clearTimeout(timer);
      }
    };

    validateTokens();

    // Check periódico para logout após cleanup (cada 30s)
    const interval = setInterval(validateTokens, 30000);
    return () => clearInterval(interval);
  }, []);

  const login = async (data) => {
    try {
      const res = await api.post('/api/auth/login', data);
      localStorage.setItem('token', res.data.token);
      const meRes = await api.get('/api/auth/me');
      setUser(meRes.data);
      setIsAuthenticated(true);
      toast.success('Login sucesso!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao fazer login');
      throw new Error(err.response?.data?.error);
    }
  };

  const register = async (data) => {
    try {
      const res = await api.post('/api/auth/register', data);
      localStorage.setItem('token', res.data.token);
      const meRes = await api.get('/api/auth/me');
      setUser(meRes.data);
      setIsAuthenticated(true);
      toast.success('Registro sucesso!');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Erro ao registrar');
      throw new Error(err.response?.data?.error);
    }
  };

  const adminLogin = async (credentials) => {
    try {
      const res = await api.post('/api/admin/login', credentials); // Corrigido path para /api/admin/login
      localStorage.setItem('adminToken', res.data.token);
      setIsAdmin(true);
      toast.success('Login admin sucesso!');
    } catch (err) {
      toast.error('Login admin falhou: ' + (err.response?.data?.message || 'Credenciais inválidas'));
      throw new Error('Login admin falhou');
    }
  };

  const adminLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdmin(false);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setIsAuthenticated(false);
    setUser(null); // Limpa user
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <AuthContext.Provider value={{ isAuthenticated, isModalOpen, openModal, closeModal, login, register, isAdmin, adminLogin, adminLogout, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};