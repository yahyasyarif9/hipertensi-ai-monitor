import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import IoTSimulator from './pages/IoTSimulator';
import AIAssistant from './pages/AIAssistant';
import { LoginPage, RegisterPage } from './pages/AuthPages';
import { AuthProvider } from './contexts/AuthContext';

function AppShell() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const isAuth = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className={`min-h-screen flex flex-col ${!isAuth ? 'bg-background' : ''}`}>
      {!isHome && !isAuth && <Navbar />}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/obat" element={<Medications />} />
          <Route path="/simulator" element={<IoTSimulator />} />
          <Route path="/asisten" element={<AIAssistant />} />
          <Route
            path="*"
            element={
              <div className="p-8 text-center">
                <h1 className="text-2xl font-bold text-gray-900">404 - Halaman tidak ditemukan</h1>
              </div>
            }
          />
        </Routes>
      </div>

      {!isAuth && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
