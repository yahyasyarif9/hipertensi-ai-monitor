import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, AlertCircle, AlertTriangle, ArrowRight, CheckCircle2, HeartPulse, Pill, TrendingDown, TrendingUp } from 'lucide-react';
import { api } from '../api/client';
import { getCategory } from '../lib/bp';

const RESULT_THEME = {
  normal: {
    box: 'bg-success-light/60 border border-success/30',
    title: 'text-success-dark',
    divider: 'border-success/20',
    badge: 'bg-success text-white',
    iconColor: 'text-success',
  },
  pra: {
    box: 'bg-warning-light/70 border border-warning/40',
    title: 'text-warning-dark',
    divider: 'border-warning/20',
    badge: 'bg-warning text-white',
    iconColor: 'text-warning',
  },
  tk1: {
    box: 'bg-danger-light/80 border border-danger/50',
    title: 'text-danger-dark',
    divider: 'border-danger/20',
    badge: 'bg-danger text-white',
    iconColor: 'text-danger',
  },
  tk2: {
    box: 'bg-danger-light border border-danger',
    title: 'text-danger-dark',
    divider: 'border-danger/25',
    badge: 'bg-danger-dark text-white',
    iconColor: 'text-danger-dark',
  },
  krisis: {
    box: 'bg-danger-light border-2 border-danger',
    title: 'text-danger-dark',
    divider: 'border-danger/30',
    badge: 'bg-danger-dark text-white',
    iconColor: 'text-danger-dark',
  },
};

const DEFAULT_CONDITION = {
  tidur_jam: 7,
  stres_level: 4,
  asupan_garam_level: 2,
  berat_kg: 70,
  langkah: 5000,
  gejala: '',
};

