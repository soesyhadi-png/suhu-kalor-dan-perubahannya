import React from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { ConceptScreen, StudentState } from '../types/learning';
import { AhliKimiaAvatar } from './AhliKimiaAvatar';

interface BabakKonsepProps {
  state: StudentState;
  onUpdate: (patch: Partial<StudentState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

const ConceptVisual: React.FC<{ type: ConceptScreen['visualType'] }> = ({ type }) => {
  if (type === 'thermometer') {
    return (
      <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Perbandingan 4 skala termometer">
        <rect x="10" y="10" width="360" height="190" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <text x="190" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
          Titik Tetap Atas &amp; Bawah Air Murni
        </text>
        {[
          { label: 'Celcius', top: '100°C', bot: '0°C', span: '100', x: 65, color: '#0284C7' },
          { label: 'Reamur', top: '80°R', bot: '0°R', span: '80', x: 148, color: '#0EA5E9' },
          { label: 'Fahrenheit', top: '212°F', bot: '32°F', span: '180', x: 232, color: '#D97706' },
          { label: 'Kelvin', top: '373 K', bot: '273 K', span: '100', x: 315, color: '#059669' },
        ].map((t) => (
          <g key={t.label} transform={`translate(${t.x}, 50)`}>
            <text x="0" y="12" textAnchor="middle" fontSize="11" fontWeight="700" fill={t.color}>
              {t.top}
            </text>
            <rect x="-8" y="20" width="16" height="86" rx="8" fill="#E2E8F0" />
            <rect x="-5" y="30" width="10" height="72" rx="5" fill={t.color} />
            <text x="0" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">
              {t.bot}
            </text>
            <text x="0" y="140" textAnchor="middle" fontSize="10" fill="#64748B">
              {t.label} ({t.span})
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'endo_exo') {
    return (
      <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Diagram perbandingan reaksi endoterm dan eksoterm">
        <rect x="10" y="10" width="172" height="190" rx="12" fill="#F0F9FF" stroke="#BAE6FD" />
        <text x="96" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
          ENDOTERM (Q Masuk)
        </text>
        <rect x="64" y="62" width="64" height="78" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
        <path d="M26 100 L56 100" stroke="#0284C7" strokeWidth="3.5" />
        <polygon points="61,100 51,94 51,106" fill="#0284C7" />
        <path d="M166 100 L136 100" stroke="#0284C7" strokeWidth="3.5" />
        <polygon points="131,100 141,94 141,106" fill="#0284C7" />
        <text x="96" y="105" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
          Suhu ↓
        </text>
        <text x="96" y="164" textAnchor="middle" fontSize="10.5" fill="#0F172A">
          Lingkungan terasa dingin
        </text>
        <text x="96" y="180" textAnchor="middle" fontSize="10" fill="#475569">
          Contoh: Kompres dingin
        </text>

        <rect x="198" y="10" width="172" height="190" rx="12" fill="#FEF2F2" stroke="#FECACA" />
        <text x="284" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">
          EKSOTERM (Q Keluar)
        </text>
        <rect x="252" y="62" width="64" height="78" rx="8" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
        <path d="M248 100 L218 100" stroke="#DC2626" strokeWidth="3.5" />
        <polygon points="213,100 223,94 223,106" fill="#DC2626" />
        <path d="M320 100 L350 100" stroke="#DC2626" strokeWidth="3.5" />
        <polygon points="355,100 345,94 345,106" fill="#DC2626" />
        <text x="284" y="105" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">
          Suhu ↑
        </text>
        <text x="284" y="164" textAnchor="middle" fontSize="10.5" fill="#0F172A">
          Lingkungan terasa hangat
        </text>
        <text x="284" y="180" textAnchor="middle" fontSize="10" fill="#475569">
          Contoh: Penghangat tangan
        </text>
      </svg>
    );
  }

  if (type === 'phase_black') {
    return (
      <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Kurva pemanasan perubahan wujud zat">
        <rect x="10" y="10" width="360" height="190" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <line x1="48" y1="30" x2="48" y2="176" stroke="#64748B" strokeWidth="2" />
        <line x1="48" y1="176" x2="352" y2="176" stroke="#64748B" strokeWidth="2" />
        <text x="20" y="105" fontSize="10" fontWeight="700" fill="#475569" transform="rotate(-90 20 105)" textAnchor="middle">
          Suhu (°C)
        </text>
        <text x="200" y="192" fontSize="10" fontWeight="700" fill="#475569" textAnchor="middle">
          Kalor Diberikan (Q) →
        </text>
        {/* Curve: Es -> Melebur (flat) -> Air -> Mendidih (flat) -> Uap */}
        <polyline
          points="56,162 96,136 164,136 236,72 308,72 344,44"
          fill="none"
          stroke="#0284C7"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="130" y="128" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">
          0°C Mencair (T tetap)
        </text>
        <text x="272" y="64" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">
          100°C Menguap (T tetap)
        </text>
        <text x="198" y="108" fontSize="9.5" fill="#334155">
          Air cair (Q = m·c·ΔT)
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Diagram konduksi, konveksi, radiasi dan termoregulasi">
      <rect x="10" y="10" width="360" height="190" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
      <text x="190" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
        3 Cara Perpindahan Kalor + Suhu Tubuh
      </text>
      <rect x="26" y="52" width="102" height="62" rx="8" fill="#FEF2F2" stroke="#FECACA" />
      <text x="77" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B91C1C">Konduksi</text>
      <text x="77" y="96" textAnchor="middle" fontSize="9.5" fill="#475569">Melalui zat padat</text>

      <rect x="139" y="52" width="102" height="62" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
      <text x="190" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">Konveksi</text>
      <text x="190" y="96" textAnchor="middle" fontSize="9.5" fill="#475569">Aliran cair &amp; gas</text>

      <rect x="252" y="52" width="102" height="62" rx="8" fill="#F0F9FF" stroke="#BAE6FD" />
      <text x="303" y="76" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Radiasi</text>
      <text x="303" y="96" textAnchor="middle" fontSize="9.5" fill="#475569">Tanpa medium</text>

      <rect x="26" y="128" width="328" height="54" rx="8" fill="#ECFDF5" stroke="#A7F3D0" />
      <text x="190" y="150" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065F46">
        Termoregulasi Tubuh Manusia &amp; Hewan (~37°C)
      </text>
      <text x="190" y="168" textAnchor="middle" fontSize="10" fill="#047857">
        Berkeringat = penguapan endoterm (menyerap kalor kulit) · Menggigil = menghasilkan panas
      </text>
    </svg>
  );
};

export const BabakKonsep: React.FC<BabakKonsepProps> = ({
  state,
  onUpdate,
  onNext,
  onPrev,
}) => {
  const screens = LEARNING_CONFIG.conceptScreens;
  const idx = Math.max(0, Math.min(screens.length - 1, state.conceptSlideIndex));
  const current = screens[idx];

  const handleStep = (delta: number) => {
    const target = idx + delta;
    if (target < 0) {
      onPrev();
      return;
    }
    if (target >= screens.length) {
      onNext();
      return;
    }
    onUpdate({ conceptSlideIndex: target });
  };

  return (
    <section aria-labelledby="konsep-heading" className="space-y-6">
      {/* Stepper Dots / Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">Babak 3 · Penjelasan Konsep Terstruktur</p>
          <h1 id="konsep-heading" className="text-2xl font-bold text-slate-900">
            Membangun Konsep dari Pengamatan
          </h1>
        </div>

        <div className="flex items-center gap-1.5 p-1 bg-slate-200/70 rounded-xl" role="tablist" aria-label="Pilih layar konsep">
          {screens.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              onClick={() => onUpdate({ conceptSlideIndex: i })}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[38px] ${
                i === idx ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Konsep {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Concept Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">{current.kicker}</p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">{current.title}</h2>
              <p className="text-slate-700 text-base leading-relaxed">{current.summary}</p>
            </div>

            {current.formula && (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-500 mb-1">Rumus &amp; Hubungan Ilmiah</p>
                <p className="text-base sm:text-lg font-bold font-mono-data text-slate-900">{current.formula}</p>
                {current.formulaNote && (
                  <p className="text-xs text-slate-600 mt-1.5">{current.formulaNote}</p>
                )}
              </div>
            )}

            <ul className="space-y-2.5">
              {current.keyPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <BookOpen className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <ConceptVisual type={current.visualType} />
          </div>
        </div>

        {/* Pelurusan Miskonsepsi ("Ternyata...") */}
        <div className="p-5 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-4">
          <AhliKimiaAvatar size="md" />
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-sm font-bold text-amber-900">
              <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{current.misconceptionLabel} (Pelurusan Miskonsepsi)</span>
            </div>
            <p className="text-sm text-amber-950 leading-relaxed">{current.misconceptionText}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => handleStep(-1)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{idx === 0 ? 'Kembali ke Simulasi' : `Konsep ${idx}`}</span>
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            <span>
              {idx < screens.length - 1 ? `Lanjut ke Konsep ${idx + 2}` : 'Mulai Tantangan Penerapan'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
