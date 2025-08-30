import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import NavbarTop from './components/NavbarTop.jsx';
import ToastContainer from './components/ToastContainer.jsx';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import Settings from './pages/admin/Settings';
import Products from './pages/admin/Products';
import ManagersModerators from './pages/admin/ManagersModerators';
import Members from './pages/admin/Members';
import Deposits from './pages/admin/Deposits';
import Withdrawals from './pages/admin/Withdrawals';
import { BalanceProvider } from './context/BalanceContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx'; // Adicionado

function App() {
  return (
    <AuthProvider> {/* Externo: Fornece isAuthenticated para Balance */}
      <BalanceProvider> {/* Interno: Usa AuthContext */}
        <Router>
          <Routes>
            <Route path="/" element={
              <>
                <NavbarTop />  
                <Home />
              </>
            } />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-panel/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
            <Route path="/admin-panel/settings" element={<AdminLayout><Settings /></AdminLayout>} />
            <Route path="/admin-panel/products" element={<AdminLayout><Products /></AdminLayout>} />
            <Route path="/admin-panel/managers-moderators" element={<AdminLayout><ManagersModerators /></AdminLayout>} />
            <Route path="/admin-panel/members" element={<AdminLayout><Members /></AdminLayout>} />
            <Route path="/admin-panel/deposits" element={<AdminLayout><Deposits /></AdminLayout>} />
            <Route path="/admin-panel/withdrawals" element={<AdminLayout><Withdrawals /></AdminLayout>} />
          </Routes>
          <ToastContainer />
        </Router>
      </BalanceProvider>
    </AuthProvider>
  );
}

export default App;