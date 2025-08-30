// src/components/Modal.jsx
import { useState, useContext, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AuthContext } from '../context/AuthContext.jsx';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import toast from 'react-hot-toast';

const Modal = () => {
  const { isModalOpen, closeModal, login, register } = useContext(AuthContext);
  const [tab, setTab] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (tab === 'login') {
      setEmail('');
      setPhone('');
      setConfirmPassword('');
    } else {
      setUsername('');
    }
  }, [tab]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (tab === 'register' && password !== confirmPassword) {
      toast.error('Senhas não coincidem');
      return;
    }
    try {
      if (tab === 'login') {
        await login({ username, password });
      } else {
        await register({ username, email, password, phone });
      }
      closeModal();
    } catch (err) {
      toast.error(err.message || 'Erro ao processar');
    }
  };

  if (!isModalOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50"
      onClick={closeModal}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-gray-900 p-6 rounded-xl relative w-[320px] text-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute top-2 right-2 text-white text-xl hover:text-gray-300 bg-gray-800 rounded-full w-8 h-8 flex items-center justify-center shadow-sm"
        >
          ×
        </button>
        <div className="flex justify-between mb-6 border-b border-gray-700">
          <button
            onClick={() => setTab('login')}
            className={`pb-2 px-4 rounded-md ${tab === 'login' ? 'border-b-2 border-red-500 font-semibold bg-gray-800 shadow-sm' : ''}`}
          >
            Conecte-se
          </button>
          <button
            onClick={() => setTab('register')}
            className={`pb-2 px-4 rounded-md ${tab === 'register' ? 'border-b-2 border-red-500 font-semibold bg-gray-800 shadow-sm' : ''}`}
          >
            Inscrever-se
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <motion.div
            key={tab}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {tab === 'login' ? (
              <>
                <div className="mb-4">
                  <label className="block text-sm mb-1">Digite seu e-mail</label>
                  <input
                    type="text"
                    placeholder="Digite seu e-mail"
                    value={username} // Usando username como e-mail para login
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
                <div className="mb-4 relative">
                  <label className="block text-sm mb-1">Coloque sua senha</label>
                  <input
                    type="password"
                    placeholder="Coloque sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                  <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400">🔒</span>
                </div>
                <a href="#" className="text-blue-400 text-sm mb-4 block hover:underline">
                  Esqueceu sua senha?
                </a>
                <p className="text-xs text-gray-400 mb-4">
                  Ao acessar você confirma que tem pelo menos 18 anos e concorda com os Termos de serviço
                </p>
              </>
            ) : (
              <>
                <div className="mb-4">
                  <label className="block text-sm mb-1">Username</label>
                  <input
                    type="text"
                    placeholder="Digite seu username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm mb-1">E-mail (Opcional)</label>
                  <input
                    type="email"
                    placeholder="Digite seu e-mail"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>
                <div className="mb-4 relative">
                  <label className="block text-sm mb-1">Coloque sua senha</label>
                  <input
                    type="password"
                    placeholder="Coloque sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                  <span className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400">🔒</span>
                </div>
                <div className="mb-4">
                  <label className="block text-sm mb-1">Confirmar senha</label>
                  <input
                    type="password"
                    placeholder="Confirmar senha"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    required
                  />
                </div>
                <div className="mb-4">
                  <label className="block text-sm mb-1">Número de Telefone</label>
                  <PhoneInput
                    placeholder="Digite seu número"
                    value={phone}
                    onChange={setPhone}
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500"
                    international
                    defaultCountry="BR"
                    required
                  />
                </div>
              </>
            )}
            <button
              type="submit"
              className="w-full bg-red-600 text-white p-2 rounded-xl shadow-xl hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              {tab === 'login' ? 'Conecte-se' : 'Inscrever-se'}
            </button>
          </motion.div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Modal;