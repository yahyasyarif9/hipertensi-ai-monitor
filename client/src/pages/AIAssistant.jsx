import { useState, useRef, useEffect } from 'react';
import { Send, Brain, Sparkles, AlertTriangle, Lightbulb } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { sendMessage, getRecommendation } from '../services/ai.service';
import { getUserId } from '../api/client';

export default function AIAssistant() {
  const userId = getUserId();
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Halo! Saya siap membantu membaca pola tekanan darah, kepatuhan obat, dan saran gaya hidup berdasarkan riwayat kesehatan Anda. Apa yang ingin Anda tanyakan?',
      time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [recommendation, setRecommendation] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    let active = true;
    getRecommendation(userId)
      .then((rec) => {
        if (active) setRecommendation(rec);
      })
      .catch(() => {
        // Rekomendasi opsional jika data belum lengkap
      });
    return () => {
      active = false;
    };
  }, [userId]);

  const handleSend = async (customText) => {
    const text = (typeof customText === 'string' ? customText : input).trim();
    if (!text || loading) return;

    const nowTime = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const userMessage = { role: 'user', content: text, time: nowTime };

    setError('');
    setInput('');
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);

    try {
      const history = messages.slice(-10).map((m) => ({ role: m.role, content: m.content }));
      const reply = await sendMessage(text, userId, history);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: reply,
          time: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (err) {
      setError(err.message || 'Gagal menghubungi Asisten AI.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'Bagaimana tren tekanan darah saya terakhir ini?',
    'Contoh menu diet DASH sehari-hari?',
    'Apakah jadwal tidur saya memengaruhi tensi?',
    'Kapan harus segera ke dokter?',
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                ASISTEN KESEHATAN
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Asisten AI</h1>
              <p className="text-gray-600 mt-2">
                Ruang untuk bertanya, mengenali pola, dan mengambil langkah yang lebih terarah.
              </p>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-6 grid lg:grid-cols-3 gap-6">
          {/* Chat Column */}
          <div className="lg:col-span-2 flex flex-col bg-white rounded-2xl border border-line overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {/* AI Info Card */}
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Asisten HealthsPharma</h3>
                    <p className="text-sm text-gray-700 mb-2">Terhubung dengan riwayat tensi, kondisi tubuh, dan obat Anda.</p>
                    <span className="bg-green-100 text-green-700 px-2.5 py-0.5 rounded text-xs font-medium">
                      Konteks riwayat aktif
                    </span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-danger-light border border-danger rounded-xl p-4 text-sm text-danger-dark flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Chat Messages */}
              <div className="space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`flex items-start gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {msg.role === 'assistant' && (
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <Brain className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-primary-600 text-white rounded-tr-none'
                          : 'bg-gray-50 border border-line text-gray-800 rounded-tl-none prose prose-sm max-w-none'
                      }`}
                    >
                      {msg.role === 'assistant' ? (
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}
                      <div className={`text-[11px] mt-1.5 ${msg.role === 'user' ? 'text-white/70' : 'text-gray-400'}`}>
                        {msg.time}
                      </div>
                    </div>
                  </div>
                ))}

                {loading && (
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-gray-50 rounded-2xl rounded-tl-none px-5 py-3.5 border border-line text-sm text-gray-500">
                      Menyusun jawaban...
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick Questions */}
              <div className="pt-4 border-t border-line">
                <h3 className="text-xs font-semibold text-gray-600 mb-3 uppercase tracking-wide">
                  Pertanyaan Cepat
                </h3>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {quickQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSend(q)}
                      disabled={loading}
                      className="text-left px-4 py-2.5 bg-white border border-line rounded-xl hover:border-primary-300 hover:bg-primary-50 transition-all text-sm text-gray-700 font-medium disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="border-t border-line bg-white p-4">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Tulis pertanyaanmu di sini..."
                  className="flex-1 field"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => handleSend()}
                  disabled={loading || !input.trim()}
                  className="btn btn-primary px-5"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim</span>
                </button>
              </div>
            </div>
          </div>

          {/* Recommendation Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-line p-6">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb className="w-5 h-5 text-primary-600" />
                <h3 className="font-bold text-gray-900">Rekomendasi Otomatis</h3>
              </div>

              {recommendation ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-primary-50 p-3.5 text-sm">
                    <div className="text-xs text-primary-700 font-medium">Fase Data</div>
                    <div className="font-bold text-gray-900 capitalize mt-0.5">
                      {recommendation.fase_data?.fase || 'Umum'}
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-gray-700">
                    {(recommendation.rekomendasi || []).map((item, i) => (
                      <li key={i} className="p-3 rounded-lg bg-gray-50 border border-line">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  Isi data simulasi atau pengukuran agar rekomendasi personal tampil di sini.
                </p>
              )}
            </div>

            <div className="bg-warning-light border-l-4 border-warning rounded-xl p-4 text-xs text-warning-dark">
              <strong>Catatan Medis:</strong> AI membantu memahami data kesehatan, bukan pengganti diagnosis dokter.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
