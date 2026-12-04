import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Eye, EyeOff, LogIn, UserPlus, Activity, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const BASE = import.meta.env.VITE_API_URL || '/api';

async function apiPost(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Terjadi kesalahan');
  return data;
}

// ─── LOGIN PAGE ───────────────────────────────────────────────
export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await apiPost('/auth/login', form);
      login(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden flex items-center justify-center px-4 py-12">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="mb-8 text-center animate-fade-in-up">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">PantauSehat</span>
          </Link>
          <h1 className="mt-6 text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">Selamat Datang Kembali</h1>
          <p className="mt-2 text-sm text-gray-600">Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        {/* Form Card */}
        <div className="relative group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative backdrop-blur-xl bg-white/90 rounded-3xl shadow-2xl p-8 border border-white/20">
            {error && (
              <div className="mb-4 rounded-xl bg-red-100/80 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium backdrop-blur-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="nama@email.com"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Password Anda"
                    required
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full backdrop-blur-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Memproses...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <LogIn className="w-5 h-5" /> Masuk
                  </span>
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-gray-600">
              Belum punya akun?{' '}
              <Link to="/register" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">
                Daftar di sini
              </Link>
            </p>

            {/* Demo hint */}
            <div className="mt-4 rounded-xl backdrop-blur-md bg-blue-100/50 border border-blue-200/50 p-3 text-xs text-blue-700">
              <strong>Tips:</strong> Gunakan akun demo yang sudah ada, atau{' '}
              <Link to="/register" className="font-bold underline hover:text-blue-800">daftar baru</Link>.
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

// ─── REGISTER PAGE ────────────────────────────────────────────
export function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nama: '',
    email: '',
    password: '',
    usia: '',
    tinggi_cm: '',
    riwayat_penyakit: '',
    gaya_hidup: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await apiPost('/auth/register', form);
      login(data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden py-12">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-2xl mx-auto px-4 relative z-10">
        {/* Logo */}
        <div className="mb-8 text-center animate-fade-in-up">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-gray-900">PantauSehat</span>
          </Link>
          <h1 className="mt-6 text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">Buat Akun Baru</h1>
          <p className="mt-2 text-sm text-gray-600">Mulai perjalanan kesehatan Anda hari ini</p>
        </div>

        {/* Form Card */}
        <div className="relative group animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 rounded-3xl blur-lg opacity-20 group-hover:opacity-40 transition duration-1000"></div>
          <div className="relative backdrop-blur-xl bg-white/90 rounded-3xl shadow-2xl p-8 border border-white/20">
            {error && (
              <div className="mb-4 rounded-xl bg-red-100/80 border border-red-200 px-4 py-3 text-sm text-red-700 font-medium backdrop-blur-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Nama */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Budi Santoso"
                  required
                  value={form.nama}
                  onChange={set('nama')}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="nama@email.com"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={set('email')}
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Minimal 6 karakter"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={form.password}
                    onChange={set('password')}
                  />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors"
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Usia & Tinggi */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Usia (tahun)</label>
                  <input
                    type="number"
                    className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="45"
                    required
                    min={1}
                    max={120}
                    value={form.usia}
                    onChange={set('usia')}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">Tinggi (cm)</label>
                  <input
                    type="number"
                    className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="165"
                    required
                    min={50}
                    max={250}
                    value={form.tinggi_cm}
                    onChange={set('tinggi_cm')}
                  />
                </div>
              </div>

              {/* Riwayat */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Riwayat Penyakit <span className="font-normal text-gray-500">(opsional)</span>
                </label>
                <input
                  type="text"
                  className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Contoh: Hipertensi, Diabetes"
                  value={form.riwayat_penyakit}
                  onChange={set('riwayat_penyakit')}
                />
              </div>

              {/* Gaya Hidup */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Gaya Hidup <span className="font-normal text-gray-500">(opsional)</span>
                </label>
                <input
                  type="text"
                  className="w-full backdrop-blur-md bg-white/60 border border-white/40 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Contoh: Kurang olahraga, suka makanan asin"
                  value={form.gaya_hidup}
                  onChange={set('gaya_hidup')}
                />
              </div>

              <button
                type="submit"
                className="w-full backdrop-blur-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Mendaftar...
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <UserPlus className="w-5 h-5" /> Daftar Sekarang
                  </span>
                )}
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-gray-600">
              Sudah punya akun?{' '}
              <Link to="/login" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Link */}
        <div className="mt-6 text-center animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <Link to="/" className="text-sm text-gray-600 hover:text-gray-900 font-medium transition-colors">
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

