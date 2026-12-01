import { useState } from 'react';
import { Activity, Zap, AlertTriangle, CheckCircle2, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IoTSimulator() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const handleSimulate = async (skenario = 'acak') => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `${API_BASE}/api/iot/simulate?user_id=1&skenario=${skenario}`,
        { method: 'POST' }
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Simulasi gagal');
      }
      
      const data = await response.json();
      setResult({ type: 'simulate', data });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSeed = async (days, pattern = 'fluktuatif') => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch(
        `${API_BASE}/api/iot/seed?user_id=1&days=${days}&pattern=${pattern}`,
        { method: 'POST' }
      );
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Seeder gagal');
      }
      
      const data = await response.json();
      setResult({ type: 'seed', data });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-line py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-primary text-sm font-medium mb-2">SIMULASI PEMANTAUAN</div>
              <h1 className="text-4xl font-bold text-ink">Simulator IoT</h1>
              <p className="text-muted mt-2">Eksplorasi skenario dan pola kesehatan tanpa perangkat fisik.</p>
            </div>
            <div className="text-sm text-ink-lighter">
              <span>Selasa, 1 Desember 2026</span>
              <div className="mt-1 flex gap-2">
                <button className="text-primary hover:underline">Mode demo</button>
                <span className="text-muted">•</span>
                <button className="text-primary hover:underline">Data contoh</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-6">
        {/* Info Banner */}
        <div className="bg-primary-50 border-l-4 border-primary rounded-lg p-4 flex items-start gap-3">
          <Activity className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div className="text-sm text-ink-lighter">
            <strong className="text-ink">Data simulasi, bukan pembacaan medis.</strong> Hasil akan muncul di Dashboard dan digunakan Asisten AI.
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Single Simulation */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl border border-line p-6">
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-2xl font-bold text-ink">01 Buat satu pengukuran</h2>
                  <span className="text-sm text-muted">Pilih satu skenario</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {/* Data Acak */}
                <button
                  onClick={() => handleSimulate('acak')}
                  disabled={loading}
                  className="relative group border-2 border-primary/20 hover:border-primary rounded-xl p-6 transition-all disabled:opacity-50 hover:shadow-lg"
                >
                  <input type="radio" name="scenario" className="absolute top-4 right-4" />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-ink">Data Acak</div>
                      <div className="text-xs text-muted">110-160</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted text-left">Rentang untuk acak</p>
                </button>

                {/* Terkontrol */}
                <button
                  onClick={() => handleSimulate('terkontrol')}
                  disabled={loading}
                  className="relative group border-2 border-line hover:border-success rounded-xl p-6 transition-all disabled:opacity-50 hover:shadow-lg"
                >
                  <input type="radio" name="scenario" className="absolute top-4 right-4" />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-success-light rounded-lg flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-success" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-ink">Terkontrol</div>
                      <div className="text-xs text-muted">~128/82</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted text-left">mmHg • preset terkontrol</p>
                </button>

                {/* Waspada */}
                <button
                  onClick={() => handleSimulate('waspada')}
                  disabled={loading}
                  className="relative group border-2 border-line hover:border-warning rounded-xl p-6 transition-all disabled:opacity-50 hover:shadow-lg"
                >
                  <input type="radio" name="scenario" className="absolute top-4 right-4" />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-warning-light rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-warning" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-ink">Waspada</div>
                      <div className="text-xs text-muted">~150/95</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted text-left">mmHg • preset tinggi</p>
                </button>

                {/* Krisis */}
                <button
                  onClick={() => handleSimulate('krisis')}
                  disabled={loading}
                  className="relative group border-2 border-line hover:border-danger rounded-xl p-6 transition-all disabled:opacity-50 hover:shadow-lg"
                >
                  <input type="radio" name="scenario" className="absolute top-4 right-4" />
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-danger-light rounded-lg flex items-center justify-center">
                      <Activity className="w-5 h-5 text-danger" />
                    </div>
                    <div className="text-left">
                      <div className="font-semibold text-ink">Krisis</div>
                      <div className="text-xs text-muted">~175/112</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted text-left">mmHg • preset sangat tinggi</p>
                </button>
              </div>

              <button
                onClick={() => handleSimulate('acak')}
                disabled={loading}
                className="mt-6 w-full bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Activity className="w-5 h-5" />
                    <span>Generate Pengukuran</span>
                  </>
                )}
              </button>

              <p className="text-xs text-muted mt-3">
                Nama skenario bukan diagnosis. Kategori hasil menghitung nilai tekanan darah.
              </p>
            </div>

            {/* Time-travel Seeder */}
            <div className="bg-white rounded-xl border border-line p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-ink mb-2">02 Time-travel seeder</h2>
                <p className="text-sm text-muted">Buat riwayat 2 pengukuran per hari untuk analisis tren.</p>
              </div>

              <div className="bg-warning-light border-l-4 border-warning rounded p-4 mb-6 flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                <div className="text-sm text-warning-dark">
                  <strong>Data lama akan dihapus dan diganti.</strong> Konfirmasi diperlukan.
                </div>
              </div>

              <div className="space-y-6">
                {/* Pola Data */}
                <div>
                  <div className="text-sm font-semibold text-ink mb-3">POLA DATA</div>
                  <div className="space-y-2">
                    {[
                      { pattern: 'fluktuatif', label: 'Fluktuatif', desc: 'Naik-turun seperti realita', days: [7, 14, 30] },
                      { pattern: 'naik', label: 'Naik', desc: 'Kondisi memburuk', days: [7, 14, 30] },
                      { pattern: 'turun', label: 'Turun', desc: 'Kondisi membaik', days: [7, 14, 30] }
                    ].map((item) => (
                      <div key={item.pattern}>
                        <div className="font-medium text-ink mb-2 flex items-center gap-2">
                          <span>{item.label}</span>
                          <span className="text-xs text-muted">{item.desc}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 ml-4">
                          {item.days.map((days) => (
                            <button
                              key={days}
                              onClick={() => handleSeed(days, item.pattern)}
                              disabled={loading}
                              className="text-sm border border-line hover:border-primary hover:bg-primary-50 hover:text-primary rounded-lg px-3 py-2 transition-all disabled:opacity-50"
                            >
                              {days} hari
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 text-center border-t border-line pt-6">
                  <div>
                    <div className="text-sm text-muted mb-1">7 HARI</div>
                    <div className="text-2xl font-bold text-ink">14 data</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted mb-1">14 HARI</div>
                    <div className="text-2xl font-bold text-ink">28 data</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted mb-1">30 HARI</div>
                    <div className="text-2xl font-bold text-ink">60 data</div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-muted mt-4">
                Pilih durasi dan pola yang dinginkan untuk membuat riwayat.
              </p>
            </div>
          </div>

          {/* Result Panel */}
          <div className="space-y-6">
            {loading && (
              <div className="bg-white rounded-xl border border-line p-6">
                <div className="flex items-center gap-3 text-primary">
                  <div className="w-6 h-6 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                  <span className="font-medium">Menghitung...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-danger-light border border-danger rounded-xl p-6">
                <div className="font-semibold text-danger mb-2">Error</div>
                <div className="text-sm text-danger-dark">{error}</div>
              </div>
            )}

            {result && result.type === 'simulate' && (
              <div className="bg-white rounded-xl border border-line p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div className="font-semibold text-ink">SIMULASI BERHASIL</div>
                </div>

                <div className="bg-green-50 rounded-lg p-6 mb-4">
                  <div className="text-center mb-4">
                    <div className="text-sm text-muted mb-2">Riwayat siap dianalisis.</div>
                    <div className="text-5xl font-bold text-ink mb-1">
                      {result.data.reading?.sistolik}/{result.data.reading?.diastolik}
                    </div>
                    <div className="text-sm text-muted">Pengukuran berhasil dibuat</div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Total alert:</span>
                      <span className="font-semibold text-ink">{result.data.total_alerts || 0} alert</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Rincian alert:</span>
                      <span className="font-semibold text-ink">
                        {result.data.alert_breakdown ? 
                          `${result.data.alert_breakdown.waspada || 0} waspada • ${result.data.alert_breakdown.krisis || 0} krisis` :
                          '-'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Rata-rata sistolik:</span>
                      <span className="font-semibold text-ink">{result.data.rata_sistolik || '-'} mmHg</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all"
                >
                  <TrendingUp className="w-5 h-5" />
                  <span>Lihat Dashboard</span>
                </Link>

                <details className="mt-4">
                  <summary className="text-xs text-primary cursor-pointer hover:underline">Lihat respons JSON</summary>
                  <pre className="mt-2 text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </details>
              </div>
            )}

            {result && result.type === 'seed' && (
              <div className="bg-white rounded-xl border border-line p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div className="font-semibold text-ink">SEEDER BERHASIL</div>
                </div>

                <div className="bg-green-50 rounded-lg p-6 mb-4">
                  <div className="text-center mb-4">
                    <div className="text-5xl font-bold text-ink mb-1">
                      {result.data.total_readings || 0}
                    </div>
                    <div className="text-sm text-muted">Pengukuran berhasil dibuat</div>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">Total alert:</span>
                      <span className="font-semibold text-ink">{result.data.total_alerts || 0} alert</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Rincian alert:</span>
                      <span className="font-semibold text-ink">
                        {result.data.alert_breakdown ? 
                          `${result.data.alert_breakdown.waspada || 0} waspada • ${result.data.alert_breakdown.krisis || 0} krisis` :
                          '-'
                        }
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">Rata-rata sistolik:</span>
                      <span className="font-semibold text-ink">{result.data.rata_sistolik || '-'} mmHg</span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/dashboard"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all"
                >
                  <TrendingUp className="w-5 h-5" />
                  <span>Lihat Dashboard</span>
                </Link>

                <details className="mt-4">
                  <summary className="text-xs text-primary cursor-pointer hover:underline">Lihat respons JSON</summary>
                  <pre className="mt-2 text-xs bg-gray-50 p-3 rounded overflow-x-auto">
                    {JSON.stringify(result.data, null, 2)}
                  </pre>
                </details>
              </div>
            )}

            {/* Info Panel */}
            <div className="bg-ink rounded-xl p-6 text-white">
              <h3 className="font-bold mb-4">Satu data, banyak insight.</h3>
              <p className="text-white/80 text-sm mb-4">
                Setelah simulasi selesai:
              </p>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center font-bold text-xs">
                    01
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Dashboard</div>
                    <div className="text-white/70 text-xs">Lihat angka, kategori, dan grafik terbaru.</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center font-bold text-xs">
                    02
                  </div>
                  <div>
                    <div className="font-semibold mb-1">Asisten AI</div>
                    <div className="text-white/70 text-xs">Gunakan riwayat sebagai konteks rekomendasi.</div>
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
