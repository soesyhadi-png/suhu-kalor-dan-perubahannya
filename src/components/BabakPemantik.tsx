import React, { useState } from 'react';
import { ArrowRight, FlaskConical, Volume2 } from 'lucide-react';
import { ASSETS, LEARNING_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';
import { AhliKimiaAvatar } from './AhliKimiaAvatar';

interface BabakPemantikProps {
  state: StudentState;
  onUpdate: (patch: Partial<StudentState>) => void;
  onNext: () => void;
  onStartAudio: () => void;
}

const KELAS_LIST = ['VII A', 'VII B', 'VII C', 'VII D', 'VII E', 'VII F', 'VII G', 'VII H'];

export const BabakPemantik: React.FC<BabakPemantikProps> = ({
  state,
  onUpdate,
  onNext,
  onStartAudio,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [validationMsg, setValidationMsg] = useState('');

  const handleStartMission = () => {
    if (!state.predictionChoice) {
      setValidationMsg('Pilih salah satu dugaan awalmu terlebih dahulu sebelum masuk ke simulasi.');
      return;
    }
    setValidationMsg('');
    onStartAudio();
    onUpdate({ missionStarted: true });
    onNext();
  };

  return (
    <section aria-labelledby="pemantik-heading" className="space-y-8">
      {/* Split Hero + Identity Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3">
              <span>{LEARNING_CONFIG.school}</span>
              <span aria-hidden="true">·</span>
              <span>{LEARNING_CONFIG.subject}</span>
              <span aria-hidden="true">·</span>
              <span>{LEARNING_CONFIG.duration}</span>
            </div>

            <h1
              id="pemantik-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight leading-tight mb-3"
            >
              {LEARNING_CONFIG.pemantik.headline}
            </h1>

            <p className="text-slate-600 text-base leading-relaxed mb-6">
              {LEARNING_CONFIG.pemantik.story}
            </p>

            {/* Identitas Siswa */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 pt-5 border-t border-slate-100">
              <div className="sm:col-span-2">
                <label htmlFor="student-name" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Nama Lengkap Siswa
                </label>
                <input
                  id="student-name"
                  type="text"
                  value={state.nama}
                  onChange={(e) => onUpdate({ nama: e.target.value })}
                  placeholder="Contoh: Nadia Kusuma"
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
                />
              </div>
              <div>
                <label htmlFor="student-class" className="block text-sm font-semibold text-slate-800 mb-1.5">
                  Kelas
                </label>
                <select
                  id="student-class"
                  value={state.kelas}
                  onChange={(e) => onUpdate({ kelas: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
                >
                  {KELAS_LIST.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Bu Soesy Hint */}
          <div className="flex items-start gap-3.5 p-4 rounded-xl bg-amber-50/70 border border-amber-200">
            <AhliKimiaAvatar size="md" />
            <div>
              <p className="text-xs font-semibold text-amber-900 mb-0.5">{LEARNING_CONFIG.mascotName}</p>
              <p className="text-sm text-amber-950 leading-snug">{LEARNING_CONFIG.pemantik.mascotHint}</p>
            </div>
          </div>
        </div>

        {/* Right Lab Photo Anchor */}
        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px] lg:min-h-full">
          {!heroImgError ? (
            <img
              src={ASSETS.ahliKimiaPhoto}
              alt={`Kegiatan praktikum suhu dan kalor bersama ${LEARNING_CONFIG.mascotName} di ${LEARNING_CONFIG.school}`}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover object-center lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-slate-300">
              <FlaskConical className="w-12 h-12 mb-3 text-sky-400" />
              <p className="font-semibold text-center">{LEARNING_CONFIG.school}</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/25 to-transparent flex flex-col justify-end p-6">
            <p className="text-xs font-medium text-sky-200 mb-1">{LEARNING_CONFIG.pemantik.kicker}</p>
            <p className="text-sm sm:text-base font-semibold text-white leading-snug">
              Eksperimen Suhu, Pemuaian, dan Kalor · {LEARNING_CONFIG.school}
            </p>
          </div>
        </div>
      </div>

      {/* Prediksi Awal */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold text-sky-700 mb-1.5">Babak 1 · Prediksi Awal</p>
          <h2 className="text-xl font-bold text-slate-900 mb-4">{LEARNING_CONFIG.pemantik.question}</h2>

          <div className="space-y-3 mb-5" role="radiogroup" aria-label="Pilihan prediksi awal">
            {LEARNING_CONFIG.pemantik.options.map((opt) => {
              const selected = state.predictionChoice === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    onUpdate({ predictionChoice: opt.id });
                    setValidationMsg('');
                  }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-start gap-3 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 ${
                    selected
                      ? 'border-sky-600 bg-sky-50/70 text-slate-900 font-medium'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected ? 'border-sky-600 bg-sky-600' : 'border-slate-300 bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && <span className="w-2 h-2 rounded-full bg-white" />}
                  </span>
                  <span className="text-sm sm:text-base leading-snug">{opt.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-6">
            <label htmlFor="prediction-reason" className="block text-sm font-semibold text-slate-800 mb-1.5">
              Mengapa kamu memilih jawaban tersebut? (Opsional, untuk dibandingkan di akhir)
            </label>
            <textarea
              id="prediction-reason"
              rows={2}
              value={state.predictionReason}
              onChange={(e) => onUpdate({ predictionReason: e.target.value })}
              placeholder="Tuliskan alasan singkatmu di sini..."
              className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600"
            />
          </div>

          {validationMsg && (
            <p role="alert" className="text-sm font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-2.5 mb-4">
              {validationMsg}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Volume2 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Backsound misi akan diputar otomatis secara looping saat kamu memulai misi.</span>
            </div>

            <button
              type="button"
              onClick={handleStartMission}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm sm:text-base transition-colors min-h-[48px] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900"
            >
              <span>Mulai Misi &amp; Putar Backsound</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
