import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="bg-gray-900 w-64 h-screen p-4 text-white fixed">
      <h2 className="text-xl font-bold mb-6">Painel Admin</h2>
      <ul>
        <li className="mb-4"><Link to="/admin-panel/dashboard">Console</Link></li>
        <li className="mb-4"><Link to="/admin-panel/settings">Configurações da Conta</Link></li>
        <li className="mb-4"><Link to="/admin-panel/products">Produtos</Link></li>
        <li className="mb-4"><Link to="/admin-panel/managers-moderators">Gestores & Moderadores</Link></li>
        <li className="mb-4"><Link to="/admin-panel/members">Membros</Link></li>
        <li className="mb-4"><Link to="/admin-panel/deposits">Depósitos</Link></li>
        <li className="mb-4"><Link to="/admin-panel/withdrawals">Saques</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;