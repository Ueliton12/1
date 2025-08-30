// src/components/ProfileDropdown.jsx
import { useState } from 'react';

const ProfileDropdown = ({ onOpenProfile }) => {
  return (
    <div
      className="absolute right-0 mt-2 w-48 bg-gray-800 rounded shadow-md p-4 transition-all duration-1000 ease-in-out transform origin-top-right scale-0 group-hover:scale-100"
    >
      <button onClick={() => alert('Notificações - Placeholder')} className="block w-full text-left py-2 hover:bg-gray-700">Notificações</button>
      <button onClick={onOpenProfile} className="block w-full text-left py-2 hover:bg-gray-700">Meu Perfil</button>
      <button onClick={() => alert('Configurações - Placeholder')} className="block w-full text-left py-2 hover:bg-gray-700">Configurações</button>
      <button onClick={() => alert('Histórico - Placeholder')} className="block w-full text-left py-2 hover:bg-gray-700">Histórico</button>
    </div>
  );
};

export default ProfileDropdown;