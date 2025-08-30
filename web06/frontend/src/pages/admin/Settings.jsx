// src/pages/admin/Settings.jsx
import React from 'react';
import axios from '../../config/axios';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const Settings = () => {
  const { logout } = useAuth();  // Importe logout do contexto

  const handleCleanup = async () => {
    if (window.confirm('Tem certeza? Isso apagará todos os usuários, tokens e dados!')) {
      try {
        const response = await axios.post('/admin/cleanup');
        toast.success(response.data.message);
        logout();  // Remove 'token' (users)
        // Opcional: adminLogout();  // Se quiser deslogar admin também
        localStorage.clear();  // Limpa tudo (inclui adminToken, se quiser full reset)
        window.location.reload();
      } catch (error) {
        toast.error('Erro ao limpar dados: ' + (error.response?.data?.message || error.message));
      }
    }
};

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Configurações</h1>
      <button
        onClick={handleCleanup}
        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
      >
        Limpar dados
      </button>
      <p className="text-sm text-gray-500 mt-2">Aviso: Isso é temporário para testes. Apaga tudo!</p>
    </div>
  );
};

export default Settings;