// src/components/NavbarTop.jsx
import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext.jsx';
import { BalanceContext } from '../context/BalanceContext.jsx';
import Modal from './Modal.jsx';
import WalletModal from './WalletModal.jsx';
import BalanceModal from './BalanceModal.jsx';
import ProfileDropdown from './ProfileDropdown.jsx';
import ProfileModal from './ProfileModal.jsx';
import Chat from './Chat.jsx'; // Já incluso
import { FaWallet, FaUser, FaBell, FaCommentDots } from 'react-icons/fa';
import toast from 'react-hot-toast';

const NavbarTop = () => {
  const { isAuthenticated, openModal } = useContext(AuthContext);
  const { balance } = useContext(BalanceContext);
  const [isWalletOpen, setIsWalletOpen] = useState(false);
  const [isBalanceOpen, setIsBalanceOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false); // Estado para o modal de chat

  const handleMouseEnter = () => {
    setIsBalanceOpen(true);
  };

  const handleMouseLeave = () => {
    setIsBalanceOpen(false);
  };

  const openWallet = () => {
    if (!isAuthenticated) {
      toast.error('Faça login para acessar a Carteira');
      openModal();
      return;
    }
    setIsWalletOpen(true);
  };

  const handleProfileEnter = () => {
    setIsProfileDropdownOpen(true);
  };

  const handleProfileLeave = () => {
    setTimeout(() => setIsProfileDropdownOpen(false), 1500); // Animação recolhimento 1.5s
  };

  const openProfileModal = () => {
    setIsProfileDropdownOpen(false);
    setIsProfileModalOpen(true);
  };

  const openNotifications = () => {
    alert('Notificações - Placeholder'); // Placeholder; expanda para modal
  };

  const openChat = () => {
    if (!isAuthenticated) {
      toast.error('Faça login para acessar o Chat');
      openModal();
      return;
    }
    setIsChatOpen(true);
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-16 bg-gray-900 flex items-center justify-between px-4 z-10 md:px-6">
      <a href="/">
        <img src="/logo.jpg" alt="Richard Investments" className="h-16" />
      </a>
      <div className="flex items-center space-x-4">
        {isAuthenticated ? (
          <>
            <div className="relative" onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              <div
                className="w-[120px] h-[36px] bg-gray-800 text-white rounded flex items-center justify-center space-x-2 text-sm cursor-pointer transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
              >
                <img
                  src="/icons/usdt.svg"
                  alt="USDT"
                  className="w-5 h-5"
                />
                <span>${balance.toFixed(2)}</span>
              </div>
              {isBalanceOpen && <BalanceModal onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave} />}
            </div>
            <button
              onClick={openWallet}
              className="w-[99px] h-[36px] bg-red-700/80 text-white rounded flex items-center justify-center space-x-1 text-sm transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
            >
              <FaWallet className="w-[13.5px] h-[11.47px] text-white" />
              <span>Carteira</span>
            </button>
            <div className="relative" onMouseEnter={handleProfileEnter} onMouseLeave={handleProfileLeave}>
              <button
                onClick={handleProfileEnter}
                className="w-[36px] h-[36px] bg-gray-800 text-white rounded flex items-center justify-center transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
              >
                <FaUser className="w-5 h-5" />
              </button>
              {isProfileDropdownOpen && <ProfileDropdown onOpenProfile={openProfileModal} />}
            </div>
            <button
              onClick={openNotifications}
              className="w-[24px] h-[24px] bg-gray-800 text-white rounded flex items-center justify-center transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
            >
              <FaBell className="w-4 h-4" />
            </button>
            <button
              onClick={openChat}
              className="w-[36px] h-[36px] bg-gray-800 text-white rounded flex items-center justify-center transform perspective-1000 hover:rotateY-12 transition-transform duration-300" // Adicionado 3D
            >
              <FaCommentDots className="w-5 h-5" />
            </button>
          </>
        ) : (
          <>
            <button onClick={openModal} className="w-[104px] h-9 bg-gray-800 text-white rounded text-sm transform perspective-1000 hover:rotateY-12 transition-transform duration-300">
              Login
            </button>
            <button onClick={openModal} className="w-[104px] h-9 bg-red-600 text-white rounded text-sm transform perspective-1000 hover:rotateY-12 transition-transform duration-300">
              Register
            </button>
            <button
              onClick={openChat}
              className="w-[36px] h-[36px] bg-gray-800 text-white rounded flex items-center justify-center transform perspective-1000 hover:rotateY-12 transition-transform duration-300"
            >
              <FaCommentDots className="w-5 h-5" />
            </button>
          </>
        )}
      </div>
      <Modal />
      {isWalletOpen && <WalletModal onClose={() => setIsWalletOpen(false)} />}
      {isProfileModalOpen && <ProfileModal onClose={() => setIsProfileModalOpen(false)} />}
      {isChatOpen && <Chat onClose={() => setIsChatOpen(false)} />} {/* Modal de chat */}
    </nav>
  );
};

export default NavbarTop;