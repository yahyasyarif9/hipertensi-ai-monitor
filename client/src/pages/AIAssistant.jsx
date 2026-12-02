import { useState, useRef, useEffect } from 'react';
import { Send, Brain, Sparkles, RefreshCw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Apa yang bisa saya lakukan untuk membantu menjaga tekanan darah kawan makanan?',
      timestamp: new Date().toISOString(),
      time: '08.20'
    },
    {
      role: 'user',
      content: 'Apa yang bisa saya lakukan untuk membantu menjaga tekanan darah kawan makanan?',
      timestamp: new Date().toISOString(),
      time: '08.20'
    },
    {
      role: 'assistant',
      content: 'Mulai dari pola makan yang konsisten.\n\nPola makan DASH bisa menjadi bahan diskusi dengan dokter atau ahli gizi Anda. Coba mulai dari pilihan sederhana berikut:\n\n01 Perbanyak sayur, buah, dan biji-bijian utuh.\n\n02 Pilih sumber protein rendah lemak.\n\n03 Batasi makanan olahan dan tambahkan garam.',
      timestamp: new Date().toISOString(),
      time: '08.20'
    }
  ]);
  
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        'Berdasarkan data Anda dalam 7-28 hari dimulakan, tekanan darah cenderung stabil di kisaran 145/92 mmHg. Ini masuk kategori Hipertensi Tingkat 1. Pastikan Anda minum obat sesuai jadwal dan kurangi konsumsi garam.',
        'Saya melihat kepatuhan minum obat Anda mencapai 95% minggu ini. Ini sudah sangat bagus! Untuk hasil optimal, pertahankan konsistensi dan set reminder untuk dosis yang sering terlewat.',
        'Tips untuk menurunkan tekanan darah:\n\n01 Olahraga ringan 30 menit/hari\n\n02 Kurangi garam <2000mg/hari\n\n03 Kelola stres dengan meditasi\n\n04 Tidur cukup 7-8 jam',
        'Data Anda menunjukkan pola tidur kurang dari 7 jam beberapa hari terakhir. Kurang tidur dapat meningkatkan tekanan darah. Usahakan tidur lebih teratur untuk hasil yang lebih baik.'
      ];

      const aiMessage = {
        role: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date().toISOString(),
        time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, aiMessage]);
      setLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'Penyebab tekanan darah tinggi?',
    'Contoh menu diet DASH?',
    'Efek sampling Amlodipine?',
    'Kapan harus ke dokter?'
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                ASISTEN KESEHATAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Asisten AI</h1>
              <p className="text-gray-600 mt-2">
                Ruang untuk bertanya, mengenali pola, dan mengambil langkah yang lebih terarah.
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

      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden">
        <div className="max-w-6xl mx-auto h-full flex">
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {/* AI Info Card */}
              <div className="mb-6 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Asisten HealthsPharma</h3>
                    <p className="text-sm text-gray-700 mb-3">Konsultasi otomatis kesehatan</p>
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded font-medium">
                        Konteks riwayat aktif
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <Message key={idx} message={msg} />
                ))}

                {loading && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-5 h-5 text-white" />
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-none px-6 py-4 shadow-sm border border-line">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions */}
              <div className="mt-8">
                <h3 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                  LANJUTKAN DENGAN TOPIK BERIKUT
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => setInput(q)}
                      className="text-left px-4 py-3 bg-white border border-line rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all text-sm text-gray-700 font-medium"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-line bg-white px-6 py-6">
              <div className="max-w-4xl">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Tulis pertanyaanmu di sini..."
                    className="flex-1 field"
                    disabled={loading}
                  />
                  <button
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                    className="btn-primary px-6 flex items-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Kirim
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-3">
                  Hiasilkan membandung data pribadi sensitif.
                </p>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="w-80 border-l border-line bg-white p-6 space-y-6 overflow-y-auto">
            {/* Context Card */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-5 text-white">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                  <span className="text-lg font-bold">02</span>
                </div>
                <div>
                  <h3 className="font-bold">Fase Tren</h3>
                  <p className="text-xs opacity-75">7-28 hari dimulakan</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <div className="text-3xl font-bold">56</div>
                  <div className="text-xs opacity-75">Pengukuran</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">28 hari</div>
                  <div className="text-xs opacity-75">Periode analisis</div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span>Awal</span>
                <div className="flex-1 flex gap-1">
                  {[1,1,1,0,0].map((v, i) => (
                    <div key={i} className={`h-1 flex-1 rounded ${v ? 'bg-blue-400' : 'bg-white/20'}`}></div>
                  ))}
                </div>
                <span>Tren</span>
                <div className="flex-1 flex gap-1">
                  {[1,1,1,1,1].map((v, i) => (
                    <div key={i} className={`h-1 flex-1 rounded ${v ? 'bg-green-400' : 'bg-white/20'}`}></div>
                  ))}
                </div>
                <span>Personal</span>
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h3 className="font-bold text-gray-900 mb-4">Rekomendasi untuk Anda</h3>
              <p className="text-sm text-gray-600 mb-4">Disyahkan saat ini, 09.20 WIB</p>
              
              <div className="space-y-4">
                <RecommendationCard
                  number="01"
                  title="Tidur lebih cukup"
                  description="Rata-rata tidur Anda 5 jam. Targetkan 7-8 jam per malam dengan waktu tidur yang tetap."
                />
                <RecommendationCard
                  number="02"
                  title="Beri ruang untuk rileks"
                  description="Stres cenderung tinggi. Coba latihan napas atau meditasi 10 menit per hari."
                />
                <RecommendationCard
                  number="03"
                  title="Pertahankan rutinitas obat"
                  description="Kepatuhan obat Anda 95%. Terus konsistensi dan pastikan jadwal konsul dokter."
                />
              </div>

              <button className="mt-4 w-full flex items-center justify-center gap-2 text-primary-600 hover:text-primary-700 font-medium text-sm py-2">
                <RefreshCw className="w-4 h-4" />
                Perbarui Rekomendasi
              </button>
            </div>

            {/* Disclaimer */}
            <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-600">
                💡 Pola bukan diagnosis. Riwayat Anda berkonsultasi dengan dokter saat memutuskan langkah.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Message({ message }) {
  const isUser = message.role === 'user';
  const lines = message.content.split('\n');

  if (isUser) {
    return (
      <div className="flex items-start gap-4 justify-end">
        <div className="bg-primary-600 text-white rounded-2xl rounded-tr-none px-6 py-4 max-w-xl shadow-sm">
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
          <span className="text-xs opacity-75 mt-2 block">{message.time}</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
          <span className="text-sm font-semibold text-gray-700">Anda</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
        <Brain className="w-5 h-5 text-white" />
      </div>
      <div className="bg-white rounded-2xl rounded-tl-none px-6 py-4 max-w-xl shadow-sm border border-line">
        <div className="text-sm leading-relaxed text-gray-800 space-y-2">
          {lines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-gray-500">{message.time}</span>
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ number, title, description }) {
  return (
    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
      <div className="flex items-start gap-3">
        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-100 text-primary-600 font-bold text-xs flex-shrink-0">
          {number}
        </span>
        <div>
          <h4 className="font-semibold text-gray-900 text-sm mb-1">{title}</h4>
          <p className="text-xs text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
    </div>
  );
}
