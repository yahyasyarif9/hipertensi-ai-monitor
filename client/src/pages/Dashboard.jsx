import { useState } from 'react';
import { Activity, TrendingUp, Calendar, Heart, AlertTriangle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import MultiParamChart from '../components/MultiParamChart';
import { Empty, ErrorBox, Loading, fmtTime } from '../components/ui';
import { CATEGORIES, getCategory } from '../lib/bp';
import { useFetch } from '../lib/useFetch';

const load = () =>
  Promise.all([api.readings(30), api.conditions(30), api.medLogs(30), api.alerts(), api.adherence()])
    .then(([readings, conditions, logs, alerts, adherence]) => ({ readings, conditions, logs, alerts, adherence }));

const BADGE_SOLID = {
  normal: 'bg-success text-white',
  pra: 'bg-warning text-white',
  tk1: 'bg-danger text-white',
  tk2: 'bg-danger text-white',
  krisis: 'bg-danger-dark text-white',
};

const BADGE_SOFT = {
  normal: 'bg-success-light text-success-dark',
  pra: 'bg-warning-light text-warning-dark',
  tk1: 'bg-danger-light text-danger-dark',
  tk2: 'bg-danger-light text-danger-dark',
  krisis: 'bg-danger-light text-danger-dark',
};

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(load, []);
  const [hideAlert, setHideAlert] = useState(false);

  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const { readings, conditions, logs, alerts, adherence } = data;
  const sortedDesc = [...readings].sort((a, b) => new Date(b.waktu) - new Date(a.waktu));
  const latest = sortedDesc[0];
  const cat = latest && getCategory(latest);
  const recentAlert = !hideAlert && alerts?.find((a) => Date.now() - new Date(a.waktu) < 48 * 36e5);

  const avgSystolic = readings.length > 0
    ? Math.round(readings.reduce((sum, r) => sum + r.sistolik, 0) / readings.length)
    : 0;
  const avgDiastolic = readings.length > 0
    ? Math.round(readings.reduce((sum, r) => sum + r.diastolik, 0) / readings.length)
    : 0;

  const zonePos = latest
    ? Math.max(0, Math.min(100, ((latest.sistolik - 90) / 110) * 100))
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                MONITORING KESEHATAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Ringkasan kondisi tekanan darah, kepatuhan obat, dan tren kesehatan Anda.
              </p>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Alert Banner */}
            {recentAlert && (
              <div
                className={`border-l-4 rounded-lg p-4 flex items-start gap-3 ${
                  recentAlert.level === 'krisis_hipertensi'
                    ? 'bg-danger-light border-danger'
                    : 'bg-warning-light border-warning'
                }`}
                role="alert"
              >
                <AlertTriangle
                  className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                    recentAlert.level === 'krisis_hipertensi' ? 'text-danger' : 'text-warning'
                  }`}
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">
                    {recentAlert.level === 'krisis_hipertensi'
                      ? 'Krisis Hipertensi terdeteksi!'
                      : 'Tekanan darah di atas normal.'}
                  </h3>
                  <p className="text-sm text-gray-700 mt-1">
                    {recentAlert.pesan || 'Istirahat, ukur ulang setelah 5 menit, dan konsultasikan jika tetap tinggi.'}
                  </p>
                </div>
                <button
                  onClick={() => setHideAlert(true)}
                  aria-label="Tutup peringatan"
                  className="text-gray-500 hover:text-gray-900 text-sm font-bold px-1"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Latest BP Reading Card */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 rounded-2xl p-4 sm:p-6 md:p-8 text-white">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold opacity-90">Tekanan darah terbaru</h2>
                  <p className="text-xs sm:text-sm opacity-75">{latest ? fmtTime(latest.waktu) : 'Belum ada data'}</p>
                </div>
                {cat && (
                  <span className={`text-xs px-3 py-1.5 rounded-full font-semibold whitespace-nowrap ${BADGE_SOLID[cat.key] || 'bg-primary-600 text-white'}`}>
                    {cat.label}
                  </span>
                )}
              </div>

              {latest ? (
                <>
                  <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 mb-6">
                    <div className="flex flex-col items-center justify-center gap-2 sm:gap-4 mb-4">
                      <div className="flex items-baseline justify-center gap-2 sm:gap-4">
                        <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900">{latest.sistolik}</div>
                        <div className="text-3xl sm:text-4xl md:text-5xl text-gray-400 font-light pb-2">/</div>
                        <div className="text-5xl sm:text-6xl md:text-7xl font-bold text-gray-900">{latest.diastolik}</div>
                      </div>
                      <div className="text-xs sm:text-base text-gray-600 font-medium">mmHg</div>
                    </div>
                    <div className="text-center">
                      <p className="text-xs sm:text-sm text-gray-600 mb-4">Sistolik / Diastolik</p>

                      {/* BP Range Indicator */}
                      <div className="relative h-2.5 bg-gray-200 rounded-full mb-3 overflow-hidden">
                        <div className="absolute inset-0 flex">
                          {CATEGORIES.map((c) => (
                            <div
                              key={c.key}
                              style={{ width: `${((c.to - c.from) / 110) * 100}%`, background: c.color }}
                            />
                          ))}
                        </div>
                        <div
                          className="absolute top-1/2 w-4 h-4 bg-gray-900 rounded-full border-2 border-white shadow"
                          style={{ left: `${zonePos}%`, transform: 'translate(-50%, -50%)' }}
                        />
                      </div>
                      <div className="flex flex-col sm:flex-row justify-between gap-2 text-xs text-gray-500">
                        <span>Normal (&lt;120)</span>
                        <span className="font-semibold text-gray-900">Posisi Anda</span>
                        <span>Krisis (≥180)</span>
                      </div>
                    </div>
                  </div>

                  {/* Heart Rate */}
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
                    <div className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-400" />
                      <span className="opacity-75">
                        {latest.sumber === 'simulasi_iot' ? 'Simulator IoT' : latest.sumber || 'Manual'}
                      </span>
                    </div>
                    <div className="hidden sm:block w-px h-4 bg-white/20" />
                    <div>
                      <span className="font-semibold">{latest.nadi} bpm</span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-8 sm:py-12 text-center">
                  <Empty>
                    <span className="text-white/70 text-xs sm:text-sm">
                      Belum ada pengukuran. Buat data lewat{' '}
                      <Link to="/simulator" className="text-primary-300 underline font-semibold">
                        Simulator IoT
                      </Link>
                      .
                    </span>
                  </Empty>
                </div>
              )}
            </div>

            {/* Adherence Card */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Kepatuhan obat</h2>
                  <p className="text-sm text-gray-600 mt-1">Target konsistensi ≥80%</p>
                </div>
                <span className="inline-flex items-center gap-1 text-green-600 text-sm font-semibold px-3 py-1.5 bg-green-50 rounded-full">
                  Target ≥80%
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <AdherenceItem label="Minggu ini" value={adherence?.mingguan ?? 0} />
                <AdherenceItem label="Bulan ini" value={adherence?.bulanan ?? 0} />
                <AdherenceItem label="Keseluruhan" value={adherence?.total ?? 0} />
              </div>

              <div className="mt-6 pt-6 border-t border-line">
                <Link to="/obat" className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm">
                  Kelola Obat
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid md:grid-cols-4 gap-4">
              <StatCard
                icon={<Activity className="w-5 h-5 text-blue-600" />}
                label="Total pengukuran"
                value={readings.length}
                bgColor="bg-blue-50"
              />
              <StatCard
                icon={<Calendar className="w-5 h-5 text-green-600" />}
                label="Monitoring aktif"
                value="30 hari"
                bgColor="bg-green-50"
              />
              <StatCard
                icon={<Heart className="w-5 h-5 text-purple-600" />}
                label="Dosis tercatat"
                value={logs.length}
                bgColor="bg-purple-50"
              />
              <StatCard
                icon={<TrendingUp className="w-5 h-5 text-orange-600" />}
                label="Rata-rata BP"
                value={latest ? `${avgSystolic}/${avgDiastolic}` : '-'}
                bgColor="bg-orange-50"
              />
            </div>

            {/* Trend Chart */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <MultiParamChart readings={readings} conditions={conditions} logs={logs} />
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Recent Readings */}
            <div className="bg-white rounded-2xl border border-line p-6">
              <h3 className="font-bold text-gray-900 mb-1">Pengukuran terbaru</h3>
              <p className="text-sm text-gray-600 mb-4">Riwayat tekanan darah terakhir</p>

              {sortedDesc.length === 0 ? (
                <Empty>Belum ada riwayat pengukuran.</Empty>
              ) : (
                <div className="space-y-3">
                  {sortedDesc.slice(0, 5).map((reading) => {
                    const rCat = getCategory(reading);
                    return (
                      <div key={reading.reading_id} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-2xl font-bold text-gray-900">
                            {reading.sistolik}/{reading.diastolik}
                          </span>
                          {rCat && (
                            <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${BADGE_SOFT[rCat.key] || 'bg-gray-100 text-gray-700'}`}>
                              {rCat.label}
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-gray-600">
                          <div>{fmtTime(reading.waktu)}</div>
                          <div className="mt-1">{reading.nadi} bpm</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              <Link
                to="/simulator"
                className="mt-4 w-full btn btn-primary flex items-center justify-center gap-2"
              >
                Buka Simulator IoT
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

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

function AdherenceItem({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>
        <span className="text-2xl font-bold text-primary-600">{value}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all ${
            value >= 80 ? 'bg-success' : value >= 60 ? 'bg-warning' : 'bg-danger'
          }`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, bgColor }) {
  return (
    <div className="bg-white rounded-xl border border-line p-4">
      <div className={`w-10 h-10 rounded-lg ${bgColor} flex items-center justify-center mb-3`}>
        {icon}
      </div>
      <div className="text-sm text-gray-600 mb-1">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
    </div>
  );
}
