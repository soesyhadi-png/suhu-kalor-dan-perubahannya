import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';
import { computeScore } from '../utils/exporters';

interface BabakPenerapanProps {
  state: StudentState;
  onUpdate: (patch: Partial<StudentState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

export const BabakPenerapan: React.FC<BabakPenerapanProps> = ({
  state,
  onUpdate,
  onNext,
  onPrev,
}) => {
  const { score, maxScore, correctCount } = computeScore(state.challengeAnswers);
  const answeredCount = Object.keys(state.challengeAnswers).length;

  const handleSelectOption = (questionId: string, optionId: string) => {
    onUpdate({
      challengeAnswers: {
        ...state.challengeAnswers,
        [questionId]: optionId,
      },
    });
  };

  return (
    <section aria-labelledby="penerapan-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">Babak 4 · Tantangan Kontekstual</p>
          <h1 id="penerapan-heading" className="text-2xl font-bold text-slate-900">
            Terapkan Konsep pada Kasus Nyata
          </h1>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl px-4 py-2.5 flex items-center gap-4 text-sm shrink-0">
          <div>
            <span className="text-slate-500 text-xs block">Terjawab</span>
            <span className="font-bold font-mono-data text-slate-900">
              {answeredCount} / {LEARNING_CONFIG.challenges.length}
            </span>
          </div>
          <div className="h-7 w-px bg-slate-200" />
          <div>
            <span className="text-slate-500 text-xs block">Skor Sementara</span>
            <span className="font-bold font-mono-data text-sky-700">
              {score} / {maxScore}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {LEARNING_CONFIG.challenges.map((q, idx) => {
          const pickedId = state.challengeAnswers[q.id];
          const pickedOpt = q.options.find((o) => o.id === pickedId);

          return (
            <article key={q.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                <span className="font-semibold text-sky-700">
                  Tantangan {idx + 1} · {q.category}
                </span>
                <span className="font-mono-data">{q.points} poin</span>
              </div>

              <p className="text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-xl p-3.5 leading-relaxed">
                {q.scenario}
              </p>

              <h2 className="text-base sm:text-lg font-bold text-slate-900">{q.question}</h2>

              <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan untuk tantangan ${idx + 1}`}>
                {q.options.map((opt) => {
                  const isSelected = pickedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectOption(q.id, opt.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start gap-3 cursor-pointer min-h-[46px] ${
                        isSelected
                          ? opt.isCorrect
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium'
                            : 'bg-amber-50 border-amber-500 text-amber-950 font-medium'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span className="font-mono-data font-bold uppercase text-xs mt-0.5 shrink-0">
                        {opt.id}.
                      </span>
                      <span className="leading-snug">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanatory Feedback (never just Right/Wrong) */}
              {pickedOpt ? (
                <div
                  className={`p-4 rounded-xl border flex items-start gap-3 text-sm ${
                    pickedOpt.isCorrect
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50 border-amber-200 text-amber-950'
                  }`}
                >
                  {pickedOpt.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold mb-0.5">
                      {pickedOpt.isCorrect ? 'Tepat! Penjelasan Ilmiah:' : 'Kurang Tepat · Coba Cermati Alasannya:'}
                    </p>
                    <p className="leading-relaxed">{pickedOpt.feedback}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span>Pilih salah satu jawaban di atas untuk melihat pembahasan ilmiahnya.</span>
                </div>
              )}
            </article>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Konsep</span>
        </button>

        <div className="text-sm text-slate-600 font-medium">
          Jawaban benar saat ini: <span className="font-mono-data font-bold text-slate-900">{correctCount}</span> dari{' '}
          <span className="font-mono-data font-bold text-slate-900">{LEARNING_CONFIG.challenges.length}</span> soal
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer min-h-[44px]"
        >
          <span>Lanjut ke Refleksi &amp; Unduh PDF</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
