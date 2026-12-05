import { ArrowRight, Shield, Activity, Bell, Heart, Pill, Smartphone, Brain, CheckCircle2, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 sm:space-y-8">
              {/* Small label */}
              <div className="inline-flex items-center gap-2 text-primary-600 text-xs sm:text-sm font-medium tracking-wide">
                <Activity className="w-4 h-4" strokeWidth={2.5} />
                <span className="uppercase">PEMANTAUAN HIPERTENSI BERBASIS AI</span>
              </div>

              {/* Headline */}
              <div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight sm:leading-[1.1] text-gray-900 mb-4 sm:mb-6">
                  Kesehatan terpantau.{' '}
                  <span className="text-primary-600">Hidup lebih tenang.</span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
                  Monitor tekanan darah dengan sistem cerdas, mengelola rutinitas obat, dan membangun kebiasaan sehat bersama AI.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base shadow-lg shadow-primary-600/20 transition-all hover:shadow-xl hover:shadow-primary-600/30 hover:-translate-y-0.5"
                >
                  <span>Mulai Monitoring</span>
                  <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
                </Link>
                <Link
                  to="/obat"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-primary-600 border-2 border-primary-600 px-6 sm:px-8 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base transition-all hover:shadow-lg"
                >
                  Kelola Obat
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-6 pt-4 text-xs sm:text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-primary-600 flex-shrink-0" />
                  <span>Data pribadi tetap terjaga kanan Anda.</span>
                </div>
              </div>
            </div>

            {/* Right Side - Dashboard Preview Card */}
            <div className="relative mt-6 lg:mt-0">
              <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl">
                {/* Header */}
                <div className="mb-4 sm:mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3 mb-2 sm:mb-3">
                    <span className="text-slate-400 text-xs sm:text-sm font-medium uppercase tracking-wide">
                      RINGKASAN KESEHATAN
                    </span>
                    <span className="text-slate-400 text-xs whitespace-nowrap">
                      Data demo • 01 Des 2026
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <span className="text-white text-xs sm:text-sm font-medium">Tekanan darah terbaru</span>
                    <span className="bg-red-500 text-white text-xs px-3 py-1 rounded-full font-semibold whitespace-nowrap">
                      Hipertensi Tk. 1
                    </span>
                  </div>
                </div>

                {/* BP Display */}
                <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 mb-4 sm:mb-6">
                  <div className="flex flex-col items-center justify-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className="flex items-baseline justify-center gap-1 sm:gap-3">
                      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900">150</div>
                      <div className="text-3xl sm:text-4xl md:text-5xl text-gray-400 font-light pb-1 sm:pb-2">/</div>
                      <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900">95</div>
                    </div>
                    <div className="text-xs sm:text-base text-gray-600 font-medium">mmHg</div>
                  </div>
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">Sistolik / Diastolik • 78 bpm • 08.15 WIB</p>
                    <div className="h-12 sm:h-16 flex items-end gap-0.5 sm:gap-1 justify-center">
                      {[45, 48, 52, 48, 50, 55, 52, 48, 45, 50, 53, 48, 52, 50, 55].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-primary-600/80 to-primary-200 rounded-t" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-slate-800 rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-slate-400 text-xs mb-2">Kepatuhan minum obat</div>
                    <div className="text-white text-2xl sm:text-3xl font-bold">95%</div>
                  </div>
                  <div className="bg-slate-800 rounded-lg sm:rounded-xl p-3 sm:p-4">
                    <div className="text-slate-400 text-xs mb-2">Monitoring sejak</div>
                    <div className="text-white text-2xl sm:text-3xl font-bold">30 hari</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title */}
          <div className="text-center mb-3 sm:mb-4">
            <div className="inline-block text-xs sm:text-sm font-medium text-primary-600 mb-2 sm:mb-3 uppercase tracking-wide">
              FITUR MEMBANTU KESEHATAN
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4 sm:mb-6">
            Semua yang Anda butuhkan,{' '}
            <br className="hidden md:block" />
            terhubung dalam satu tempat.
          </h2>
          <p className="text-center text-gray-600 text-base sm:text-lg mb-12 sm:mb-16 max-w-3xl mx-auto">
            Dirancang untuk memudah rutinitas harian Anda, bukan menambah kerumitan.
          </p>

          {/* 4 Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-12 sm:mb-20">
            <FeatureCard
              number="01"
              icon={<Activity className="w-6 h-6" />}
              title="Monitor Tekanan Darah"
              description="Rekam kondisi dan pembacaan tekanan darah mudah visualisasi yang real-time."
              link="/dashboard"
              linkText="Lihat Dashboard"
              color="blue"
            />
            <FeatureCard
              number="02"
              icon={<Pill className="w-6 h-6" />}
              title="Kelola Obat"
              description="Atur jadwal minum obat dan dapatkan dan laporan efek samping real."
              link="/obat"
              linkText="Kelola jadwal"
              color="green"
            />
            <FeatureCard
              number="03"
              icon={<Smartphone className="w-6 h-6" />}
              title="Simulator IoT"
              description="Kelola perangkaian dengan integrasi data real-time ke apps health Anda."
              link="/simulator"
              linkText="Coba simulator"
              color="purple"
            />
            <FeatureCard
              number="04"
              icon={<Brain className="w-6 h-6" />}
              title="Asisten AI"
              description="Pahami pola kesehatan dan dapatkan rekomendasi berbasis AI Anda."
              link="/asisten"
              linkText="Mulai konsultasi"
              color="pink"
            />
          </div>
        </div>
      </section>

      {/* Benefits Section with Illustration */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Doctor & Patient Image */}
            <div className="relative h-80 sm:h-96 lg:h-full lg:min-h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-blue-50 to-purple-100 rounded-3xl overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-8 left-8 w-24 h-24 bg-blue-200 rounded-full opacity-30 blur-2xl"></div>
                <div className="absolute bottom-8 right-8 w-32 h-32 bg-purple-200 rounded-full opacity-30 blur-2xl"></div>
                
                {/* Content */}
                <div className="relative h-full flex items-center justify-center p-6 sm:p-8">
                  <div className="text-center space-y-4">
                    <div className="inline-block">
                      <div className="w-24 h-24 sm:w-32 sm:h-32 mx-auto bg-gradient-to-br from-green-400 to-blue-600 rounded-full flex items-center justify-center shadow-xl">
                        <svg className="w-12 h-12 sm:w-16 sm:h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900">Konsultasi Medis</h3>
                      <p className="text-sm text-gray-600 mt-1">Berkonsultasi dengan dokter profesional</p>
                    </div>
                    <div className="pt-4 space-y-2">
                      <div className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                        ✓ Tersedia 24/7
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Benefits List */}
            <div>
              <div className="inline-block text-sm font-medium text-primary-600 mb-3 uppercase tracking-wide">
                LEBIH DARI SEKEDAR ANGKA
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Pahami kesehatan Anda.{' '}
                <span className="text-primary-600">Bangun kebiasaan yang baik.</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <BenefitItem icon={<CheckCircle2 />} title="Data Terstuktur" text="Riwayat dan historial lengkap." />
                <BenefitItem icon={<CheckCircle2 />} title="Notifikasi Pintar" text="Reminder tepat waktu." />
                <BenefitItem icon={<CheckCircle2 />} title="Analisis Trend" text="Kenali pola sebelum parah." />
                <BenefitItem icon={<CheckCircle2 />} title="Laporan Kesehatan" text="Siap dibawa ke medis." />
                <BenefitItem icon={<CheckCircle2 />} title="Real-time Monitoring" text="Akses kapan dan dimana saja." />
                <BenefitItem icon={<CheckCircle2 />} title="Insight Personal" text="Rekomendasi sesuai kondisi Anda." />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Steps Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="01"
              title="Pantau tekanan darah"
              description="Lihat hasil per perjalan kondisi Anda."
            />
            <StepCard
              number="02"
              title="Jaga jadwal minum obat"
              description="Catat yang telah yang diminum."
            />
            <StepCard
              number="03"
              title="Konsul pola bersama AI"
              description="Ambil langkah yang lebih terarah."
            />
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Mulai dari satu langkah baik hari ini.
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Kesehatan yang baik terukur dimulai dari pemantauan yang konsisten.
          </p>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Mulai Monitoring
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ number, icon, title, description, link, linkText, color }) {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    pink: 'bg-pink-50 text-pink-600',
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all group">
      <div className="text-sm font-bold text-gray-400 mb-4">{number}</div>
      <div className={`w-12 h-12 rounded-xl ${colorClasses[color]} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{description}</p>
      <Link to={link} className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm">
        {linkText}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

function BenefitItem({ icon, title, text }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center flex-shrink-0 mt-0.5">
        {icon}
      </div>
      <div>
        <h4 className="font-semibold text-gray-900 text-sm">{title}</h4>
        <p className="text-gray-600 text-sm">{text}</p>
      </div>
    </div>
  );
}

function StepCard({ number, title, description }) {
  return (
    <div className="text-center p-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 font-bold text-xl mb-4">
        {number}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
