import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Layout from './components/Layout';
import Home from './pages/Home';
import Shelters from './pages/Shelters';
import ShelterDetail from './components/ShelterDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  const [adminUser, setAdminUser] = useState(null);

  const handleAdminLogin = (username) => setAdminUser(username);
  const handleAdminLogout = () => setAdminUser(null);

  return (
    <BrowserRouter>
      <Layout isAdmin={!!adminUser} onAdminLogout={handleAdminLogout}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shelters" element={<Shelters />} />
          <Route path="/shelters/:id" element={<ShelterDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/admin-login" element={<AdminLogin onAdminLogin={handleAdminLogin} />} />
          <Route
            path="/admin"
            element={
              adminUser ? (
                <AdminDashboard adminUser={adminUser} onLogout={handleAdminLogout} />
              ) : (
                <AdminLogin onAdminLogin={handleAdminLogin} />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
