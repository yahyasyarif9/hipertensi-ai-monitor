import { ArrowRight, Shield, Activity, Bell, TrendingUp, FileText, Smartphone, Heart, Pill, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-primary font-medium text-sm">
                <Activity className="w-4 h-4" />
                <span>PEMANTAUAN HIPERTENSI BERBASIS AI</span>
              </div>

              <h1 className="text-5xl md:text-6xl font-bold text-ink leading-tight">
                Kesehatan terpantau.{' '}
                <span className="text-primary">Hidup lebih tenang.</span>
              </h1>

              <p className="text-lg text-ink-lighter leading-relaxed">
                Monitor tekanan darah dengan sistem cerdas, mengelola rutinitas obat, dan membangun kebiasaan sehat bersama AI.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-medium transition-all shadow-sm hover:shadow"
                >
                  <span>Mulai Monitoring</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/obat"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-primary border-2 border-primary px-6 py-3 rounded-lg font-medium transition-all"
                >
                  Kelola Obat
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-6 pt-4 text-sm text-ink-lighter">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-success" />
                  <span>Data aman, siap pakai kondisi Anda</span>
                </div>
              </div>
            </div>

            {/* Right Side - Dashboard Preview Card */}
            <div className="relative">
              <div className="bg-ink rounded-2xl p-6 shadow-2xl">
                <div className="bg-white/5 rounded-lg p-4 mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white/60 text-sm">RINGKASAN KESEHATAN</span>
                    <span className="text-white/60 text-xs">Hari Jum'at • 01 Des 2026</span>
                  </div>
                  
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white text-sm">Tekanan darah terbaru</span>
                    <span className="bg-danger text-white text-xs px-2 py-1 rounded">Hipertensi Tk. 1</span>
                  </div>
                </div>

                {/* BP Display */}
                <div className="bg-white rounded-xl p-6">
                  <div className="flex items-baseline justify-center gap-3 mb-4">
                    <div>
                      <div className="text-6xl font-bold text-ink">150</div>
                      <div className="text-xs text-muted text-center">Sistolik / Diastolik</div>
                    </div>
                    <div className="text-4xl text-ink-lighter font-light">/</div>
                    <div>
                      <div className="text-6xl font-bold text-ink">95</div>
                      <div className="text-xs text-muted">mmHg</div>
                    </div>
                  </div>

                  <div className="text-sm text-center text-muted mb-4">
                    Sistolik / Diastolik • 78 bpm • 30 11, 00:15 WIB
                  </div>

                  {/* Mini Chart */}
                  <div className="h-24 flex items-end gap-1">
                    {[85, 82, 88, 90, 87, 92, 95, 90, 93, 95].map((val, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-primary/80 to-primary/20 rounded-t"
                        style={{ height: `${(val / 95) * 100}%` }}
                      />
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-white/60 text-xs mb-1">Kepatuhan minum obat</div>
                    <div className="text-white text-2xl font-bold">95%</div>
                  </div>
                  <div className="bg-white/10 rounded-lg p-3">
                    <div className="text-white/60 text-xs mb-1">Monitoring yang terprogram</div>
                    <div className="text-white text-2xl font-bold">30 hari</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 border-b border-line">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-ink">100% Data Aman</div>
                <div className="text-sm text-muted">Privasi Anda terjaga</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-ink">Monitoring Real-time</div>
                <div className="text-sm text-muted">Pantau kesehatan setiap saat</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-semibold text-ink">Reminder Otomatis</div>
                <div className="text-sm text-muted">Jangan lewatkan obat Anda</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-primary font-medium text-sm mb-2">TAPI BAGAIMANA KESEHATAN</div>
            <h2 className="text-4xl font-bold text-ink mb-4">
              Semua yang Anda butuhkan, terhubung dalam satu tempat.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.title}
                to={service.link}
                className="group bg-white border border-line hover:border-primary rounded-xl p-6 transition-all hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-blue-50 group-hover:bg-primary rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="text-sm text-primary mb-2 font-medium">{service.id}</div>
                <h3 className="font-semibold text-ink text-lg mb-2">{service.title}</h3>
                <p className="text-sm text-muted mb-4">{service.description}</p>
                <div className="flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  <span>{service.cta}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-primary font-medium text-sm mb-2">LEBIH DARI SEKADAR ANGKA</div>
            <h2 className="text-4xl font-bold text-ink mb-4">
              Pahami kesehatan Anda. Bangun kebiasaan yang baik.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Left: Illustration */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="w-24 h-24 text-success" />
                </div>
                <div className="text-2xl font-bold text-ink mb-2">Kesehatan Optimal</div>
                <div className="text-muted">Pantau, analisis, perbaiki</div>
              </div>
            </div>

            {/* Right: Features List */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-ink mb-6">Fitur-fitur unggulan:</h3>
              {FEATURES_LIST.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <div className="font-semibold text-ink mb-1">{feature.title}</div>
                    <div className="text-sm text-muted">{feature.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Three Steps */}
          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div key={step.number} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.number}
                </div>
                <h4 className="font-semibold text-ink mb-2">{step.title}</h4>
                <p className="text-sm text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-ink">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Mulai dari satu langkah baik hari ini.
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Kesehatan yang baik berawal dari rutinitas kecil yang konsisten.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-primary hover:bg-primary-light text-white px-8 py-4 rounded-lg font-medium text-lg transition-all shadow-lg hover:shadow-xl"
          >
            <span>Mulai Monitoring</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

const SERVICES = [
  {
    id: '01',
    icon: Activity,
    title: 'Monitor Tekanan Darah',
    description: 'Riwayat lengkap dan pembacaan reksaman darah secara visual. Mudah untuk track.',
    cta: 'Lihat Dashboard',
    link: '/dashboard',
  },
  {
    id: '02',
    icon: Pill,
    title: 'Kelola Obat',
    description: 'Atur jadwal, catat obat yang digunakan, dan laporkan efek samping jika terjadi.',
    cta: 'Kelola jadwal',
    link: '/obat',
  },
  {
    id: '03',
    icon: Smartphone,
    title: 'Simulator IoT',
    description: 'Hubungi pemantauan dengan simulator atau generate data yang kamu butuhkan.',
    cta: 'Coba simulasi',
    link: '/simulator',
  },
  {
    id: '04',
    icon: Heart,
    title: 'Asisten AI',
    description: 'Pahami pola kesehatan dan dapatkan saran rekomendasi berbasis AI yang personal.',
    cta: 'Mulai konsultasi',
    link: '/asisten',
  },
];

const FEATURES_LIST = [
  {
    title: 'Data Terenkripsi',
    description: 'Kesehatan data kesehatan prioritas.',
  },
  {
    title: 'Analisis Trend',
    description: 'Aliran kualitas untuk data standar.',
  },
  {
    title: 'Real-time Monitoring',
    description: 'Akses riwayat kapan Anda.',
  },
  {
    title: 'Notifikasi Pintar',
    description: 'Pengingat otomatis untuk jadwal obat.',
  },
  {
    title: 'Laporan Kesehatan',
    description: 'Riwayat lengkap untuk check-up dokter.',
  },
  {
    title: 'Insight Personal',
    description: 'Rekomendasi saran mengenai konsultasi kehidupan.',
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Pantau tekanan darah',
    description: 'Lihat dan aku pantauan kondisi hasil.',
  },
  {
    number: '02',
    title: 'Jaga jadwal minum obat',
    description: 'Catat intake jenis yang dikonsumsi.',
  },
  {
    number: '03',
    title: 'Konsul pola bersama AI',
    description: 'Ambil langkah yang lebih baik secara.',
  },
];
