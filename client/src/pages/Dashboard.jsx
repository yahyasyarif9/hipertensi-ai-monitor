import { HeartPulse, TrendingUp, Clock, CheckCircle2, ArrowRight, AlertTriangle, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';
import MultiParamChart from '../components/MultiParamChart';
import { CategoryBadge, Empty, ErrorBox, Loading, fmtTime } from '../components/ui';
import { getCategory } from '../lib/bp';
import { useFetch } from '../lib/useFetch';

const load = () =>
  Promise.all([api.readings(30), api.conditions(30), api.medLogs(30), api.alerts(), api.adherence()])
    .then(([readings, conditions, logs, alerts, adherence]) => ({ readings, conditions, logs, alerts, adherence }));

export default function Dashboard() {
  const { data, loading, error, reload } = useFetch(load, []);
  if (loading) return <Loading />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;

  const { readings, conditions, logs, alerts, adherence } = data;
  const latest = [...readings].sort((a, b) => new Date(b.waktu) - new Date(a.waktu))[0];
  const cat = latest && getCategory(latest);

  // Calculate stats
  const avgSystolic = readings.length > 0 
    ? Math.round(readings.reduce((sum, r) => sum + r.sistolik, 0) / readings.length)
    : 0;
  const avgDiastolic = readings.length > 0
    ? Math.round(readings.reduce((sum, r) => sum + r.diastolik, 0) / readings.length)
    : 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-line py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-primary text-sm font-medium mb-2">MONITORING KESEHATAN</div>
              <h1 className="text-4xl font-bold text-ink">Dashboard</h1>
              <p className="text-muted mt-2">Selamat pagi! Berikut kondisi dan rutinitas kesehatan Anda hari ini.</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-ink-lighter">Selasa, 1 Desember 2026</span>
              <div className="flex gap-2">
                <button className="text-primary hover:underline">Mode demo</button>
                <span className="text-muted">•</span>
                <button className="text-primary hover:underline">Data contoh</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-6">
        {/* Alert Banner */}
        {alerts && alerts.length > 0 && (
          <div className="bg-warning-light border-l-4 border-warning rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <div className="font-semibold text-ink mb-1">Tekanan darah di atas normal.</div>
              <div className="text-sm text-ink-lighter">
                Istirahat, atur tidang, dan konsultasikan jika tetap tinggi.
              </div>
            </div>
            <button className="text-muted hover:text-ink">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main BP Card */}
          <div className="lg:col-span-2">
            <div className="bg-ink rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-white/60 text-sm mb-1">Tekanan darah terbaru</div>
                  <div className="text-white text-lg font-semibold">
                    {latest ? fmtTime(latest.waktu) : 'Belum ada data'}
                  </div>
                </div>
                {cat && (
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    cat.level === 'normal' ? 'bg-success text-white' :
                    cat.level === 'prehypertension' ? 'bg-warning text-white' :
                    cat.level === 'stage1' ? 'bg-warning text-white' :
                    cat.level === 'stage2' ? 'bg-danger text-white' :
                    'bg-danger-dark text-white'
                  }`}>
                    {cat.name}
                  </span>
                )}
              </div>

              {latest ? (
                <>
                  <div className="flex items-baseline justify-center gap-3 mb-6">
                    <div className="text-center">
                      <div className="text-7xl font-bold text-white">{latest.sistolik}</div>
                      <div className="text-xs text-white/60 mt-1">Sistolik / Diastolik</div>
                    </div>
                    <div className="text-5xl text-white/40 font-light">/</div>
                    <div className="text-center">
                      <div className="text-7xl font-bold text-white">{latest.diastolik}</div>
                      <div className="text-xs text-white/60 mt-1">mmHg</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-6 mb-6 text-white/80">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4" />
                      <span className="text-sm">{latest.nadi} bpm</span>
                    </div>
                    <div className="text-sm">Hari ini, 08.15 WIB</div>
                  </div>

                  {/* BP Zone Indicator */}
                  <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="absolute inset-0 flex">
                      <div className="flex-1 bg-success"></div>
                      <div className="flex-1 bg-warning/80"></div>
                      <div className="flex-1 bg-warning"></div>
                      <div className="flex-1 bg-danger"></div>
                    </div>
                    {/* Pointer */}
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center"
                      style={{ left: `${Math.min(100, (latest.sistolik / 200) * 100)}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <div className="w-2 h-2 bg-ink rounded-full"></div>
                    </div>
                  </div>
                  <div className="flex justify-between text-xs text-white/60 mt-2">
                    <span>Normal</span>
                    <span className="text-right">† Posisi Anda</span>
                    <span>Krisis</span>
                  </div>
                </>
              ) : (
                <div className="py-12 text-center">
                  <Empty>
                    <span className="text-white/60">
                      Belum ada pengukuran. Buat data lewat{' '}
                      <Link to="/simulator" className="text-primary underline font-semibold">
                        Simulator IoT
                      </Link>
                      .
                    </span>
                  </Empty>
                </div>
              )}
            </div>
          </div>

          {/* Adherence Card */}
          <div className="bg-white rounded-xl border border-line p-6">
            <div className="mb-6">
              <div className="text-sm text-muted mb-1">Kepatuhan obat</div>
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold text-success">Target ≥80%</div>
              </div>
            </div>

            <div className="space-y-5">
              {[
                { label: 'Minggu ini', value: adherence.mingguan },
                { label: 'Bulan ini', value: adherence.bulanan },
                { label: 'Keseluruhan', value: adherence.total }
              ].map(({ label, value }) => (
                <div key={label}>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-ink-lighter">{label}</span>
                    <span className="font-bold text-ink">{value}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all ${
                        value >= 80 ? 'bg-success' : 
                        value >= 60 ? 'bg-warning' : 
                        'bg-danger'
                      }`}
                      style={{ width: `${value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <Link
              to="/obat"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-primary border-2 border-primary px-4 py-2.5 rounded-lg font-medium transition-all"
            >
              <span>Kelola Obat</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={Activity}
            label="Total pengukuran"
            value={readings.length}
            iconBg="bg-blue-50"
            iconColor="text-primary"
          />
          <StatCard
            icon={Clock}
            label="Monitoring aktif"
            value="30 hari"
            iconBg="bg-blue-50"
            iconColor="text-primary"
          />
          <StatCard
            icon={CheckCircle2}
            label="Dosis tercatat"
            value={`${logs.length} / 60`}
            iconBg="bg-blue-50"
            iconColor="text-primary"
          />
          <StatCard
            icon={TrendingUp}
            label="Rata-rata BP / bulan"
            value={latest ? `${avgSystolic}/${avgDiastolic}` : '-'}
            iconBg="bg-blue-50"
            iconColor="text-primary"
          />
        </div>

        {/* Chart Section */}
        <div className="bg-white rounded-xl border border-line p-6">
          <div className="mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-ink mb-1">Tren kesehatan</h2>
                <p className="text-sm text-muted">
                  2 November - 1 Desember 2026
                </p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-sm rounded-lg bg-primary-50 text-primary font-medium">
                  7 hari
                </button>
                <button className="px-3 py-1.5 text-sm rounded-lg hover:bg-gray-50 text-ink-lighter">
                  14 hari
                </button>
                <button className="px-3 py-1.5 text-sm rounded-lg hover:bg-gray-50 text-ink-lighter">
                  30 hari
                </button>
              </div>
            </div>
          </div>

          <MultiParamChart readings={readings} conditions={conditions} logs={logs} />

          <p className="text-sm text-muted mt-4">
            Pilih parameter untuk melihat korelasi tidur, stres, dan jadwal obat.
          </p>
        </div>

        {/* Recent Readings */}
        <div className="bg-white rounded-xl border border-line p-6">
          <h3 className="font-bold text-ink text-lg mb-4">Pengukuran terbaru</h3>
          <div className="text-sm text-muted mb-1">Riwayat untuk kesehatan Anda</div>
          
          <div className="space-y-3 mt-4">
            {readings.slice(0, 3).map((reading) => {
              const rCat = getCategory(reading);
              return (
                <div key={reading.reading_id} className="flex items-center justify-between py-3 border-b border-line last:border-0">
                  <div>
                    <div className="font-semibold text-ink text-lg">
                      {reading.sistolik}/{reading.diastolik}
                    </div>
                    <div className="text-sm text-muted">{fmtTime(reading.waktu)}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    {rCat && (
                      <span className={`px-2.5 py-1 rounded text-xs font-medium ${
                        rCat.level === 'normal' ? 'bg-success-light text-success-dark' :
                        rCat.level === 'prehypertension' ? 'bg-warning-light text-warning-dark' :
                        rCat.level === 'stage1' ? 'bg-warning-light text-warning-dark' :
                        'bg-danger-light text-danger-dark'
                      }`}>
                        {rCat.name}
                      </span>
                    )}
                    <span className="text-sm text-muted">{reading.nadi} bpm</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-6">
            <span className="text-sm text-ink-lighter">Semua tekanan darah: mmHg</span>
          </div>

          <Link
            to="/simulator"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all shadow-sm"
          >
            <span>Buka Simulator IoT</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, iconBg, iconColor }) {
  return (
    <div className="bg-white rounded-xl border border-line p-4">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm text-muted truncate">{label}</div>
          <div className="text-xl font-bold text-ink">{value}</div>
        </div>
      </div>
    </div>
  );
}
