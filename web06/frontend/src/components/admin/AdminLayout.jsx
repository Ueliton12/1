import Sidebar from './Sidebar';
import { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';

const AdminLayout = ({ children }) => {
  const { isAdmin } = useContext(AuthContext);
  if (!isAdmin) return <Navigate to="/admin-login" />;

  return (
    <div className="flex min-h-screen bg-gray-900">
      <Sidebar />
      <div className="ml-64 p-6 w-full">{children}</div>
    </div>
  );
};

export default AdminLayout;