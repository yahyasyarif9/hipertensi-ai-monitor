import { useState } from 'react';
import { Activity, TrendingUp, Calendar, Heart, AlertTriangle, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7');

  const bpData = {
    latest: { systolic: 150, diastolic: 95, heartRate: 78, date: 'Hari ini, 08.15 Wib' },
    category: 'Hipertensi Tk. 1',
    categoryColor: 'red'
  };

  const stats = {
    totalReadings: 60,
    monitoringDays: 30,
    dosesCompleted: 57,
    dosesTotal: 60,
    avgSystolic: 132,
    avgDiastolic: 85
  };

  const adherence = {
    weekly: 93,
    monthly: 95,
    overall: 95
  };

  // Chart data
  const chartData7 = [
    { date: '02 Nov', systolic: 145, diastolic: 88 },
    { date: '08 Nov', systolic: 142, diastolic: 86 },
    { date: '14 Nov', systolic: 148, diastolic: 90 },
    { date: '20 Nov', systolic: 144, diastolic: 87 },
    { date: '26 Nov', systolic: 146, diastolic: 89 },
    { date: '01 Des', systolic: 150, diastolic: 95 },
  ];

  // Recent readings
  const recentReadings = [
    { systolic: 150, diastolic: 95, time: 'Hari ini, 08.15', category: 'Hipertensi Tk. 1', heartRate: 78 },
    { systolic: 134, diastolic: 86, time: '30 Nov, 20.00', category: 'Prehipertensi', heartRate: 76 },
    { systolic: 128, diastolic: 82, time: '30 Nov, 08.00', category: 'Prehipertensi', heartRate: 74 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                MONITORING KESEHATAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">
                Selamat pagi. Berikut kondisi dan rutinitas kesehatan Anda hari ini.
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Selasa, 1 Desember 2026</div>
              <div className="flex items-center gap-2 mt-1">
                <Link to="#" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Mode demo
                </Link>
                <span className="text-gray-400">•</span>
                <Link to="#" className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                  Data contoh
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Alert Banner */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 rounded-lg p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-yellow-900">Tekanan darah di atas normal.</h3>
                <p className="text-sm text-yellow-800 mt-1">
                  Istirahat, ukur ulang, dan konsultasikan jika tetap tinggi.
                </p>
              </div>
            </div>

            {/* Latest BP Reading Card */}
            <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 rounded-2xl p-8 text-white">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-semibold opacity-90">Tekanan darah terbaru</h2>
                  <p className="text-sm opacity-75">{bpData.latest.date}</p>
                </div>
                <span className="bg-red-500 text-white text-xs px-3 py-1.5 rounded-full font-semibold">
                  {bpData.category}
                </span>
              </div>

              {/* BP Display */}
              <div className="bg-white rounded-2xl p-8 mb-6">
                <div className="flex items-baseline justify-center gap-4 mb-4">
                  <div className="text-7xl font-bold text-gray-900">{bpData.latest.systolic}</div>
                  <div className="text-5xl text-gray-400 font-light pb-2">/</div>
                  <div className="text-7xl font-bold text-gray-900">{bpData.latest.diastolic}</div>
                  <div className="text-base text-gray-600 font-medium self-end pb-2">mmHg</div>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-4">Sistolik / Diastolik</p>
                  
                  {/* BP Range Indicator */}
                  <div className="relative h-2 bg-gradient-to-r from-green-400 via-yellow-400 via-orange-400 to-red-500 rounded-full mb-3">
                    <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-gray-900 rounded-full border-2 border-white" style={{ left: '75%' }}></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Normal</span>
                    <span className="font-semibold text-gray-900">Posisi Anda</span>
                    <span>Krisis</span>
                  </div>
                </div>
              </div>

              {/* Heart Rate */}
              <div className="flex items-center justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-400" />
                  <span className="opacity-75">Hari ini, 08.15 Wib</span>
                </div>
                <div className="w-px h-4 bg-white/20"></div>
                <div>
                  <span className="font-semibold">{bpData.latest.heartRate} bpm</span>
                </div>
              </div>
            </div>

            {/* Adherence Card */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Kepatuhan obat</h2>
                  <p className="text-sm text-gray-600 mt-1">Target konsistensi ≥90%</p>
                </div>
                <span className="inline-flex items-center gap-1 text-green-600 text-sm font-semibold px-3 py-1.5 bg-green-50 rounded-full">
                  Target ≥90%
                </span>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <AdherenceItem label="Minggu ini" value={adherence.weekly} />
                <AdherenceItem label="Bulan ini" value={adherence.monthly} />
                <AdherenceItem label="Keseluruhan" value={adherence.overall} />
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
                value={stats.totalReadings}
                bgColor="bg-blue-50"
              />
              <StatCard
                icon={<Calendar className="w-5 h-5 text-green-600" />}
                label="Monitoring aktif"
                value={`${stats.monitoringDays} hari`}
                bgColor="bg-green-50"
              />
              <StatCard
                icon={<Heart className="w-5 h-5 text-purple-600" />}
                label="Dosis tercatat"
                value={`${stats.dosesCompleted}/${stats.dosesTotal}`}
                bgColor="bg-purple-50"
              />
              <StatCard
                icon={<TrendingUp className="w-5 h-5 text-orange-600" />}
                label="Rata-rata BP 7 hari"
                value={`${stats.avgSystolic}/${stats.avgDiastolic}`}
                bgColor="bg-orange-50"
              />
            </div>

            {/* Trend Chart */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Tren kesehatan</h2>
                  <p className="text-sm text-gray-600 mt-1">2 November – 1 Desember 2026</p>
                </div>
                
                {/* Period Filter */}
                <div className="flex items-center gap-2">
                  {['7', '14', '30'].map(days => (
                    <button
                      key={days}
                      onClick={() => setSelectedPeriod(days)}
                      className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                        selectedPeriod === days
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {days} hari
                    </button>
                  ))}
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData7}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis dataKey="date" stroke="#6B7280" style={{ fontSize: '12px' }} />
                  <YAxis stroke="#6B7280" style={{ fontSize: '12px' }} domain={[60, 180]} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="systolic" stroke="#EF4444" strokeWidth={3} name="Sistolik" dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="diastolic" stroke="#3B82F6" strokeWidth={3} name="Diastolik" dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>

              <p className="text-xs text-gray-500 mt-4">
                Pilih parameter untuk melihat korelasi tidur, stres, dan jadwal obat.
              </p>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Recent Readings */}
            <div className="bg-white rounded-2xl border border-line p-6">
              <h3 className="font-bold text-gray-900 mb-4">Pengukuran terbaru</h3>
              <p className="text-sm text-gray-600 mb-4">Riwayat untuk kesehatan Anda</p>
              
              <div className="space-y-3">
                {recentReadings.map((reading, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-2xl font-bold text-gray-900">
                        {reading.systolic}/{reading.diastolic}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                        reading.category === 'Hipertensi Tk. 1' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {reading.category}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600">
                      <div>{reading.time}</div>
                      <div className="mt-1">{reading.heartRate} bpm</div>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/simulator"
                className="mt-4 w-full btn-primary flex items-center justify-center gap-2"
              >
                Buka Simulator IoT
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Insight Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-3">Satu data, banyak insight.</h3>
              <p className="text-sm opacity-90 mb-4">
                Setelah simulasi selesai:
              </p>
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
          className="h-2 rounded-full bg-primary-600 transition-all"
          style={{ width: `${value}%` }}
        ></div>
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
