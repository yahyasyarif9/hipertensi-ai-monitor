import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Medications from './pages/Medications';
import IoTSimulator from './pages/IoTSimulator';
import AIAssistant from './pages/AIAssistant';

function App() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar - tampil di semua halaman */}
      {!isHome && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/obat" element={<Medications />} />
        <Route path="/simulator" element={<IoTSimulator />} />
        <Route path="/asisten" element={<AIAssistant />} />
        <Route path="*" element={<div className="p-8 text-center"><h1 className="text-2xl">404 - Halaman tidak ditemukan</h1></div>} />
      </Routes>
    </div>
  );
}

export default App;
