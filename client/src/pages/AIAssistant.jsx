import { Bot, Lightbulb, MessageCircle, RefreshCw } from 'lucide-react';
import AIChat from '../components/AIChat';
import Recommendation from '../components/recommendation';

export default function AIAssistant() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-line py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-primary text-sm font-medium mb-2">ASISTEN KESEHATAN</div>
              <h1 className="text-4xl font-bold text-ink">Asisten AI</h1>
              <p className="text-muted mt-2">Ruang untuk bertanya, mengenali pola, dan mengambil langkah yang lebih terarah.</p>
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

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* AI Chat - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chat Interface */}
            <div className="bg-white rounded-xl border border-line">
              {/* Chat Header */}
              <div className="border-b border-line p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-xl font-bold text-ink">Asisten HealthsPharma</h2>
                      <button className="text-sm text-success hover:underline">Koneksi riwayat aktif</button>
                    </div>
                    <p className="text-sm text-muted">Konsultasi otomatis kesehatan</p>
                  </div>
                </div>
                
                <div className="mt-4 bg-warning-light border-l-4 border-warning rounded p-4">
                  <p className="text-sm text-warning-dark">
                    <strong>AI membantu memahami informasi, bukan mendiagnosis.</strong> Jika datamu mengenali keadaan atau ahli Gizi. Coba mulai dari bantuan medis.
                  </p>
                </div>
              </div>

              {/* Chat Component */}
              <div className="p-6">
                <AIChat />
              </div>
            </div>

            {/* Suggested Topics */}
            <div className="bg-white rounded-xl border border-line p-6">
              <h3 className="font-semibold text-ink mb-4">LANJUTKAN DENGAN TOPIK BERIKUT</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  'Penyebab tekanan darah tinggi?',
                  'Contoh menu diet DASH?',
                  'Kapan harus ke dokter?',
                  'Efek samping Amlodipine?'
                ].map((topic, idx) => (
                  <button
                    key={idx}
                    className="text-left p-4 border border-line hover:border-primary hover:bg-primary-50 rounded-lg transition-all group"
                  >
                    <span className="text-sm text-ink group-hover:text-primary">{topic}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Recommendation */}
          <div className="space-y-6">
            {/* Recommendation Card */}
            <div className="bg-ink rounded-xl p-6 text-white">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-white/60">KONTEKS REKOMENDASI</div>
                </div>
              </div>

              <Recommendation />
            </div>

            {/* Info Card */}
            <div className="bg-white rounded-xl border border-line p-6">
              <h3 className="font-semibold text-ink mb-4">Rekomendasi untuk Anda</h3>
              <p className="text-sm text-muted mb-4">Diperbaharui tiap 10, 09.20 WIB</p>

              <div className="space-y-4">
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      01
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-ink text-sm mb-1">Tidur lebih cukup</div>
                      <div className="text-xs text-muted">
                        Rata-rata tidur Anda 5 jam. Targetkan 7-8 jam per malam dengan waktu tidur yang tetap.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      02
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-ink text-sm mb-1">Beri ruang untuk rileks</div>
                      <div className="text-xs text-muted">
                        Stres cenderung tinggi. Coba latihan napas atau meditasi 10 menit per hari.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 text-white text-xs font-bold">
                      03
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-ink text-sm mb-1">Pertahankan rutinitas obat</div>
                      <div className="text-xs text-muted">
                        Kepatuhan obat Anda 95%! Terus pertahankan. Ajukan ke dokter.
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button className="mt-4 w-full flex items-center justify-center gap-2 text-primary hover:bg-primary-50 border border-primary rounded-lg px-4 py-2.5 transition-all text-sm font-medium">
                <RefreshCw className="w-4 h-4" />
                <span>Perbarui Rekomendasi</span>
              </button>
            </div>

            {/* Info Note */}
            <div className="bg-blue-50 rounded-xl p-6">
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <div className="text-sm text-ink-lighter">
                  <strong className="text-ink">Pola bukan diagnosis.</strong> Riwayat aneh bertanyaan dengan dokter.
                  Berkomunikasi dengan dokter.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
