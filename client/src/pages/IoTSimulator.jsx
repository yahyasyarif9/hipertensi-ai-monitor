import { useState } from 'react';
import { Smartphone, Zap, TrendingUp, TrendingDown, Activity, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IoTSimulator() {
  const [selectedPreset, setSelectedPreset] = useState('random');
  const [selectedPattern, setSelectedPattern] = useState('');
  const [selectedDays, setSelectedDays] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleGenerate = (preset) => {
    setSelectedPreset(preset);
    setLoading(true);
    
    setTimeout(() => {
      const presets = {
        'random': { systolic: Math.floor(Math.random() * (160 - 110) + 110), diastolic: Math.floor(Math.random() * (100 - 70) + 70) },
        'terkontrol': { systolic: 128, diastolic: 82 },
        'waspada': { systolic: 150, diastolic: 95 },
        'krisis': { systolic: 175, diastolic: 112 }
      };
      
      setResult({
        type: 'single',
        preset: preset,
        ...presets[preset],
        timestamp: new Date().toLocaleString('id-ID')
      });
      setLoading(false);
    }, 1000);
  };

  const handleTimeTravel = () => {
    if (!selectedDays || !selectedPattern) {
      alert('Pilih durasi dan pola data terlebih dahulu');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setResult({
        type: 'timetravel',
        days: selectedDays,
        pattern: selectedPattern,
        generated: parseInt(selectedDays),
        timestamp: new Date().toLocaleString('id-ID')
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                SIMULASI PEMANTAUAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Simulator IoT</h1>
              <p className="text-gray-600 mt-2">
                Eksplorasikan skenario dan pola kesehatan tanpa perangkat fisik.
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
        {/* Info Banner */}
        <div className="mb-6 bg-blue-50 border-l-4 border-blue-400 rounded-lg p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-blue-900">Data simulasi, bukan pembacaan medis.</h3>
            <p className="text-sm text-blue-800 mt-1">
              Hasil akan muncul di Dashboard dan digunakan Asisten AI.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Simulators */}
          <div className="lg:col-span-2 space-y-8">
            {/* Section 01 - Single Measurement */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 text-primary-600 font-bold flex-shrink-0">
                  01
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Buat satu pengukuran</h2>
                  <p className="text-gray-600">Pilih satu skenario</p>
                </div>
              </div>

              {/* Preset Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <PresetCard
                  id="random"
                  label="Data Acak"
                  range="110–160"
                  description="Rentang untuk acak"
                  color="blue"
                  icon="🎲"
                  selected={selectedPreset === 'random'}
                  onClick={() => setSelectedPreset('random')}
                />
                <PresetCard
                  id="terkontrol"
                  label="Terkontrol"
                  range="~128/82"
                  description="mmHg - preset terkontrol"
                  color="green"
                  icon="✓"
                  selected={selectedPreset === 'terkontrol'}
                  onClick={() => setSelectedPreset('terkontrol')}
                />
                <PresetCard
                  id="waspada"
                  label="Waspada"
                  range="~150/95"
                  description="mmHg - preset tinggi"
                  color="yellow"
                  icon="⚠"
                  selected={selectedPreset === 'waspada'}
                  onClick={() => setSelectedPreset('waspada')}
                />
                <PresetCard
                  id="krisis"
                  label="Krisis"
                  range="~175/112"
                  description="mmHg - preset sangat tinggi"
                  color="red"
                  icon="🚨"
                  selected={selectedPreset === 'krisis'}
                  onClick={() => setSelectedPreset('krisis')}
                />
              </div>

              <button
                onClick={() => handleGenerate(selectedPreset)}
                disabled={loading}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                <Zap className="w-5 h-5" />
                {loading ? 'Generating...' : 'Generate Pengukuran'}
              </button>

              <p className="text-xs text-gray-500 mt-3">
                Nama skenario bukan diagnosis. Kategori hasil menghilang nilai tekanan darah.
              </p>
            </div>

            {/* Section 02 - Time Travel Seeder */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-purple-100 text-purple-600 font-bold flex-shrink-0">
                  02
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Time-travel seeder</h2>
                  <p className="text-gray-600">Buat riwayat 2 pengukuran per hari untuk analisis tren.</p>
                </div>
              </div>

              {/* Warning Banner */}
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-yellow-600 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-yellow-800">
                  Data lama akan dihapus dan diganti. Konfirmasi diperlukan.
                </p>
              </div>

              {/* Pattern Selection Table */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-4">POLA DATA</h3>
                <div className="grid grid-cols-4 gap-3 mb-6">
                  <div className="text-center text-sm font-medium text-gray-600">7 HARI</div>
                  <div className="text-center text-sm font-medium text-gray-600">14 HARI</div>
                  <div className="text-center text-sm font-medium text-gray-600">30 HARI</div>
                  <div></div>
                </div>

                {/* Pattern Rows */}
                {[
                  { id: 'fluktuatif', label: 'Fluktuatif', desc: 'Naik-turun realistis', icon: <Activity className="w-4 h-4" /> },
                  { id: 'naik', label: 'Naik', desc: 'Kondisi memburuk', icon: <TrendingUp className="w-4 h-4" /> },
                  { id: 'turun', label: 'Turun', desc: 'Kondisi membaik', icon: <TrendingDown className="w-4 h-4" /> }
                ].map(pattern => (
                  <div key={pattern.id} className="grid grid-cols-4 gap-3 mb-3">
                    {['7', '14', '30'].map(days => (
                      <button
                        key={`${pattern.id}-${days}`}
                        onClick={() => {
                          setSelectedPattern(pattern.id);
                          setSelectedDays(days);
                        }}
                        className={`p-3 rounded-lg border-2 text-center transition-all ${
                          selectedPattern === pattern.id && selectedDays === days
                            ? 'border-primary-600 bg-primary-50'
                            : 'border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="font-semibold text-sm text-gray-900">{days} data</div>
                      </button>
                    ))}
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      {pattern.icon}
                      <div>
                        <div className="font-medium">{pattern.label}</div>
                        <div className="text-xs text-gray-500">{pattern.desc}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-sm text-gray-600 mb-4">
                Pilih durasi dan pola yang diinginkan untuk membuat riwayat.
              </p>

              <button
                onClick={handleTimeTravel}
                disabled={loading || !selectedDays || !selectedPattern}
                className="btn-primary w-full flex items-center justify-center gap-2 py-4"
              >
                <Activity className="w-5 h-5" />
                {loading ? 'Generating...' : 'Generate Pengukuran'}
              </button>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Result Display */}
            {result?.type === 'single' ? (
              <div className="bg-white rounded-2xl border border-line p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900">SIMULASI BERHASIL</h3>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-600 mb-3">Riwayat siap dianalisis.</h4>
                  
                  <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 mb-4">
                    <div className="text-center mb-4">
                      <div className="flex items-baseline justify-center gap-2 mb-2">
                        <span className="text-5xl font-bold text-gray-900">{result.systolic}</span>
                        <span className="text-3xl text-gray-400">/</span>
                        <span className="text-5xl font-bold text-gray-900">{result.diastolic}</span>
                      </div>
                      <p className="text-sm text-gray-600">Pengukuran berhasil dibuat</p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total alert:</span>
                      <span className="font-semibold">6 alert</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rincian alert:</span>
                      <span className="font-semibold">5 waspada - 1 krisis</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Rata-rata sistolik:</span>
                      <span className="font-semibold">132 mmHg</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  Lihat Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <p className="text-xs text-gray-500 mt-3 text-center">Lihat respons JSON</p>
              </div>
            ) : result?.type === 'timetravel' ? (
              <div className="bg-white rounded-2xl border border-line p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  <h3 className="font-bold text-gray-900">SIMULASI BERHASIL</h3>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-xl p-6 mb-4">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-gray-900 mb-2">{result.generated}</div>
                    <p className="text-sm text-gray-600">Pengukuran berhasil dibuat</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Pola:</span>
                    <span className="font-semibold capitalize">{result.pattern}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Periode analisis:</span>
                    <span className="font-semibold">{result.days} hari dimulakan</span>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  Lihat Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : null}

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

function PresetCard({ id, label, range, description, color, icon, selected, onClick }) {
  const colorClasses = {
    blue: 'border-blue-300 bg-blue-50 hover:bg-blue-100',
    green: 'border-green-300 bg-green-50 hover:bg-green-100',
    yellow: 'border-yellow-300 bg-yellow-50 hover:bg-yellow-100',
    red: 'border-red-300 bg-red-50 hover:bg-red-100'
  };

  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border-2 transition-all text-center ${
        selected 
          ? 'border-primary-600 bg-primary-50' 
          : `${colorClasses[color]} border-transparent`
      }`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-semibold text-gray-900 text-sm mb-1">{label}</div>
      <div className="font-bold text-gray-900">{range}</div>
      <div className="text-xs text-gray-600 mt-1">{description}</div>
    </button>
  );
}
