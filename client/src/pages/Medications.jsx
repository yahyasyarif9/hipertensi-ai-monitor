import { useState } from 'react';
import { CheckCircle2, Plus, Trash2, X, Clock, AlertCircle } from 'lucide-react';
import { api } from '../api/client';
import { Empty, ErrorBox, Loading, fmtTime } from '../components/ui';
import { STATUS_LABEL, normalizeStatus } from '../lib/bp';
import { useFetch } from '../lib/useFetch';

const STATUS_STYLE = { 
  tepat: 'bg-success-light text-success-dark border-success', 
  terlambat: 'bg-warning-light text-warning-dark border-warning', 
  terlewat: 'bg-danger-light text-danger-dark border-danger' 
};

const load = () => Promise.all([api.meds(), api.medsToday(), api.sideEffects()]).then(([meds, today, effects]) => ({ meds, today, effects }));

export default function Medications() {
  const { data, loading, error, reload } = useFetch(load, []);
  const [busy, setBusy] = useState(null);
  const [notice, setNotice] = useState(null);

  const run = async (key, fn, okMsg) => {
    setBusy(key); setNotice(null);
    try { await fn(); setNotice({ ok: true, text: okMsg }); await reload(); }
    catch (e) { setNotice({ ok: false, text: e.message }); }
    finally { setBusy(null); }
  };

  if (loading && !data) return <Loading />;
  if (error) return <ErrorBox error={error} onRetry={reload} />;
  const { meds, today, effects } = data;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-white border-b border-line py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="text-primary text-sm font-medium mb-2">RUTINITAS OBAT</div>
              <h1 className="text-4xl font-bold text-ink">Kelola Obat</h1>
              <p className="text-muted mt-2">Jadwal yang tepat membantu Anda menjaga konsistensi setiap hari.</p>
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

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8 space-y-8">
        {notice && (
          <div className={`rounded-lg px-4 py-3 text-sm font-medium ${notice.ok ? 'bg-success-light text-success-dark' : 'bg-danger-light text-danger-dark'}`}>
            {notice.text}
          </div>
        )}

        {/* Today's Schedule */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-ink mb-1">Jadwal hari ini</h2>
            <p className="text-sm text-muted">
              1 Jan 2 dosis diminum • Selasa, 1 Desember
            </p>
          </div>

          {today.length === 0 ? (
            <div className="bg-white rounded-xl border border-line p-12 text-center">
              <Empty>Belum ada jadwal. Tambahkan obat pertama di bawah.</Empty>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {today.map((t) => {
                const st = normalizeStatus(t.status);
                return (
                  <div key={t.schedule_id} className="bg-white rounded-xl border border-line p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="text-2xl font-bold text-ink mb-1">{t.jam_minum}</div>
                        <div className="text-sm text-muted">WIB • Hari ini</div>
                      </div>
                      {st && (
                        <span className={`px-3 py-1 rounded-full text-sm font-medium border ${STATUS_STYLE[st]}`}>
                          ✓ {STATUS_LABEL[st]}
                        </span>
                      )}
                    </div>

                    <div className="mb-4">
                      <div className="font-semibold text-ink text-lg">{t.nama_obat}</div>
                      <div className="text-sm text-muted">{t.dosis}</div>
                    </div>

                    {!st && (
                      <button 
                        className="w-full bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all disabled:opacity-50"
                        disabled={busy === `dose-${t.schedule_id}`}
                        onClick={() => run(`dose-${t.schedule_id}`, () => api.logDose(t.schedule_id), `${t.nama_obat} tercatat sudah diminum.`)}
                      >
                        {busy === `dose-${t.schedule_id}` ? (
                          <span className="flex items-center justify-center gap-2">
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Menyimpan...
                          </span>
                        ) : (
                          <span className="flex items-center justify-center gap-2">
                            <CheckCircle2 className="w-5 h-5" />
                            Tandai Sudah Minum
                          </span>
                        )}
                      </button>
                    )}

                    {st === 'tepat' && (
                      <div className="text-sm text-muted flex items-center gap-1 mt-2">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Sudah diminum pukul 09.02 WIB</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Add Medication Form */}
          <section className="bg-white rounded-xl border border-line p-6">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-ink mb-1">Obat saya</h3>
              <p className="text-sm text-muted">2 obat aktif</p>
            </div>

            {meds.length === 0 ? (
              <Empty>Belum ada obat.</Empty>
            ) : (
              <div className="space-y-3 mb-6">
                {meds.map((m) => (
                  <div key={m.med_id} className="flex items-center justify-between p-4 bg-blue-50 rounded-lg group hover:bg-blue-100 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white text-lg">💊</span>
                      </div>
                      <div>
                        <div className="font-semibold text-ink">{m.nama_obat}</div>
                        <div className="text-sm text-muted">{m.dosis} • Setiap hari</div>
                        {m.jadwal && m.jadwal.length > 0 && (
                          <div className="text-xs text-muted mt-1">
                            {m.jadwal.map(j => j.jam_minum).join(', ')} WIB
                          </div>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => window.confirm(`Hapus ${m.nama_obat}?`) && run(`del-${m.med_id}`, () => api.deleteMed(m.med_id), `${m.nama_obat} dihapus.`)}
                      className="opacity-0 group-hover:opacity-100 p-2 text-danger hover:bg-danger-light rounded-lg transition-all"
                      disabled={busy === `del-${m.med_id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="text-sm text-ink-lighter mb-3">
              Jangan menghubah dosis tanpa mengajukkan izin dokter.
            </div>

            <AddMedForm onSubmit={(data) => run('add', () => api.addMed(data), 'Obat berhasil ditambahkan!')} busy={busy === 'add'} />
          </section>

          {/* Side Effects Section */}
          <section className="space-y-6">
            {/* Report Form */}
            <div className="bg-white rounded-xl border border-line p-6">
              <h3 className="text-xl font-bold text-ink mb-4">Laporkan efek samping</h3>
              <p className="text-sm text-muted mb-6">Catat keluhan agar mudah dibahas saat konsultasi.</p>
              
              <SideEffectForm 
                meds={meds} 
                onSubmit={(data) => run('effect', () => api.reportSideEffect(data), 'Efek samping tercatat!')} 
                busy={busy === 'effect'} 
              />
            </div>

            {/* History */}
            <div className="bg-white rounded-xl border border-line p-6">
              <h3 className="text-xl font-bold text-ink mb-4">Riwayat efek samping</h3>
              
              {effects.length === 0 ? (
                <Empty>Belum ada efek samping yang dilaporkan.</Empty>
              ) : (
                <div className="space-y-3">
                  {effects.map((e) => (
                    <div key={e.effect_id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-semibold text-ink">{e.jenis}</div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          e.keparahan === 'ringan' ? 'bg-info-light text-info' :
                          e.keparahan === 'sedang' ? 'bg-warning-light text-warning-dark' :
                          'bg-danger-light text-danger-dark'
                        }`}>
                          {e.keparahan}
                        </span>
                      </div>
                      <div className="text-sm text-muted mb-1">{e.obat}</div>
                      <div className="text-xs text-muted">{fmtTime(e.waktu)}</div>
                      {e.catatan && (
                        <div className="text-sm text-ink-lighter mt-2 italic">"{e.catatan}"</div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function AddMedForm({ onSubmit, busy }) {
  const [name, setName] = useState('');
  const [dose, setDose] = useState('');
  const [times, setTimes] = useState(['08:00']);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !dose.trim() || times.length === 0) return;
    onSubmit({ nama_obat: name, dosis: dose, jam_minum: times });
    setName(''); setDose(''); setTimes(['08:00']);
  };

  return (
    <details className="group">
      <summary className="cursor-pointer list-none">
        <div className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-primary border-2 border-primary px-4 py-3 rounded-lg font-medium transition-all">
          <Plus className="w-5 h-5" />
          <span>Tambah jadwal obat</span>
        </div>
      </summary>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4 bg-blue-50 p-6 rounded-lg">
        <div className="text-sm font-medium text-ink mb-4">Sesuaikan dengan resep dokter Anda.</div>

        <div>
          <label className="block text-sm font-medium text-ink mb-2">
            Nama obat *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Amlodipine"
            className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            required
            minLength={2}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink mb-2">
            Dosis *
          </label>
          <input
            type="text"
            value={dose}
            onChange={(e) => setDose(e.target.value)}
            placeholder="Contoh: 5 mg"
            className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
            required
            minLength={1}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink mb-2">
            Jam minum *
          </label>
          <div className="text-xs text-muted mb-2">
            Minimal satu jam wajib. Anda bisa menambahkan lebih jika satu waktu.
          </div>
          <div className="space-y-2">
            {times.map((time, idx) => (
              <div key={idx} className="flex gap-2">
                <input
                  type="time"
                  value={time}
                  onChange={(e) => {
                    const newTimes = [...times];
                    newTimes[idx] = e.target.value;
                    setTimes(newTimes);
                  }}
                  className="flex-1 px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
                  required
                />
                {times.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setTimes(times.filter((_, i) => i !== idx))}
                    className="p-2.5 text-danger hover:bg-danger-light rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setTimes([...times, '20:00'])}
            className="mt-3 text-primary hover:underline text-sm font-medium flex items-center gap-1"
          >
            <Plus className="w-4 h-4" />
            Tambah jam lain
          </button>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="w-full bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {busy ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Menyimpan...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" />
              Simpan Jadwal
            </>
          )}
        </button>
      </form>
    </details>
  );
}

function SideEffectForm({ meds, onSubmit, busy }) {
  const [medId, setMedId] = useState('');
  const [symptom, setSymptom] = useState('');
  const [severity, setSeverity] = useState('ringan');
  const [note, setNote] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!medId || !symptom.trim()) return;
    onSubmit({ med_id: parseInt(medId), jenis: symptom, keparahan: severity, catatan: note });
    setMedId(''); setSymptom(''); setSeverity('ringan'); setNote('');
  };

  if (meds.length === 0) {
    return (
      <div className="text-sm text-muted py-4">
        Tambahkan obat dulu agar efek samping bisa dikaitkan.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-ink mb-2">
          Obat yang dicurigai *
        </label>
        <select
          value={medId}
          onChange={(e) => setMedId(e.target.value)}
          className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          required
        >
          <option value="">Pilih obat</option>
          {meds.map((m) => (
            <option key={m.med_id} value={m.med_id}>
              {m.nama_obat} ({m.dosis})
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink mb-2">
          Gejala *
        </label>
        <input
          type="text"
          value={symptom}
          onChange={(e) => setSymptom(e.target.value)}
          placeholder="Contoh: Pusing, batuk kering"
          className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-ink mb-2">
          Tingkat keparahan *
        </label>
        <select
          value={severity}
          onChange={(e) => setSeverity(e.target.value)}
          className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary"
        >
          <option value="ringan">Pilih tingkat keparahan</option>
          <option value="ringan">Ringan</option>
          <option value="sedang">Sedang</option>
          <option value="berat">Berat</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-ink mb-2">
          Catatan (opsional)
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Deskripsikan gejala lebih detail..."
          rows={3}
          className="w-full px-4 py-2.5 border border-line rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="w-full bg-primary hover:bg-primary-dark text-white px-4 py-3 rounded-lg font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
      >
        {busy ? (
          <>
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Mengirim...
          </>
        ) : (
          'Simpan Laporan'
        )}
      </button>
    </form>
  );
}
