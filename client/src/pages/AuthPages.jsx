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

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  console.log('LoginPage rendered'); // Debug log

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
    <div style={{ minHeight: '100vh', backgroundImage: 'linear-gradient(to bottom right, rgb(219, 234, 254), rgb(243, 232, 255), rgb(253, 242, 248))', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
      {/* Animated Background Blobs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '5rem', left: '2.5rem', width: '24rem', height: '24rem', backgroundColor: 'rgb(196, 181, 253)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
        <div style={{ position: 'absolute', top: '10rem', right: '2.5rem', width: '24rem', height: '24rem', backgroundColor: 'rgb(191, 219, 254)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
        <div style={{ position: 'absolute', bottom: '-2rem', left: '50%', width: '24rem', height: '24rem', backgroundColor: 'rgb(249, 168, 212)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
      </div>

      <div style={{ width: '100%', maxWidth: '28rem', position: 'relative', zIndex: 10 }}>
        {/* Logo */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{ width: '3rem', height: '3rem', backgroundImage: 'linear-gradient(to bottom right, rgb(37, 99, 235), rgb(147, 51, 234))', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
              <Activity style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '1.125rem', color: 'rgb(17, 24, 39)' }}>PantauSehat</span>
          </Link>
          <h1 style={{ marginTop: '1.5rem', fontSize: '1.875rem', fontWeight: 'bold', backgroundImage: 'linear-gradient(to right, rgb(147, 51, 234), rgb(37, 99, 235), rgb(236, 72, 153))', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Selamat Datang Kembali</h1>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'rgb(75, 85, 99)' }}>Masuk ke akun Anda untuk melanjutkan</p>
        </div>

        {/* Form Card */}
        <div style={{ position: 'relative' }}>
          <div style={{ backdropFilter: 'blur(1.5rem)', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', padding: '2rem', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
            {error && (
              <div style={{ marginBottom: '1rem', borderRadius: '0.75rem', backgroundColor: 'rgba(254, 226, 226, 0.5)', border: '1px solid rgb(254, 202, 202)', padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'rgb(185, 28, 28)', fontWeight: 500, backdropFilter: 'blur(0.5rem)' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Email</label>
                <input
                  type="email"
                  style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }}
                  placeholder="kelompok9@gmail.com"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPass ? 'text' : 'password'}
                    style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', paddingRight: '3rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }}
                    placeholder="Password Anda"
                    required
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                  <button
                    type="button"
                    style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgb(107, 114, 128)' }}
                    onClick={() => setShowPass(!showPass)}
                  >
                    {showPass ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                style={{ width: '100%', backdropFilter: 'blur(1.5rem)', backgroundImage: loading ? '' : 'linear-gradient(to right, rgb(37, 99, 235), rgb(147, 51, 234))', backgroundColor: loading ? 'rgb(37, 99, 235)' : '', color: 'white', fontWeight: 'bold', padding: '0.75rem', borderRadius: '0.75rem', border: 'none', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontSize: '1rem' }}
                disabled={loading}
              >
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '1.25rem', height: '1.25rem', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
                    Memproses...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <LogIn style={{ width: '1.25rem', height: '1.25rem' }} /> Masuk
                  </span>
                )}
              </button>
            </form>

            <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.875rem', color: 'rgb(75, 85, 99)' }}>
              Belum punya akun?{' '}
              <Link to="/register" style={{ fontWeight: 'bold', color: 'rgb(37, 99, 235)', textDecoration: 'none' }}>
                Daftar di sini
              </Link>
            </p>

            {/* Demo hint */}
            <div style={{ marginTop: '1rem', borderRadius: '0.75rem', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(219, 234, 254, 0.5)', border: '1px solid rgba(191, 219, 254, 0.5)', padding: '0.75rem', fontSize: '0.75rem', color: 'rgb(29, 78, 216)' }}>
              <strong>Tips:</strong> Gunakan akun demo yang sudah ada, atau{' '}
              <Link to="/register" style={{ fontWeight: 'bold', textDecoration: 'underline', color: 'rgb(29, 78, 216)' }}>daftar baru</Link>.
            </div>
          </div>
        </div>

        {/* Footer Link */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <Link to="/" style={{ fontSize: '0.875rem', color: 'rgb(75, 85, 99)', textDecoration: 'none', fontWeight: 500 }}>
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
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

  console.log('RegisterPage rendered'); // Debug log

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
    <div style={{ minHeight: '100vh', backgroundImage: 'linear-gradient(to bottom right, rgb(219, 234, 254), rgb(243, 232, 255), rgb(253, 242, 248))', position: 'relative', overflow: 'hidden', paddingTop: '3rem', paddingBottom: '3rem' }}>
      {/* Animated Background Blobs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', top: '5rem', left: '2.5rem', width: '24rem', height: '24rem', backgroundColor: 'rgb(196, 181, 253)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
        <div style={{ position: 'absolute', top: '10rem', right: '2.5rem', width: '24rem', height: '24rem', backgroundColor: 'rgb(191, 219, 254)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
        <div style={{ position: 'absolute', bottom: '-2rem', left: '50%', width: '24rem', height: '24rem', backgroundColor: 'rgb(249, 168, 212)', borderRadius: '9999px', mixBlendMode: 'multiply', filter: 'blur(3rem)', opacity: 0.3 }}></div>
      </div>

      <div style={{ maxWidth: '48rem', margin: '0 auto', padding: '0 1rem', position: 'relative', zIndex: 10 }}>
        {/* Logo */}
        <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
            <div style={{ width: '3rem', height: '3rem', backgroundImage: 'linear-gradient(to bottom right, rgb(37, 99, 235), rgb(147, 51, 234))', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}>
              <Activity style={{ width: '1.5rem', height: '1.5rem', color: 'white' }} />
            </div>
            <span style={{ fontWeight: 'bold', fontSize: '1.125rem', color: 'rgb(17, 24, 39)' }}>PantauSehat</span>
          </Link>
          <h1 style={{ marginTop: '1.5rem', fontSize: '1.875rem', fontWeight: 'bold', backgroundImage: 'linear-gradient(to right, rgb(147, 51, 234), rgb(37, 99, 235), rgb(236, 72, 153))', backgroundClip: 'text', WebkitBackgroundClip: 'text', color: 'transparent' }}>Buat Akun Baru</h1>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'rgb(75, 85, 99)' }}>Mulai perjalanan kesehatan Anda hari ini</p>
        </div>

        {/* Form Card */}
        <div style={{ position: 'relative' }}>
          <div style={{ backdropFilter: 'blur(1.5rem)', backgroundColor: 'rgba(255, 255, 255, 0.9)', borderRadius: '1.5rem', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)', padding: '2rem', border: '1px solid rgba(255, 255, 255, 0.2)' }}>
            {error && (
              <div style={{ marginBottom: '1rem', borderRadius: '0.75rem', backgroundColor: 'rgba(254, 226, 226, 0.5)', border: '1px solid rgb(254, 202, 202)', padding: '0.75rem 1rem', fontSize: '0.875rem', color: 'rgb(185, 28, 28)', fontWeight: 500, backdropFilter: 'blur(0.5rem)' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Nama */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Nama Lengkap</label>
                <input type="text" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="Budi Santoso" required value={form.nama} onChange={set('nama')} />
              </div>

              {/* Email */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Email</label>
                <input type="email" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="kelompok9@gmail.com" required autoComplete="email" value={form.email} onChange={set('email')} />
              </div>

              {/* Password */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Password</label>
                <div style={{ position: 'relative' }}>
                  <input type={showPass ? 'text' : 'password'} style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', paddingRight: '3rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="Minimal 6 karakter" required minLength={6} autoComplete="new-password" value={form.password} onChange={set('password')} />
                  <button type="button" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'rgb(107, 114, 128)' }} onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                  </button>
                </div>
              </div>

              {/* Usia & Tinggi */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Usia (tahun)</label>
                  <input type="number" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="45" required min={1} max={120} value={form.usia} onChange={set('usia')} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Tinggi (cm)</label>
                  <input type="number" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="165" required min={50} max={250} value={form.tinggi_cm} onChange={set('tinggi_cm')} />
                </div>
              </div>

              {/* Riwayat */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Riwayat Penyakit <span style={{ fontWeight: 'normal', color: 'rgb(107, 114, 128)' }}>(opsional)</span></label>
                <input type="text" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="Contoh: Hipertensi, Diabetes" value={form.riwayat_penyakit} onChange={set('riwayat_penyakit')} />
              </div>

              {/* Gaya Hidup */}
              <div>
                <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: 600, color: 'rgb(17, 24, 39)', marginBottom: '0.5rem' }}>Gaya Hidup <span style={{ fontWeight: 'normal', color: 'rgb(107, 114, 128)' }}>(opsional)</span></label>
                <input type="text" style={{ width: '100%', backdropFilter: 'blur(0.75rem)', backgroundColor: 'rgba(255, 255, 255, 0.6)', border: '1px solid rgba(255, 255, 255, 0.4)', borderRadius: '0.75rem', padding: '0.75rem 1rem', color: 'rgb(17, 24, 39)', fontSize: '1rem' }} placeholder="Contoh: Kurang olahraga, suka makanan asin" value={form.gaya_hidup} onChange={set('gaya_hidup')} />
              </div>

              <button type="submit" style={{ width: '100%', backdropFilter: 'blur(1.5rem)', backgroundImage: loading ? '' : 'linear-gradient(to right, rgb(37, 99, 235), rgb(147, 51, 234))', backgroundColor: loading ? 'rgb(37, 99, 235)' : '', color: 'white', fontWeight: 'bold', padding: '0.75rem', borderRadius: '0.75rem', border: 'none', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', fontSize: '1rem' }} disabled={loading}>
                {loading ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '1.25rem', height: '1.25rem', border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
                    Mendaftar...
                  </span>
                ) : (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <UserPlus style={{ width: '1.25rem', height: '1.25rem' }} /> Daftar Sekarang
                  </span>
                )}
              </button>
            </form>

            <p style={{ marginTop: '1.25rem', textAlign: 'center', fontSize: '0.875rem', color: 'rgb(75, 85, 99)' }}>
              Sudah punya akun?{' '}
              <Link to="/login" style={{ fontWeight: 'bold', color: 'rgb(37, 99, 235)', textDecoration: 'none' }}>
                Masuk di sini
              </Link>
            </p>
          </div>
        </div>

        {/* Footer Link */}
        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          <Link to="/" style={{ fontSize: '0.875rem', color: 'rgb(75, 85, 99)', textDecoration: 'none', fontWeight: 500 }}>
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

