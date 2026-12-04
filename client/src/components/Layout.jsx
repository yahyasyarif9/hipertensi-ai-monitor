import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Activity, LogIn, LogOut, UserPlus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const links = [
    { to: '/', label: 'Beranda' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/obat', label: 'Kelola Obat' },
    { to: '/simulator', label: 'Simulator IoT' },
    { to: '/asisten', label: 'Asisten AI' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-line sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-semibold text-lg text-ink">HealthsPharma</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {links.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(link.to)
                      ? 'text-primary bg-primary-50'
                      : 'text-ink-lighter hover:text-primary hover:bg-gray-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Auth / Account Actions */}
            <div className="flex items-center gap-2.5">
              {isLoggedIn ? (
                <>
                  <div className="hidden sm:flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-1.5">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                      {user.nama?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-ink max-w-[140px] truncate">{user.nama}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3.5 py-2 text-sm font-medium text-danger-dark hover:bg-danger-light transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="hidden sm:inline">Keluar</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-gray-50 transition-colors"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Masuk</span>
                  </Link>
                  <Link
                    to="/register"
                    className="hidden sm:inline-flex items-center gap-1.5 bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-all font-medium text-sm shadow-sm hover:shadow"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Daftar</span>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-line bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-2 flex overflow-x-auto space-x-2">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-primary bg-primary-50'
                    : 'text-ink-lighter hover:text-primary hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-ink text-white mt-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            {/* Logo */}
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Activity className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-semibold text-base">HealthsPharma</span>
            </div>

            {/* Footer Links */}
            <nav className="flex flex-wrap gap-6 text-sm text-gray-400">
              {links.map((link) => (
                <Link 
                  key={link.to} 
                  to={link.to} 
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-gray-800 text-sm text-gray-400">
            © 2026 HealthsPharma · Kelompok 9 / Pendamping pemantauan hipertensi, bukan pengganti saran medis profesional.
          </div>
        </div>
      </footer>
    </div>
  );
}
