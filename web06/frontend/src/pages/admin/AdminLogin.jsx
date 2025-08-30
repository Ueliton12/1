import { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const AdminLogin = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { adminLogin } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await adminLogin({ username, password });
      navigate('/admin-panel/dashboard');
      await adminLogin({ username, password });
      localStorage.removeItem('token');  // Limpa token de user se existir
      navigate('/admin-panel/dashboard');
    } catch (err) {
      toast.error('Credenciais inválidas');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white">
      <div className="bg-gray-800 p-8 rounded-xl shadow-xl w-96">
        <img src="/logo.png.jpg" alt="Banner" className="mb-6 mx-auto w-48" /> {/* Banner */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1">Login</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full p-2 bg-gray-700 rounded" required />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Senha</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-2 bg-gray-700 rounded" required />
          </div>
          <button type="submit" className="w-full bg-red-600 p-2 rounded">Entrar</button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;