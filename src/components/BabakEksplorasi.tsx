import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Flame,
  Info,
  RotateCcw,
  Snowflake,
  Thermometer,
  Wind,
} from 'lucide-react';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';
import { AhliKimiaAvatar } from './AhliKimiaAvatar';

interface BabakEksplorasiProps {
  state: StudentState;
  onUpdate: (patch: Partial<StudentState>) => void;
  onNext: () => void;
  onPrev: () => void;
}

type SimTab = 'endo_exo' | 'azas_black' | 'perpindahan';

// Koordinat deterministik untuk partikel di gelas reaksi
const PARTICLES = [
  { id: 1, x: 105, y: 120, dx: 7, dy: -5 },
  { id: 2, x: 132, y: 135, dx: -6, dy: 6 },
  { id: 3, x: 158, y: 118, dx: 5, dy: 7 },
  { id: 4, x: 118, y: 152, dx: -7, dy: -4 },
  { id: 5, x: 148, y: 154, dx: 6, dy: -6 },
  { id: 6, x: 172, y: 142, dx: -5, dy: 5 },
  { id: 7, x: 135, y: 114, dx: 4, dy: 6 },
  { id: 8, x: 162, y: 165, dx: -6, dy: -5 },
];

export const BabakEksplorasi: React.FC<BabakEksplorasiProps> = ({
  state,
  onUpdate,
  onNext,
  onPrev,
}) => {
  const [activeTab, setActiveTab] = useState<SimTab>('endo_exo');

  // State lokal untuk sub-lab Penguapan & Perpindahan Kalor
  const [evapFactors, setEvapFactors] = useState({
    heated: false,
    wideSurface: false,
    windBlowing: true,
    lowPressure: false,
  });
  const [transferMode, setTransferMode] = useState<'konduksi' | 'konveksi' | 'radiasi' | 'tubuh'>('konduksi');
  const [bodyEnvHot, setBodyEnvHot] = useState(true);

  // Hitungan suhu multi-skala dari Slider Aktivitas
  const simMetrics = useMemo(() => {
    const { ambientTempC, maxDeltaTemp, baseLengthMm } = LEARNING_CONFIG.simulationParams;
    const tempC = ambientTempC + (state.activitySlider / 100) * maxDeltaTemp;
    const tempR = (4 / 5) * tempC;
    const tempF = (9 / 5) * tempC + 32;
    const tempK = tempC + 273;

    // Kalor simulasi dalam kJ (skala edukatif untuk kelas 7)
    const energyKJ = (state.activitySlider / 100) * 18.5;

    // Pemuaian berdasarkan wujud zat (Gas > Cair > Padat)
    const deltaT = tempC - ambientTempC;
    const factorByType = state.expansionMaterial === 'gas' ? 0.55 : state.expansionMaterial === 'cair' ? 0.22 : 0.08;
    const deltaLengthMm = deltaT * factorByType;
    const currentLengthMm = baseLengthMm + deltaLengthMm;
    const percentChange = (deltaLengthMm / baseLengthMm) * 100;

    const isEndo = state.activitySlider < -5;
    const isExo = state.activitySlider > 5;

    return {
      tempC,
      tempR,
      tempF,
      tempK,
      energyKJ,
      deltaLengthMm,
      currentLengthMm,
      percentChange,
      isEndo,
      isExo,
    };
  }, [state.activitySlider, state.expansionMaterial]);

  // Hitungan Azas Black: Q_lepas = Q_terima
  const blackMetrics = useMemo(() => {
    const cAir = 4.2; // J/(g°C)
    const m1 = state.blackHotMass;
    const t1 = state.blackHotTemp;
    const m2 = state.blackColdMass;
    const t2 = state.blackColdTemp;
    const tMix = (m1 * t1 + m2 * t2) / (m1 + m2);
    const qJoule = m1 * cAir * (t1 - tMix);
    return { tMix, qJoule };
  }, [state.blackHotMass, state.blackHotTemp, state.blackColdMass, state.blackColdTemp]);

  const evapSpeedScore = useMemo(() => {
    let score = 20;
    if (evapFactors.heated) score += 25;
    if (evapFactors.wideSurface) score += 20;
    if (evapFactors.windBlowing) score += 20;
    if (evapFactors.lowPressure) score += 15;
    return score;
  }, [evapFactors]);

  const handleSliderChange = (val: number) => {
    const markers = { ...state.exploredMarkers };
    if (val <= -25) markers.endoterm = true;
    if (val >= 25) markers.eksoterm = true;
    onUpdate({ activitySlider: val, exploredMarkers: markers });
  };

  const handleMaterialChange = (mat: 'padat' | 'cair' | 'gas') => {
    onUpdate({
      expansionMaterial: mat,
      exploredMarkers: { ...state.exploredMarkers, pemuaian: true },
    });
  };

  // Tinggi raksa di termometer SVG (range -20°C s.d. 80°C)
  const mercuryRatio = Math.max(0.06, Math.min(1, (simMetrics.tempC + 20) / 100));
  const mercuryHeight = mercuryRatio * 124;

  // Kecepatan getar partikel (durasi animasi lebih singkat saat lebih panas)
  const particleDuration = Math.max(0.45, 2.8 - ((simMetrics.tempC + 20) / 100) * 2.2);

  // Warna semantik dual-coded
  const statusColor = simMetrics.isEndo
    ? '#0284C7'
    : simMetrics.isExo
    ? '#DC2626'
    : '#059669';

  const statusLabel = simMetrics.isEndo
    ? 'REAKSI ENDOTERM · Menyerap Kalor (Q Masuk)'
    : simMetrics.isExo
    ? 'REAKSI EKSOTERM · Melepas Kalor (Q Keluar)'
    : 'KESETIMBANGAN TERMAL · Tidak Ada Aliran Neto';

  return (
    <section aria-labelledby="eksplorasi-heading" className="space-y-6">
      {/* Header & Sub-lab Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-sky-700 mb-1">Babak 2 · Eksplorasi Interaktif</p>
          <h1 id="eksplorasi-heading" className="text-2xl font-bold text-slate-900">
            Laboratorium Virtual Suhu, Pemuaian, dan Kalor
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-xl w-fit" role="tablist" aria-label="Pilih mode simulasi">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'endo_exo'}
            onClick={() => setActiveTab('endo_exo')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'endo_exo'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            1. Endoterm &amp; Eksoterm
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'azas_black'}
            onClick={() => {
              setActiveTab('azas_black');
              onUpdate({ exploredMarkers: { ...state.exploredMarkers, azasBlack: true } });
            }}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'azas_black'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            2. Azas Black &amp; Penguapan
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'perpindahan'}
            onClick={() => setActiveTab('perpindahan')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'perpindahan'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            3. Perpindahan &amp; Suhu Tubuh
          </button>
        </div>
      </div>

      {/* TAB 1: SIMULASI UTAMA ENDOTERM & EKSOTERM */}
      {activeTab === 'endo_exo' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Stage (60-65%) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            {/* Dual-coded Status Banner */}
            <div
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl border"
              style={{
                backgroundColor: simMetrics.isEndo ? '#F0F9FF' : simMetrics.isExo ? '#FEF2F2' : '#ECFDF5',
                borderColor: simMetrics.isEndo ? '#BAE6FD' : simMetrics.isExo ? '#FECACA' : '#A7F3D0',
                color: statusColor,
              }}
            >
              <div className="flex items-center gap-2 font-bold text-sm">
                {simMetrics.isEndo ? (
                  <Snowflake className="w-4 h-4 shrink-0" />
                ) : simMetrics.isExo ? (
                  <Flame className="w-4 h-4 shrink-0" />
                ) : (
                  <Thermometer className="w-4 h-4 shrink-0" />
                )}
                <span>{statusLabel}</span>
              </div>
              <span className="text-xs font-medium opacity-90">Data Simulasi</span>
            </div>

            {/* Interactive SVG Lab Apparatus: Beaker + Arrows + 4-Scale Thermometer + Expansion */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
              <svg
                viewBox="0 0 600 250"
                className="w-full h-auto"
                role="img"
                aria-label={`Visualisasi ${statusLabel}, suhu ${simMetrics.tempC.toFixed(1)} derajat Celcius`}
              >
                {/* Lab Bench */}
                <line x1="20" y1="220" x2="580" y2="220" stroke="#CBD5E1" strokeWidth="3" />

                {/* Heat Flow Arrows (Endoterm: Arrows pointing IN, Eksoterm: Arrows pointing OUT) */}
                {simMetrics.isEndo && (
                  <g fill="#0284C7" stroke="#0284C7">
                    <path d="M28 115 L72 115" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="78,115 66,108 66,122" />
                    <path d="M28 155 L72 155" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="78,155 66,148 66,162" />
                    <path d="M242 115 L198 115" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="192,115 204,108 204,122" />
                    <path d="M242 155 L198 155" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="192,155 204,148 204,162" />
                    <text x="135" y="34" textAnchor="middle" fontSize="12" fontWeight="700" stroke="none">
                      → KALOR DISERAP DARI LINGKUNGAN ←
                    </text>
                  </g>
                )}

                {simMetrics.isExo && (
                  <g fill="#DC2626" stroke="#DC2626">
                    <path d="M74 115 L30 115" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="24,115 36,108 36,122" />
                    <path d="M74 155 L30 155" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="24,155 36,148 36,162" />
                    <path d="M196 115 L240 115" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="246,115 234,108 234,122" />
                    <path d="M196 155 L240 155" strokeWidth="4" strokeLinecap="round" />
                    <polygon points="246,155 234,148 234,162" />
                    <text x="135" y="34" textAnchor="middle" fontSize="12" fontWeight="700" stroke="none">
                      ← KALOR DILEPAS KE LINGKUNGAN →
                    </text>
                  </g>
                )}

                {!simMetrics.isEndo && !simMetrics.isExo && (
                  <text x="135" y="34" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">
                    SUHU SETIMBANG DENGAN LINGKUNGAN (27°C)
                  </text>
                )}

                {/* Glass Reaction Beaker */}
                <path
                  d="M84 68 L84 208 Q84 218 94 218 L176 218 Q186 218 186 208 L186 68"
                  fill="#FFFFFF"
                  stroke="#334155"
                  strokeWidth="3.5"
                />
                <path
                  d="M78 68 L192 68"
                  stroke="#334155"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                {/* Solution inside Beaker */}
                <rect
                  x="88"
                  y="98"
                  width="94"
                  height="116"
                  rx="6"
                  fill={simMetrics.isEndo ? '#BAE6FD' : simMetrics.isExo ? '#FECACA' : '#D1FAE5'}
                  opacity="0.85"
                />

                {/* Animated Particles */}
                {PARTICLES.map((p) => (
                  <circle
                    key={p.id}
                    cx={p.x}
                    cy={p.y}
                    r="4.5"
                    fill={simMetrics.isEndo ? '#0369A1' : simMetrics.isExo ? '#B91C1C' : '#047857'}
                  >
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={`0 0; ${p.dx} ${p.dy}; ${-p.dx * 0.6} ${-p.dy * 0.6}; 0 0`}
                      dur={`${particleDuration.toFixed(2)}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}
                <text x="135" y="205" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
                  Sistem Reaksi
                </text>

                {/* Thermometer */}
                <g transform="translate(278, 34)">
                  <rect x="0" y="0" width="54" height="184" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <rect x="21" y="16" width="12" height="132" rx="6" fill="#E2E8F0" />
                  {/* Mercury column */}
                  <rect
                    x="23"
                    y={146 - mercuryHeight}
                    width="8"
                    height={mercuryHeight + 4}
                    rx="4"
                    fill={statusColor}
                  />
                  <circle cx="27" cy="158" r="12" fill={statusColor} />
                  {/* Scale ticks */}
                  <line x1="36" y1="24" x2="43" y2="24" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="36" y1="54" x2="41" y2="54" stroke="#64748B" strokeWidth="1" />
                  <line x1="36" y1="84" x2="43" y2="84" stroke="#64748B" strokeWidth="1.5" />
                  <line x1="36" y1="114" x2="41" y2="114" stroke="#64748B" strokeWidth="1" />
                  <line x1="36" y1="144" x2="43" y2="144" stroke="#64748B" strokeWidth="1.5" />
                  <text x="27" y="179" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
                    TERMOMETER
                  </text>
                </g>

                {/* Expansion Visualizer Zone (TP 3.3) */}
                <g transform="translate(362, 34)">
                  <rect x="0" y="0" width="218" height="184" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x="109" y="24" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0F172A">
                    Efek Pemuaian ({state.expansionMaterial.toUpperCase()})
                  </text>

                  {state.expansionMaterial === 'gas' && (
                    <g>
                      {/* Gas Balloon expanding/contracting */}
                      <ellipse
                        cx="109"
                        cy={102 - Math.max(-12, Math.min(18, simMetrics.deltaLengthMm * 0.45))}
                        rx={34 + Math.max(-14, Math.min(26, simMetrics.deltaLengthMm * 0.75))}
                        ry={40 + Math.max(-16, Math.min(30, simMetrics.deltaLengthMm * 0.85))}
                        fill={simMetrics.isEndo ? '#E0F2FE' : simMetrics.isExo ? '#FEE2E2' : '#ECFDF5'}
                        stroke={statusColor}
                        strokeWidth="2.5"
                      />
                      <rect x="97" y="142" width="24" height="12" rx="3" fill="#64748B" />
                      <text x="109" y="106" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">
                        {simMetrics.percentChange >= 0 ? `+${simMetrics.percentChange.toFixed(1)}%` : `${simMetrics.percentChange.toFixed(1)}%`}
                      </text>
                    </g>
                  )}

                  {state.expansionMaterial === 'padat' && (
                    <g>
                      <text x="18" y="68" fontSize="10.5" fill="#64748B">Panjang awal: 100.0 mm</text>
                      <rect x="18" y="76" width="120" height="14" rx="3" fill="#CBD5E1" />
                      <text x="18" y="114" fontSize="10.5" fontWeight="700" fill="#0F172A">
                        Saat ini: {simMetrics.currentLengthMm.toFixed(2)} mm
                      </text>
                      <rect
                        x="18"
                        y="122"
                        width={Math.max(40, 120 + simMetrics.deltaLengthMm * 14)}
                        height="16"
                        rx="3"
                        fill={statusColor}
                      />
                    </g>
                  )}

                  {state.expansionMaterial === 'cair' && (
                    <g>
                      <rect x="95" y="44" width="28" height="106" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
                      <rect
                        x="99"
                        y={96 - Math.max(-35, Math.min(42, simMetrics.deltaLengthMm * 3.5))}
                        width="20"
                        height={50 + Math.max(-35, Math.min(42, simMetrics.deltaLengthMm * 3.5))}
                        rx="3"
                        fill={statusColor}
                      />
                      <line x1="86" y1="96" x2="132" y2="96" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth="1.5" />
                      <text x="140" y="99" fontSize="10" fill="#64748B">Awal</text>
                    </g>
                  )}

                  <text x="109" y="172" textAnchor="middle" fontSize="10.5" fill="#475569">
                    {simMetrics.deltaLengthMm > 0.1
                      ? 'Partikel menjauh (Memuai)'
                      : simMetrics.deltaLengthMm < -0.1
                      ? 'Partikel merapat (Menyusut)'
                      : 'Ukuran awal (27°C)'}
                  </text>
                </g>
              </svg>
            </div>

            {/* 4-Scale Digital Thermometer Readout (TP 3.1 & 3.2) */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-600">
                  Pembacaan Termometer 4 Skala (TP 3.1 &amp; 3.2)
                </span>
                <span className="text-xs font-mono-data text-slate-500">
                  Q simulasi: {simMetrics.energyKJ >= 0 ? `+${simMetrics.energyKJ.toFixed(1)}` : simMetrics.energyKJ.toFixed(1)} kJ
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">Celcius (°C)</span>
                  <span className="text-lg font-bold font-mono-data text-slate-900">
                    {simMetrics.tempC.toFixed(1)} °C
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">Reamur (°R)</span>
                  <span className="text-lg font-bold font-mono-data text-slate-900">
                    {simMetrics.tempR.toFixed(1)} °R
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">Fahrenheit (°F)</span>
                  <span className="text-lg font-bold font-mono-data text-slate-900">
                    {simMetrics.tempF.toFixed(1)} °F
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="text-xs text-slate-500 block">Kelvin (K · SI)</span>
                  <span className="text-lg font-bold font-mono-data text-slate-900">
                    {simMetrics.tempK.toFixed(1)} K
                  </span>
                </div>
              </div>
            </div>

            {/* Scientific Model Boundary Note */}
            <div className="flex items-start gap-2.5 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">
              <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
              <p>{LEARNING_CONFIG.langkah0.modelDanBatas}</p>
            </div>
          </div>

          {/* Right Control & Observation Deck (35-40%) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Panel Kontrol Simulasi</h2>
                <button
                  type="button"
                  onClick={() => handleSliderChange(0)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset 0%</span>
                </button>
              </div>

              {/* Primary Activity Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="activity-slider" className="text-sm font-semibold text-slate-800">
                    Slider Aktivitas Reaksi
                  </label>
                  <span className="text-sm font-bold font-mono-data px-2 py-0.5 rounded bg-slate-100 text-slate-900">
                    {state.activitySlider > 0 ? `+${state.activitySlider}%` : `${state.activitySlider}%`}
                  </span>
                </div>

                <input
                  id="activity-slider"
                  type="range"
                  min={-100}
                  max={100}
                  step={5}
                  value={state.activitySlider}
                  onChange={(e) => handleSliderChange(Number(e.target.value))}
                  className="w-full lab-slider"
                  style={{
                    background: 'linear-gradient(90deg, #0284C7 0%, #94A3B8 50%, #DC2626 100%)',
                  }}
                />
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-1.5">
                  <span className="text-sky-700">-100% Endoterm</span>
                  <span>0% Setimbang</span>
                  <span className="text-red-700">+100% Eksoterm</span>
                </div>
              </div>

              {/* Preset Buttons */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleSliderChange(-80)}
                  className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-sky-200 bg-sky-50 text-sky-800 hover:bg-sky-100 cursor-pointer min-h-[42px]"
                >
                  Kompres Dingin (-80%)
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(0)}
                  className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 cursor-pointer min-h-[42px]"
                >
                  Netral (0%)
                </button>
                <button
                  type="button"
                  onClick={() => handleSliderChange(80)}
                  className="px-2.5 py-2 text-xs font-semibold rounded-lg border border-red-200 bg-red-50 text-red-800 hover:bg-red-100 cursor-pointer min-h-[42px]"
                >
                  Penghangat (+80%)
                </button>
              </div>

              {/* Material selector for Expansion */}
              <div className="pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-800 mb-2">
                  Uji Pemuaian pada Wujud Zat (TP 3.3)
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['padat', 'cair', 'gas'] as const).map((mat) => (
                    <button
                      key={mat}
                      type="button"
                      onClick={() => handleMaterialChange(mat)}
                      className={`py-2 px-3 text-xs font-semibold rounded-lg border capitalize cursor-pointer min-h-[40px] ${
                        state.expansionMaterial === mat
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      Zat {mat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mascot Guidance */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                <AhliKimiaAvatar size="sm" />
                <p className="text-xs sm:text-sm text-amber-950 leading-snug">
                  <strong>{LEARNING_CONFIG.mascotName}:</strong>{' '}
                  {simMetrics.isEndo
                    ? 'Amati! Saat Endoterm aktif, panah kalor masuk ke sistem sehingga suhu termometer turun dan zat menyusut.'
                    : simMetrics.isExo
                    ? 'Amati! Saat Eksoterm aktif, kalor dilepas ke lingkungan sehingga suhu naik, partikel bergerak cepat, dan zat memuai.'
                    : 'Coba geser slider ke kiri (Endoterm) dan ke kanan (Eksoterm), lalu uji perubahan pemuaian pada zat padat, cair, dan gas!'}
                </p>
              </div>
            </div>

            {/* Misi Cek Eksplorasi */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5">
              <p className="text-xs font-semibold text-slate-500 mb-2.5">Target Pengamatan Laboratorium</p>
              <ul className="space-y-2 text-xs sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${state.exploredMarkers.endoterm ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className={state.exploredMarkers.endoterm ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                    Uji reaksi Endoterm (geser slider ≤ -25%)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${state.exploredMarkers.eksoterm ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className={state.exploredMarkers.eksoterm ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                    Uji reaksi Eksoterm (geser slider ≥ +25%)
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${state.exploredMarkers.pemuaian ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className={state.exploredMarkers.pemuaian ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                    Bandingkan pemuaian Padat, Cair, dan Gas
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${state.exploredMarkers.azasBlack ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className={state.exploredMarkers.azasBlack ? 'text-slate-900 font-medium' : 'text-slate-500'}>
                    Buka tab Azas Black &amp; Penguapan
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AZAS BLACK & FAKTOR PENGUAPAN */}
      {activeTab === 'azas_black' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Azas Black Mixer */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1">TP 3.4 · Kesetimbangan Termal</p>
              <h2 className="text-xl font-bold text-slate-900">Simulator Pencampuran Air (Azas Black)</h2>
              <p className="text-sm text-slate-600">
                Ubah massa dan suhu air panas serta air dingin, lalu amati suhu akhir campuran saat Q_lepas = Q_terima.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center bg-slate-50 border border-slate-200 rounded-xl p-4 text-center">
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-xs font-semibold text-red-700">Air Panas (Melepas Kalor)</p>
                <p className="text-lg font-bold font-mono-data text-red-900 mt-1">{state.blackHotTemp} °C</p>
                <p className="text-xs font-mono-data text-red-700">{state.blackHotMass} gram</p>
              </div>
              <div className="p-3 bg-white border border-slate-300 rounded-xl">
                <p className="text-xs font-semibold text-slate-500">Suhu Campuran (Tc)</p>
                <p className="text-2xl font-extrabold font-mono-data text-slate-900 mt-1">
                  {blackMetrics.tMix.toFixed(1)} °C
                </p>
                <p className="text-xs font-mono-data text-emerald-700 mt-0.5">
                  Q = {Math.round(blackMetrics.qJoule).toLocaleString('id-ID')} J
                </p>
              </div>
              <div className="p-3 bg-sky-50 border border-sky-200 rounded-xl">
                <p className="text-xs font-semibold text-sky-700">Air Dingin (Menerima Kalor)</p>
                <p className="text-lg font-bold font-mono-data text-sky-900 mt-1">{state.blackColdTemp} °C</p>
                <p className="text-xs font-mono-data text-sky-700">{state.blackColdMass} gram</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3 p-4 rounded-xl border border-slate-200">
                <p className="text-sm font-bold text-red-800">Pengatur Air Panas</p>
                <div>
                  <label className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                    <span>Massa m₁</span>
                    <span className="font-mono-data font-semibold">{state.blackHotMass} g</span>
                  </label>
                  <input
                    type="range"
                    min={50}
                    max={500}
                    step={50}
                    value={state.blackHotMass}
                    onChange={(e) => onUpdate({ blackHotMass: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                    <span>Suhu T₁</span>
                    <span className="font-mono-data font-semibold">{state.blackHotTemp} °C</span>
                  </label>
                  <input
                    type="range"
                    min={50}
                    max={100}
                    step={5}
                    value={state.blackHotTemp}
                    onChange={(e) => onUpdate({ blackHotTemp: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-xl border border-slate-200">
                <p className="text-sm font-bold text-sky-800">Pengatur Air Dingin</p>
                <div>
                  <label className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                    <span>Massa m₂</span>
                    <span className="font-mono-data font-semibold">{state.blackColdMass} g</span>
                  </label>
                  <input
                    type="range"
                    min={50}
                    max={500}
                    step={50}
                    value={state.blackColdMass}
                    onChange={(e) => onUpdate({ blackColdMass: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                    <span>Suhu T₂</span>
                    <span className="font-mono-data font-semibold">{state.blackColdTemp} °C</span>
                  </label>
                  <input
                    type="range"
                    min={5}
                    max={40}
                    step={5}
                    value={state.blackColdTemp}
                    onChange={(e) => onUpdate({ blackColdTemp: Number(e.target.value) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Factors of Evaporation */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1">TP 3.4 · Penguapan (Proses Endoterm)</p>
              <h2 className="text-xl font-bold text-slate-900">Faktor Mempercepat Penguapan</h2>
              <p className="text-sm text-slate-600">
                Aktifkan faktor-faktor berikut untuk melihat seberapa cepat air menguap (menyerap kalor dari sekitarnya).
              </p>
            </div>

            <div className="space-y-2.5">
              {[
                { key: 'heated' as const, label: '1. Pemanasan (menaikkan suhu zat cair)' },
                { key: 'wideSurface' as const, label: '2. Memperluas permukaan (misal baju dibentangkan)' },
                { key: 'windBlowing' as const, label: '3. Meniupkan udara di atas permukaan (angin)' },
                { key: 'lowPressure' as const, label: '4. Mengurangi tekanan udara di permukaan' },
              ].map((item) => {
                const active = evapFactors[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setEvapFactors((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between cursor-pointer min-h-[44px] ${
                      active
                        ? 'bg-sky-50 border-sky-500 text-sky-950'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className={`text-xs font-bold ${active ? 'text-sky-700' : 'text-slate-400'}`}>
                      {active ? 'AKTIF' : 'NONAKTIF'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="flex justify-between items-center text-sm font-semibold mb-2">
                <span className="flex items-center gap-1.5 text-slate-800">
                  <Wind className="w-4 h-4 text-sky-600" />
                  Laju Penguapan (Simulasi)
                </span>
                <span className="font-mono-data text-sky-700">{evapSpeedScore}%</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-600 transition-all duration-200"
                  style={{ width: `${evapSpeedScore}%` }}
                />
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Semakin cepat penguapan, semakin cepat pula kalor diserap dari permukaan (efek pendinginan makin terasa).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: PERPINDAHAN KALOR & KESTABILAN SUHU TUBUH */}
      {activeTab === 'perpindahan' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-sky-700 mb-1">TP 3.5 · Perpindahan Kalor &amp; Termoregulasi</p>
              <h2 className="text-xl font-bold text-slate-900">Bagaimana Kalor Berpindah &amp; Tubuh Menjaga Suhu?</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'konduksi', label: 'Konduksi' },
                  { id: 'konveksi', label: 'Konveksi' },
                  { id: 'radiasi', label: 'Radiasi' },
                  { id: 'tubuh', label: 'Suhu Tubuh' },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTransferMode(m.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg border cursor-pointer min-h-[40px] ${
                    transferMode === m.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {transferMode !== 'tubuh' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200">
                {transferMode === 'konduksi' && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-red-700">KONDUKSI · Perpindahan tanpa partikel berpindah</span>
                    <h3 className="text-lg font-bold text-slate-900">Sendok Logam vs Sendok Kayu</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Saat ujung sendok dicelupkan ke air panas, partikel di ujung logam bergetar cepat dan menabrak partikel di sebelahnya hingga gagang terasa panas (konduktor). Kayu menghambat getaran tersebut (isolator).
                    </p>
                  </div>
                )}
                {transferMode === 'konveksi' && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-amber-700">KONVEKSI · Disertai aliran partikel fluida</span>
                    <h3 className="text-lg font-bold text-slate-900">Air Mendidih &amp; Angin Darat-Laut</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Air di dasar panci memuai saat dipanaskan sehingga massa jenisnya berkurang dan bergerak naik, sementara air dingin di atas turun menggantikannya membentuk arus konveksi.
                    </p>
                  </div>
                )}
                {transferMode === 'radiasi' && (
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-orange-700">RADIASI · Tanpa memerlukan medium perantara</span>
                    <h3 className="text-lg font-bold text-slate-900">Panas Matahari di Lapangan Sekolah</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Kalor dari matahari sampai ke bumi melewati ruang hampa melalui gelombang elektromagnetik. Warna gelap/hitam menyerap radiasi kalor lebih cepat dibanding warna putih.
                    </p>
                  </div>
                )}
              </div>

              <div className="p-6 rounded-xl bg-slate-900 text-white flex flex-col justify-center min-h-[190px]">
                <p className="text-xs font-semibold text-sky-300 mb-2">Prinsip Utama Perpindahan Kalor</p>
                <p className="text-base font-medium leading-relaxed">
                  {transferMode === 'konduksi'
                    ? 'Energi getaran merambat dari atom ke atom pada zat padat tanpa memindahkan zatnya.'
                    : transferMode === 'konveksi'
                    ? 'Zat cair atau gas hangat bergerak naik membawa energi kalor, digantikan fluida yang lebih dingin.'
                    : 'Gelombang panas memancar langsung ke segala arah tanpa perlu zat padat, cair, maupun gas.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-slate-800">Pilih Kondisi Suhu Lingkungan:</p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setBodyEnvHot(true)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                      bodyEnvHot ? 'bg-red-50 border-red-400 text-red-950' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="font-bold text-sm">Siang Terik (36°C)</p>
                    <p className="text-xs opacity-80">Lingkungan panas</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setBodyEnvHot(false)}
                    className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                      !bodyEnvHot ? 'bg-sky-50 border-sky-400 text-sky-950' : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <p className="font-bold text-sm">Malam Dingin (16°C)</p>
                    <p className="text-xs opacity-80">Lingkungan dingin</p>
                  </button>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center gap-2 font-bold text-sm text-slate-900">
                  {bodyEnvHot ? (
                    <ArrowUp className="w-4 h-4 text-red-600" />
                  ) : (
                    <ArrowDown className="w-4 h-4 text-sky-600" />
                  )}
                  <span>
                    {bodyEnvHot
                      ? 'Mekanisme Pelepasan Kalor (Menjaga Suhu ~37°C)'
                      : 'Mekanisme Penahanan & Pembentukan Kalor (~37°C)'}
                  </span>
                </div>
                {bodyEnvHot ? (
                  <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
                    <li>Pembuluh darah kulit melebar (vasodilatasi) agar kalor cepat dilepas secara radiasi.</li>
                    <li>Kelenjar keringat aktif; penguapan keringat bersifat <strong>endoterm</strong> (menyerap kalor dari kulit).</li>
                    <li>Pada anjing: menjulurkan lidah agar uap air menguap dan mendinginkan darah.</li>
                  </ul>
                ) : (
                  <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5">
                    <li>Pembuluh darah kulit menyempit (vasokonstriksi) agar kalor tubuh tidak banyak lepas.</li>
                    <li>Otot menggigil untuk membakar energi menjadi panas (proses <strong>eksoterm</strong> dalam tubuh).</li>
                    <li>Bulu/rambut halus berdiri memerangkap lapisan udara isolator di dekat kulit.</li>
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Observation Note + Navigation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6">
        <label htmlFor="observation-notes" className="block text-sm font-bold text-slate-900 mb-1.5">
          Catatan Pengamatan Eksplorasi (Wajib diisi singkat untuk Laporan PDF)
        </label>
        <p className="text-xs text-slate-500 mb-3">
          Tuliskan apa yang kamu lihat saat menggeser slider ke kiri (Endoterm) dan ke kanan (Eksoterm) pada suhu, arah kalor, dan pemuaian zat.
        </p>
        <textarea
          id="observation-notes"
          rows={3}
          value={state.observationNotes}
          onChange={(e) => onUpdate({ observationNotes: e.target.value })}
          placeholder="Contoh: Saat slider digeser ke Endoterm (-80%), panah kalor masuk ke gelas dan suhu turun menjadi -9°C sehingga balon gas menyusut..."
          className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-lg text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-600 mb-5"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onPrev}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Pemantik</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm cursor-pointer min-h-[44px]"
          >
            <span>Lanjut ke Penjelasan Konsep</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
