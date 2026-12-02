import { useState } from 'react';
import { Pill, Plus, Clock, CheckCircle2, AlertCircle, Trash2, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Medications() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEffectForm, setShowEffectForm] = useState(false);

  const todaySchedule = [
    { 
      id: 1, 
      time: '08.00', 
      name: 'Amlodipine', 
      dose: '5 mg - 1 tablet',
      taken: true,
      takenTime: '09.02 WIB'
    },
    { 
      id: 2, 
      time: '20.00', 
      name: 'Candesartan', 
      dose: '8 mg - 1 tablet',
      taken: false
    },
  ];

  const myMedications = [
    { id: 1, name: 'Amlodipine', dose: '5 mg - Setiap hari', time: '08.00 WIB' },
    { id: 2, name: 'Candesartan', dose: '8 mg - Setiap hari', time: '20.00 WIB' },
  ];

  const sideEffectsHistory = [
    { 
      id: 1, 
      medication: 'Amlodipine (5 mg)', 
      date: '28 Nov 2026, 09.10',
      effect: '"Pusing setelah menjadi manusia."',
      severity: 'Ringan',
      severityColor: 'yellow'
    },
    {
      id: 2,
      medication: 'Candesartan (8 mg)',
      date: '24 Nov 2026, 20.45', 
      effect: '"Muncul tekanan 30 menit serta minum obat."',
      severity: 'Sedang',
      severityColor: 'orange'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                RUTINITAS OBAT
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Kelola Obat</h1>
              <p className="text-gray-600 mt-2">
                Jadwal yang jelas membantu Anda menjaga konsistensi setiap hari.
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
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Schedule */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-gray-900">Jadwal hari ini</h2>
                <span className="text-sm text-gray-600">
                  1 dari 2 dosis diminum • Selasa, 1 Desember
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-6">Ketuk kartu untuk menandai sudah diminum.</p>

              <div className="space-y-3">
                {todaySchedule.map(med => (
                  <TodayMedicationCard key={med.id} medication={med} />
                ))}
              </div>
            </div>

            {/* My Medications List */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Obat saya</h2>
                  <p className="text-sm text-gray-600 mt-1">2 obat aktif</p>
                </div>
              </div>

              <div className="space-y-3">
                {myMedications.map(med => (
                  <div key={med.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Pill className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{med.name}</h3>
                        <p className="text-sm text-gray-600">{med.dose}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="flex items-center gap-2 text-sm text-gray-700">
                          <Clock className="w-4 h-4" />
                          {med.time}
                        </div>
                      </div>
                      <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-4">
                Jangan menghapus dosis atau mengubah dosis tanpa arahan dokter.
              </p>
            </div>

            {/* Report Side Effect Form */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Laporkan efek samping</h2>
              <p className="text-sm text-gray-600 mb-6">
                Catat keluhan agar mudah dibahas saat konsultasi.
              </p>

              <form className="space-y-4">
                <div>
                  <label className="label">Obat yang dikonsumsi *</label>
                  <select className="field">
                    <option>Pilih obat</option>
                    <option>Amlodipine</option>
                    <option>Candesartan</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Gejala *</label>
                    <input 
                      type="text" 
                      placeholder="Contoh: Pusing, batuk kering"
                      className="field"
                    />
                  </div>
                  <div>
                    <label className="label">Tingkat keparahan *</label>
                    <select className="field">
                      <option>Pilih tingkat keparahan</option>
                      <option>Ringan</option>
                      <option>Sedang</option>
                      <option>Berat</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="label">Catatan (opsional)</label>
                  <textarea 
                    className="field" 
                    rows="3"
                    placeholder="Kapan dan bagaimana keluhan muncul?"
                  ></textarea>
                </div>

                <div className="flex items-center gap-3">
                  <button type="submit" className="btn-primary flex-1">
                    Simpan Laporan
                  </button>
                </div>
              </form>

              <p className="text-xs text-gray-500 mt-4">
                Keluhan berat? Segera set bantuan medis.
              </p>
            </div>

            {/* Side Effects History */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Riwayat efek samping</h2>

              <div className="space-y-3">
                {sideEffectsHistory.map(effect => (
                  <SideEffectCard key={effect.id} effect={effect} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Add Medication Form */}
            <div className="bg-white rounded-2xl border border-line p-6">
              <h3 className="font-bold text-gray-900 mb-4">Tambah jadwal obat</h3>
              <p className="text-sm text-gray-600 mb-6">
                Sesuaikan dengan resep dokter Anda.
              </p>

              <form className="space-y-4">
                <div>
                  <label className="label">Nama obat *</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: Amlodipine"
                    className="field"
                  />
                </div>

                <div>
                  <label className="label">Dosis *</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: 5 mg"
                    className="field"
                  />
                </div>

                <div>
                  <label className="label">Jam minum *</label>
                  <input 
                    type="time" 
                    className="field"
                    defaultValue="08:00"
                  />
                </div>

                <div className="pt-2">
                  <button className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                    <Plus className="w-4 h-4" />
                    Tambah jam lain
                  </button>
                  <p className="text-xs text-gray-500 mt-2">
                    Minimum satu jam  minum. Anda bisa tambah lebih bila perlu.
                  </p>
                </div>

                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" />
                  Simpan Jadwal
                </button>
              </form>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-4">Kepatuhan minggu ini</h3>
              <div className="text-5xl font-bold mb-2">93%</div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div className="bg-white h-2 rounded-full" style={{ width: '93%' }}></div>
              </div>
              <div className="text-sm opacity-90">
                <p className="mb-2">Konsistensi yang bagus!</p>
                <p>Teruskan rutinitas untuk hasil terbaik.</p>
              </div>
            </div>

            {/* Tips Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-blue-900 mb-2">Tips Aman</h3>
                  <ul className="text-sm text-blue-800 space-y-2">
                    <li>• Simpan di tempat sejuk dan kering</li>
                    <li>• Jangan berbagi dengan orang lain</li>
                    <li>• Periksa tanggal kedaluwarsa</li>
                    <li>• Konsultasi untuk ubah dosis</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function TodayMedicationCard({ medication }) {
  const { time, name, dose, taken, takenTime } = medication;

  return (
    <div className={`p-5 rounded-xl border-2 transition-all cursor-pointer ${
      taken
        ? 'bg-green-50 border-green-300'
        : 'bg-white border-gray-200 hover:border-primary-300'
    }`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
            taken ? 'bg-green-500' : 'bg-gray-100'
          }`}>
            {taken ? (
              <CheckCircle2 className="w-6 h-6 text-white" />
            ) : (
              <Pill className="w-6 h-6 text-gray-400" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="font-bold text-gray-900 text-lg">{time}</span>
              <span className="text-sm text-gray-600">WIB - Hari ini</span>
            </div>
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <p className="text-sm text-gray-600">{dose}</p>
          </div>
        </div>
        
        {taken ? (
          <div className="text-right">
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full">
              ✓ Tepat Waktu
            </span>
            <p className="text-xs text-gray-600 mt-1">Sudah diminum pukul {takenTime}</p>
          </div>
        ) : (
          <span className="inline-flex items-center gap-1 text-sm font-medium text-gray-600 bg-gray-100 px-3 py-1.5 rounded-lg">
            Belum Minum
          </span>
        )}
      </div>
    </div>
  );
}

function SideEffectCard({ effect }) {
  const severityColors = {
    yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100 text-yellow-700' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700' },
    red: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700' }
  };

  const colors = severityColors[effect.severityColor];

  return (
    <div className={`p-5 rounded-xl border ${colors.bg} ${colors.border}`}>
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-gray-900">{effect.medication}</h4>
          <p className="text-xs text-gray-600 mt-1">{effect.date}</p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${colors.badge}`}>
          {effect.severity}
        </span>
      </div>
      <p className="text-sm text-gray-700 italic">{effect.effect}</p>
    </div>
  );
}