export default function IoTSimulator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [patientCtx, setPatientCtx] = useState(null);
  const [cond, setCond] = useState(DEFAULT_CONDITION);

  const loadPatientStatus = async () => {
    try {
      const res = await api.patientStatus();
      const ctx = res.data;
      setPatientCtx(ctx);
      if (ctx?.latestCondition) {
        setCond({
          tidur_jam: ctx.latestCondition.tidur_jam ?? 7,
          stres_level: ctx.latestCondition.stres_level ?? 4,
          asupan_garam_level: ctx.latestCondition.asupan_garam_level ?? 2,
          berat_kg: ctx.latestCondition.berat_kg ?? 70,
          langkah: ctx.latestCondition.langkah ?? 5000,
          gejala: ctx.latestCondition.gejala ?? '',
        });
      }
    } catch {
      // Abaikan jika gagal memuat awal
    }
  };

  useEffect(() => {
    loadPatientStatus();
  }, []);

  const handleSimulateWithIoT = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const payload = {
        tidur_jam: Number(cond.tidur_jam),
        stres_level: Number(cond.stres_level),
        asupan_garam_level: Number(cond.asupan_garam_level),
        berat_kg: Number(cond.berat_kg),
        langkah: Number(cond.langkah),
        gejala: cond.gejala.trim() || null,
      };
      const res = await api.simulate('kondisi_pasien', payload);
      setResult({ type: 'simulate', data: res.data });
      await loadPatientStatus();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async (days, pattern = 'fluktuatif') => {
    const ok = window.confirm(
      `Data simulasi lama akan dihapus dan diganti dengan riwayat ${days} hari (${pattern}). Lanjutkan?`
    );
    if (!ok) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await api.seed(days, pattern);
      setResult({ type: 'seed', data: res.data });
      await loadPatientStatus();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const user = patientCtx?.user;
  const adherence = patientCtx?.adherence;

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                SIMULASI PEMANTAUAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Simulator IoT</h1>
              <p className="text-gray-600 mt-2">
                Isi data kondisi pasien secara manual lalu simulasikan pembacaan tekanan darah menggunakan IoT.
              </p>
            </div>
            {user && (
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-lg bg-primary-50 px-3 py-1.5 font-medium text-primary-700">
                  {user.nama} • {user.usia} thn
                </span>
                {adherence && (
                  <Link
                    to="/obat"
                    className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium ${
                      adherence.patuhObatHariIni
                        ? 'bg-success-light text-success-dark'
                        : 'bg-warning-light text-warning-dark'
                    }`}
                  >
                    <Pill className="w-4 h-4" />
                    {adherence.totalJadwal === 0
                      ? 'Belum ada jadwal obat'
                      : `Obat: ${adherence.sudahDiminum}/${adherence.totalJadwal} diminum`}
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Info Banner */}
        <div className="mb-6 bg-blue-50 border-l-4 border-blue-400 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-blue-900">Terhubung dengan kondisi pasien.</h3>
            <p className="text-sm text-blue-800 mt-1">
              Data manual yang Anda isi akan diproses bersama profil & kepatuhan obat, lalu muncul di Dashboard dan Asisten AI.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section 01 - Manual Condition Input + Single Button */}
            <form onSubmit={handleSimulateWithIoT} className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600 font-bold flex-shrink-0">
                    01
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Input Data Kondisi Pasien</h2>
                    <p className="text-gray-600">Isi data kondisi tubuh Anda secara manual di bawah ini.</p>
                  </div>
                </div>
                <HeartPulse className="w-6 h-6 text-primary-600 flex-shrink-0" />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label" htmlFor="iot-tidur">Tidur semalam (jam)</label>
                  <input
                    id="iot-tidur"
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    required
                    className="field"
                    value={cond.tidur_jam}
                    onChange={(e) => setCond({ ...cond, tidur_jam: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label" htmlFor="iot-stres">Level stres (1–10)</label>
                  <input
                    id="iot-stres"
                    type="number"
                    min="1"
                    max="10"
                    required
                    className="field"
                    value={cond.stres_level}
                    onChange={(e) => setCond({ ...cond, stres_level: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label" htmlFor="iot-garam">Asupan garam (1–5)</label>
                  <input
                    id="iot-garam"
                    type="number"
                    min="1"
                    max="5"
                    required
                    className="field"
                    value={cond.asupan_garam_level}
                    onChange={(e) => setCond({ ...cond, asupan_garam_level: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label" htmlFor="iot-berat">Berat badan (kg)</label>
                  <input
                    id="iot-berat"
                    type="number"
                    step="0.1"
                    min="20"
                    max="300"
                    required
                    className="field"
                    value={cond.berat_kg}
                    onChange={(e) => setCond({ ...cond, berat_kg: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label" htmlFor="iot-langkah">Langkah hari ini</label>
                  <input
                    id="iot-langkah"
                    type="number"
                    min="0"
                    max="100000"
                    required
                    className="field"
                    value={cond.langkah}
                    onChange={(e) => setCond({ ...cond, langkah: e.target.value })}
                  />
                </div>

                <div>
                  <label className="label" htmlFor="iot-gejala">Gejala yang dirasakan (opsional)</label>
                  <input
                    id="iot-gejala"
                    type="text"
                    className="field"
                    placeholder="Contoh: Pusing, tengkuk tegang"
                    value={cond.gejala}
                    onChange={(e) => setCond({ ...cond, gejala: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full mt-6 py-4 flex items-center justify-center gap-2"
              >
                <Activity className="w-5 h-5" />
                {loading ? 'Menjalankan Simulasi IoT...' : 'Simulasi Menggunakan IoT'}
              </button>
            </form>

            {/* Section 02 - Time Travel Seeder */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600 font-bold flex-shrink-0">
                  02
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-1">Time-travel seeder</h2>
                  <p className="text-gray-600">Buat riwayat 2 pengukuran per hari untuk analisis tren.</p>
                </div>
              </div>

              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-yellow-800">
                  Data lama akan dihapus dan diganti. Konfirmasi diperlukan.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">POLA DATA</h3>
                {[
                  { id: 'fluktuatif', label: 'Fluktuatif', desc: 'Naik-turun realistis', icon: <Activity className="w-4 h-4" /> },
                  { id: 'naik', label: 'Naik', desc: 'Kondisi memburuk', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'turun', label: 'Turun', desc: 'Kondisi membaik', icon: <TrendingDown className="w-4 h-4" /> },
                ].map((pattern) => (
                  <div key={pattern.id} className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      {pattern.icon}
                      <span className="font-medium">{pattern.label}</span>
                      <span className="text-xs text-gray-500">• {pattern.desc}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[7, 14, 30].map((days) => (
                        <button
                          key={`${pattern.id}-${days}`}
                          type="button"
                          onClick={() => handleSeed(days, pattern.id)}
                          disabled={loading}
                          className="p-3 rounded-lg border border-gray-200 hover:border-primary-600 hover:bg-primary-50 text-center font-semibold text-sm text-gray-900 transition-all disabled:opacity-50"
                        >
                          {days} hari
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {loading && (
              <div className="bg-white rounded-2xl border border-line p-6">
                <div className="flex items-center gap-3 text-primary-600">
                  <div className="w-5 h-5 border-2 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                  <span className="font-medium">Menghitung simulasi...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-danger-light border border-danger rounded-2xl p-6">
                <div className="font-semibold text-danger-dark mb-1">Error</div>
                <div className="text-sm text-danger-dark">{error}</div>
              </div>
            )}

            {result && result.type === 'simulate' && (() => {
              const cat = result.data.reading ? getCategory(result.data.reading) : null;
              const isAlert = Boolean(result.data.alert);
              const themeKey = result.data.alert?.level === 'krisis_hipertensi'
                ? 'krisis'
                : result.data.alert?.level === 'waspada' && (!cat || cat.key === 'normal' || cat.key === 'pra')
                ? 'tk1'
                : (cat?.key || 'normal');
              const theme = RESULT_THEME[themeKey] || RESULT_THEME.normal;

              return (
                <div className="bg-white rounded-2xl border border-line p-6">
                  <div className="flex items-center gap-2 mb-4">
                    {isAlert || themeKey === 'pra' ? (
                      <AlertTriangle className={`w-5 h-5 ${theme.iconColor}`} />
                    ) : (
                      <CheckCircle2 className={`w-5 h-5 ${theme.iconColor}`} />
                    )}
                    <h3 className="font-bold text-gray-900">SIMULASI BERHASIL</h3>
                  </div>

                  <div className={`${theme.box} rounded-xl p-5 mb-4`}>
                    <div className="text-center mb-4">
                      <div className={`text-xs font-medium ${theme.title} mb-1`}>Tekanan Darah Simulasi IoT</div>
                      <div className="text-4xl font-bold text-gray-900">
                        {result.data.reading?.sistolik}/{result.data.reading?.diastolik}
                        <span className="text-base font-normal text-gray-600 ml-1">mmHg</span>
                      </div>
                      <div className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                        {cat?.label || result.data.reading?.kategori}
                      </div>
                    </div>

                    <div className={`space-y-1.5 text-sm border-t ${theme.divider} pt-3`}>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nadi:</span>
                        <span className="font-semibold text-gray-900">{result.data.reading?.nadi} bpm</span>
                      </div>
                      {result.data.patientFactors && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Kepatuhan obat:</span>
                            <span className="font-semibold text-gray-900">
                              {result.data.patientFactors.patuhObat ? 'Patuh' : 'Belum / Terlewat'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Tidur / Stres / Garam:</span>
                            <span className="font-semibold text-gray-900">
                              {result.data.patientFactors.jamTidur}j / {result.data.patientFactors.stres} / {result.data.patientFactors.asupanGaram}
                            </span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {result.data.alert && (
                    <div className="mb-4 rounded-lg bg-danger-light border border-danger p-3 text-xs text-danger-dark">
                      <p className="font-bold">⚠️ Alert: {result.data.alert.level}</p>
                      <p className="mt-1">{result.data.alert.pesan}</p>
                    </div>
                  )}

                  <Link to="/dashboard" className="btn btn-primary w-full flex items-center justify-center gap-2">
                    Lihat Dashboard
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <details className="mt-3">
                    <summary className="text-xs text-primary-600 cursor-pointer hover:underline">Lihat respons JSON</summary>
                    <pre className="mt-2 text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                      {JSON.stringify(result.data, null, 2)}
                    </pre>
                  </details>
                </div>
              );
            })()}

            {result && result.type === 'seed' && (
              <div className="bg-white rounded-2xl border border-line p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900">SEEDER BERHASIL</h3>
                </div>

                <div className="bg-success-light/60 rounded-xl p-6 mb-4">
                  <div className="text-center mb-4">
                    <div className="text-5xl font-bold text-gray-900 mb-1">
                      {result.data.dibuat?.readings ?? 0}
                    </div>
                    <p className="text-sm text-gray-600">Pengukuran berhasil dibuat</p>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total alert:</span>
                      <span className="font-semibold text-gray-900">{result.data.dibuat?.alerts ?? 0} alert</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rincian alert:</span>
                      <span className="font-semibold text-gray-900">
                        {result.data.dibuat
                          ? `${result.data.dibuat.waspada ?? 0} waspada • ${result.data.dibuat.krisis ?? 0} krisis`
                          : '-'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rata-rata sistolik:</span>
                      <span className="font-semibold text-gray-900">{result.data.rataRataSistolik ?? '-'} mmHg</span>
                    </div>
                  </div>
                </div>

                <Link to="/dashboard" className="btn btn-primary w-full flex items-center justify-center gap-2">
                  Lihat Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}

            {/* Insight Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Satu data, banyak insight.</h3>
              <p className="text-sm opacity-90 mb-4">Setelah simulasi selesai:</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white font-semibold flex-shrink-0">
                    01
                  </span>
                  <div>
                    <div className="font-semibold">Dashboard</div>
                    <div className="opacity-75 text-xs">Lihat angka, kategori, dan grafik terbaru.</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-white font-semibold flex-shrink-0">
                    02
                  </span>
                  <div>
                    <div className="font-semibold">Asisten AI</div>
                    <div className="opacity-75 text-xs">Gunakan riwayat sebagai konteks rekomendasi.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
