import { useState, useEffect } from 'react';
import axios from '../../config/axios';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get('/admin/stats', {
          headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')}` }
        });
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Console - Estatísticas</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-gray-600 to-gray-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Usuários</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalUsers || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-gray-600 to-gray-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Novos Usuários Hoje</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.newUsersToday || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Gestores</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalManagers || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Moderadores</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalModerators || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Depósitos</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalDeposits || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Depósitos Hoje</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalDepositsToday || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-red-600 to-red-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Saques</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalWithdrawals || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-red-600 to-red-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Saques Hoje</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalWithdrawalsToday || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Total de Lucro</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalProfit || 0}</p>
        </div>
        <div className="bg-gradient-to-br from-green-600 to-green-700 p-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-200">
          <h3 className="text-lg font-semibold text-white">Lucro Hoje</h3>
          <p className="text-4xl font-bold text-white mt-2">{stats.totalProfitToday || 0}</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;