import { useState } from 'react';
import { Pill, Plus, Clock, CheckCircle2, AlertCircle, Trash2, X } from 'lucide-react';
import { api } from '../api/client';
import { Empty, ErrorBox, Loading, fmtTime } from '../components/ui';
import { STATUS_LABEL, normalizeStatus } from '../lib/bp';
import { useFetch } from '../lib/useFetch';

const STATUS_STYLE = {
  tepat: 'bg-success-light text-success-dark',
  terlambat: 'bg-warning-light text-warning-dark',
  terlewat: 'bg-danger-light text-danger-dark',
};

const load = () =>
  Promise.all([api.meds(), api.medsToday(), api.sideEffects(), api.adherence()]).then(
    ([meds, today, effects, adherence]) => ({ meds, today, effects, adherence })
  );

export default function Medications() {
  const { data, loading, error, reload } = useFetch(load, []);
  const [busy, setBusy] = useState(null);
  const [notice, setNotice] = useState(null);

  const run = async (key, fn, okMsg) => {
    setBusy(key);
    setNotice(null);
    try {
      await fn();
      setNotice({ ok: true, text: okMsg });
      await reload();
      return true;
    } catch (e) {
      setNotice({ ok: false, text: e.message });
      return false;
    } finally {
      setBusy(null);
    }
  };

  if (loading && !data) return <Loading />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  const { meds, today, effects, adherence } = data;
  const takenToday = today.filter((t) => t.status === 'tepat' || t.status === 'terlambat').length;
  const weeklyPct = adherence?.mingguan ?? 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="bg-white border-b border-line">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-sm font-medium text-primary-600 mb-2 uppercase tracking-wide">
                RUTINITAS OBAT
              </div>
              <h1 className="text-4xl font-bold text-gray-900">Kelola Obat</h1>
              <p className="text-gray-600 mt-2">
                Jadwal yang jelas membantu Anda menjaga konsistensi setiap hari.
              </p>
            </div>
            <div className="text-sm text-gray-600">
              {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {notice && (
          <div
            role="status"
            className={`rounded-xl px-5 py-4 text-sm font-medium border ${
              notice.ok
                ? 'bg-success-light text-success-dark border-success'
                : 'bg-danger-light text-danger-dark border-danger'
            }`}
          >
            <div className="flex items-center gap-2">
              {notice.ok ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              <span>{notice.text}</span>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Schedule */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h2 className="text-xl font-bold text-gray-900">Jadwal hari ini</h2>
                <span className="text-sm text-gray-600">
                  {takenToday} dari {today.length} dosis diminum
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-6">Tandai obat yang sudah diminum hari ini.</p>

              {today.length === 0 ? (
                <Empty>Belum ada jadwal. Tambahkan obat pertama di samping.</Empty>
              ) : (
                <div className="space-y-3">
                  {today.map((t) => {
                    const st = normalizeStatus(t.status);
                    return (
                      <div
                        key={t.schedule_id}
                        className={`p-5 rounded-xl border-2 transition-all ${
                          st === 'tepat'
                            ? 'bg-green-50 border-green-300'
                            : 'bg-white border-gray-200 hover:border-primary-300'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <div
                              className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                                st === 'tepat' ? 'bg-green-500' : 'bg-gray-100'
                              }`}
                            >
                              {st === 'tepat' ? (
                                <CheckCircle2 className="w-6 h-6 text-white" />
                              ) : (
                                <Pill className="w-6 h-6 text-gray-500" />
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-3 mb-1">
                                <span className="font-bold text-gray-900 text-lg">{t.jam_minum}</span>
                                <span className="text-sm text-gray-600">WIB - Hari ini</span>
                              </div>
                              <h3 className="font-semibold text-gray-900">{t.nama_obat}</h3>
                              <p className="text-sm text-gray-600">{t.dosis}</p>
                            </div>
                          </div>

                          {st ? (
                            <span className={`inline-flex items-center gap-1 text-sm font-semibold px-3 py-1 rounded-full ${STATUS_STYLE[st]}`}>
                              {STATUS_LABEL[st]}
                            </span>
                          ) : (
                            <button
                              type="button"
                              disabled={busy === `dose-${t.schedule_id}`}
                              onClick={() =>
                                run(
                                  `dose-${t.schedule_id}`,
                                  () => api.logDose(t.schedule_id),
                                  `${t.nama_obat} tercatat sudah diminum.`
                                )
                              }
                              className="btn btn-primary"
                            >
                              {busy === `dose-${t.schedule_id}` ? 'Menyimpan...' : 'Tandai Sudah Minum'}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* My Medications List */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Obat saya</h2>
                  <p className="text-sm text-gray-600 mt-1">{meds.length} obat aktif</p>
                </div>
              </div>

              {meds.length === 0 ? (
                <Empty>Belum ada obat.</Empty>
              ) : (
                <div className="space-y-3">
                  {meds.map((m) => (
                    <div key={m.med_id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border border-gray-200">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                          <Pill className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{m.nama_obat}</h3>
                          <p className="text-sm text-gray-600">{m.dosis} • Setiap hari</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {m.schedules && m.schedules.length > 0 && (
                          <div className="flex items-center gap-2 text-sm text-gray-700">
                            <Clock className="w-4 h-4" />
                            <span>{m.schedules.map((s) => s.jam_minum).join(', ')} WIB</span>
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            window.confirm(`Hapus ${m.nama_obat} beserta jadwal dan lognya?`) &&
                            run(`del-${m.med_id}`, () => api.deleteMed(m.med_id), `${m.nama_obat} dihapus.`)
                          }
                          disabled={busy === `del-${m.med_id}`}
                          aria-label={`Hapus ${m.nama_obat}`}
                          className="p-2 hover:bg-red-50 rounded-lg transition-colors text-danger"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className="text-xs text-gray-500 mt-4">
                Jangan menghapus atau mengubah dosis tanpa arahan dokter.
              </p>
            </div>

            {/* Report Side Effect Form */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-2">Laporkan efek samping</h2>
              <p className="text-sm text-gray-600 mb-6">
                Catat keluhan agar mudah dibahas saat konsultasi.
              </p>

              <SideEffectForm
                meds={meds}
                busy={busy === 'effect'}
                onSubmit={(payload) => run('effect', () => api.addSideEffect(payload), 'Efek samping tercatat!')}
              />

              <p className="text-xs text-gray-500 mt-4">
                Keluhan berat? Segera cari bantuan medis.
              </p>
            </div>

            {/* Side Effects History */}
            <div className="bg-white rounded-2xl border border-line p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Riwayat efek samping</h2>

              {effects.length === 0 ? (
                <Empty>Belum ada efek samping yang dilaporkan.</Empty>
              ) : (
                <div className="space-y-3">
                  {effects.map((e) => (
                    <SideEffectCard key={e.effect_id} effect={e} />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Add Medication Form */}
            <AddMedForm
              busy={busy === 'add'}
              onSubmit={(payload) => run('add', () => api.addMed(payload), `${payload.nama_obat} berhasil ditambahkan!`)}
            />

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 text-white">
              <h3 className="font-bold mb-4">Kepatuhan minggu ini</h3>
              <div className="text-5xl font-bold mb-2">{weeklyPct}%</div>
              <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                <div className="bg-white h-2 rounded-full transition-all" style={{ width: `${weeklyPct}%` }} />
              </div>
              <div className="text-sm opacity-90">
                <p className="mb-1">
                  {weeklyPct >= 80 ? 'Konsistensi yang bagus!' : 'Terus jaga jadwal minum obat Anda.'}
                </p>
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

function AddMedForm({ onSubmit, busy }) {
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [times, setTimes] = useState(['08:00']);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !dose.trim() || times.length === 0) return;
    const ok = await onSubmit({ nama_obat: name.trim(), dosis: dose.trim(), jam_minum: times });
    if (ok) {
      setName('');
      setDose('');
      setTimes(['08:00']);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-line p-6">
      <h3 className="font-bold text-gray-900 mb-2">Tambah jadwal obat</h3>
      <p className="text-sm text-gray-600 mb-6">Sesuaikan dengan resep dokter Anda.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="label">Nama obat *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Amlodipine"
            className="field"
            required
          />
        </div>

        <div>
          <label className="label">Dosis *</label>
          <input
            type="text"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
            placeholder="Contoh: 5 mg"
            className="field"
            required
          />
        </div>

        <div>
          <label className="label">Jam minum *</label>
          <div className="space-y-2">
            {times.map((t, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="time"
                  value={t}
                  onChange={(e) => setTimes(times.map((x, i) => (i === idx ? e.target.value : x)))}
                  className="field flex-1"
                  required
                />
                {times.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTimes(times.filter((_, i) => i !== idx))}
                    className="p-2 text-danger hover:bg-danger-light rounded-lg"
                    aria-label="Hapus jam"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setTimes([...times, '20:00'])}
            className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            Tambah jam lain
          </button>
        </div>

        <button type="submit" disabled={busy} className="btn btn-primary w-full">
          <Plus className="w-4 h-4" />
          {busy ? 'Menyimpan...' : 'Simpan Jadwal'}
        </button>
      </form>
    </div>
  );
}

function SideEffectForm({ meds, onSubmit, busy }) {
  const [medId, setMedId] = useState('');
  const [symptom, setSymptom] = useState('');
  const [severity, setSeverity] = useState('ringan');
  const [note, setNote] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!medId || !symptom.trim()) return;
    const ok = await onSubmit({
      med_id: parseInt(medId),
      jenis: symptom.trim(),
      keparahan: severity,
      catatan: note.trim(),
    });
    if (ok) {
      setMedId('');
      setSymptom('');
      setSeverity('ringan');
      setNote('');
    }
  };

  if (meds.length === 0) {
    return <Empty>Tambahkan obat dulu agar efek samping bisa dikaitkan.</Empty>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="label">Obat yang dikonsumsi *</label>
        <select value={medId} onChange={(e) => setMedId(e.target.value)} className="field" required>
          <option value="">Pilih obat</option>
          {meds.map((m) => (
            <option key={m.med_id} value={m.med_id}>
              {m.nama_obat} ({m.dosis})
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="label">Gejala *</label>
          <input
            type="text"
            value={symptom}
            onChange={(e) => setSymptom(e.target.value)}
            placeholder="Contoh: Pusing, batuk kering"
            className="field"
            required
          />
        </div>
        <div>
          <label className="label">Tingkat keparahan *</label>
          <select value={severity} onChange={(e) => setSeverity(e.target.value)} className="field">
            <option value="ringan">Ringan</option>
            <option value="sedang">Sedang</option>
            <option value="berat">Berat</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label">Catatan (opsional)</label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="field"
          rows={3}
          placeholder="Kapan dan bagaimana keluhan muncul?"
        />
      </div>

      <button type="submit" disabled={busy} className="btn btn-primary w-full">
        {busy ? 'Mengirim...' : 'Simpan Laporan'}
      </button>
    </form>
  );
}

function SideEffectCard({ effect }) {
  const styles = {
    ringan: { bg: 'bg-yellow-50', border: 'border-yellow-200', badge: 'bg-yellow-100 text-yellow-700' },
    sedang: { bg: 'bg-orange-50', border: 'border-orange-200', badge: 'bg-orange-100 text-orange-700' },
    berat: { bg: 'bg-red-50', border: 'border-red-200', badge: 'bg-red-100 text-red-700' },
  };
  const sev = String(effect.keparahan || 'ringan').toLowerCase();
  const colors = styles[sev] || styles.ringan;

  return (
    <div className={`p-5 rounded-xl border ${colors.bg} ${colors.border}`}>
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="font-semibold text-gray-900">
            {effect.jenis} — {effect.nama_obat || effect.medication?.nama_obat || 'Obat'}
          </h4>
          <p className="text-xs text-gray-600 mt-1">{fmtTime(effect.waktu)}</p>
        </div>
        <span className={`text-xs px-3 py-1 rounded-full font-semibold uppercase ${colors.badge}`}>
          {sev}
        </span>
      </div>
      {effect.catatan && <p className="text-sm text-gray-700 italic">"{effect.catatan}"</p>}
    </div>
  );
}
