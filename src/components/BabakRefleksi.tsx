import React from 'react';
import { ArrowLeft, Download, FileCheck2 } from 'lucide-react';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';
import { computeScore, downloadStudentPDF } from '../utils/exporters';
import { AhliKimiaAvatar } from './AhliKimiaAvatar';

interface BabakRefleksiProps {
  state: StudentState;
  onUpdate: (patch: Partial<StudentState>) => void;
  onPrev: () => void;
}

export const BabakRefleksi: React.FC<BabakRefleksiProps> = ({
  state,
  onUpdate,
  onPrev,
}) => {
  const { score, maxScore, correctCount } = computeScore(state.challengeAnswers);
  const initialPrediction =
    LEARNING_CONFIG.pemantik.options.find((o) => o.id === state.predictionChoice)?.label ||
    'Kamu belum memilih prediksi awal di Babak 1.';

  const handleDownloadPDF = () => {
    onUpdate({ completedAt: new Date().toISOString() });
    downloadStudentPDF({ ...state, completedAt: new Date().toISOString() });
  };

  return (
    <section aria-labelledby="refleksi-heading" className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-sky-700 mb-1">Babak 5 · Refleksi &amp; Koneksi Kehidupan Nyata</p>
        <h1 id="refleksi-heading" className="text-2xl font-bold text-slate-900">
          Apakah Dugaan Awalmu Berubah?
        </h1>
      </div>

      {/* Kontras Prediksi Awal vs Hasil Eksplorasi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2">
          <p className="text-xs font-semibold text-slate-500">Prediksi Awalmu (Babak 1)</p>
          <p className="text-sm font-semibold text-slate-900">{initialPrediction}</p>
          {state.predictionReason && (
            <p className="text-xs text-slate-600 pt-1 border-t border-slate-100">
              Alasan awal: &ldquo;{state.predictionReason}&rdquo;
            </p>
          )}
        </div>

        <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-5 space-y-2">
          <p className="text-xs font-semibold text-sky-800">Bukti Eksperimen &amp; Konsep Ilmiah</p>
          <p className="text-sm font-semibold text-slate-900">
            Pada proses endoterm (kompres dingin), kalor berpindah dari tangan kita yang hangat masuk ke dalam sistem kantong sehingga tangan terasa dingin.
          </p>
          {state.observationNotes && (
            <p className="text-xs text-slate-700 pt-1 border-t border-sky-200/70">
              Catatan pengamatanmu: &ldquo;{state.observationNotes}&rdquo;
            </p>
          )}
        </div>
      </div>

      {/* Form Refleksi */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-sm font-bold text-slate-900 mb-3">{LEARNING_CONFIG.refleksi.question1}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <button
              type="button"
              onClick={() => onUpdate({ predictionChanged: 'berubah' })}
              className={`px-4 py-3 rounded-xl border text-sm font-semibold text-left cursor-pointer min-h-[46px] ${
                state.predictionChanged === 'berubah'
                  ? 'bg-sky-50 border-sky-600 text-sky-950'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Ya, dugaan awal saya berubah setelah melihat simulasi
            </button>
            <button
              type="button"
              onClick={() => onUpdate({ predictionChanged: 'tetap' })}
              className={`px-4 py-3 rounded-xl border text-sm font-semibold text-left cursor-pointer min-h-[46px] ${
                state.predictionChanged === 'tetap'
                  ? 'bg-emerald-50 border-emerald-600 text-emerald-950'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Tidak, dugaan awal saya tetap dan terbukti tepat
            </button>
          </div>

          <textarea
            rows={3}
            value={state.reflectionWhy}
            onChange={(e) => onUpdate({ reflectionWhy: e.target.value })}
            placeholder="Jelaskan mengapa dugaanmu berubah atau tetap..."
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>

        <div>
          <label htmlFor="daily-life-reflection" className="block text-sm font-bold text-slate-900 mb-2">
            {LEARNING_CONFIG.refleksi.question2}
          </label>
          <textarea
            id="daily-life-reflection"
            rows={3}
            value={state.dailyLifeReflection}
            onChange={(e) => onUpdate({ dailyLifeReflection: e.target.value })}
            placeholder="Contoh: Saat menjemur seragam sekolah di halaman rumah Jember, air di baju menyerap kalor matahari (endoterm) sehingga menguap dan baju menjadi kering..."
            className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
          />
        </div>

        {/* Summary Card + PDF Download */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <AhliKimiaAvatar size="lg" />
            <div>
              <p className="text-xs font-semibold text-slate-500">
                {state.nama.trim() || 'Siswa'} · Kelas {state.kelas} · {LEARNING_CONFIG.school}
              </p>
              <p className="text-lg font-bold text-slate-900">
                Skor Tantangan: <span className="font-mono-data text-sky-700">{score} / {maxScore}</span> ({correctCount} benar)
              </p>
              <p className="text-xs text-slate-600 mt-0.5">
                Semua jawabanmu tersimpan otomatis di peramban ini dan siap diunduh sebagai Laporan PDF.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDownloadPDF}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer min-h-[48px] whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Unduh Laporan PDF</span>
          </button>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Tantangan</span>
          </button>

          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <FileCheck2 className="w-4 h-4" />
            <span>Misi selesai — progres tersimpan otomatis</span>
          </div>
        </div>
      </div>
    </section>
  );
};
