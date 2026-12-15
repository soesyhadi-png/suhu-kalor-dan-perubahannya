import { useEffect, useRef, useState } from 'react';
import { BookOpen, Download, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { AhliKimiaAvatar } from './components/AhliKimiaAvatar';
import { BabakEksplorasi } from './components/BabakEksplorasi';
import { BabakKonsep } from './components/BabakKonsep';
import { BabakPemantik } from './components/BabakPemantik';
import { BabakPenerapan } from './components/BabakPenerapan';
import { BabakRefleksi } from './components/BabakRefleksi';
import { TeacherGuideModal } from './components/TeacherGuideModal';
import { ASSETS, INITIAL_STUDENT_STATE, LEARNING_CONFIG, STORAGE_KEY } from './data/learningConfig';
import { BabakId, StudentState } from './types/learning';
import { downloadStudentPDF } from './utils/exporters';

function loadSavedState(): StudentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STUDENT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    return {
      ...INITIAL_STUDENT_STATE,
      ...parsed,
      exploredMarkers: {
        ...INITIAL_STUDENT_STATE.exploredMarkers,
        ...(parsed.exploredMarkers || {}),
      },
      challengeAnswers: {
        ...(parsed.challengeAnswers || {}),
      },
    };
  } catch {
    return INITIAL_STUDENT_STATE;
  }
}

export default function App() {
  const [state, setState] = useState<StudentState>(() => loadSavedState());
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);

  // Backsound Audio Controller (Playful & Looping dari awal misi sampai akhir)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.45);

  // Autosave ke localStorage dengan try/catch
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika penyimpanan dibatasi browser
    }
  }, [state]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : audioVolume;
    }
  }, [audioVolume, isMuted]);

  const startBacksound = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.loop = true;
    audio.volume = isMuted ? 0 : audioVolume;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => setIsPlayingAudio(true))
        .catch(() => {
          // Jika browser memblokir autoplay sebelum interaksi penuh
          setIsPlayingAudio(false);
        });
    }
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlayingAudio) {
      audio.pause();
      setIsPlayingAudio(false);
    } else {
      startBacksound();
    }
  };

  const updateState = (patch: Partial<StudentState>) => {
    setState((prev) => ({ ...prev, ...patch }));
  };

  const goBabak = (babak: BabakId) => {
    updateState({ currentBabak: babak });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState(INITIAL_STUDENT_STATE);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Persistent Looping Backsound Audio */}
      <audio
        ref={audioRef}
        src={ASSETS.backsoundAudio}
        loop
        preload="auto"
        onPlay={() => setIsPlayingAudio(true)}
        onPause={() => setIsPlayingAudio(false)}
      />

      {/* Top Bar: 3 Zones (Wordmark · 5 Single-Line Nav Links · 1 Primary CTA) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => goBabak('pemantik')}
            className="text-lg font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lab Kalor IPA
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Tahapan pembelajaran"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {LEARNING_CONFIG.babakLabels.map((b) => {
              const active = state.currentBabak === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => goBabak(b.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-600 text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {b.number}. {b.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => downloadStudentPDF(state)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <Download className="w-4 h-4" />
              <span>Unduh PDF</span>
            </button>
          </div>
        </div>

        {/* Mobile Babak Switcher */}
        <nav
          aria-label="Tahapan pembelajaran seluler"
          className="md:hidden px-4 pb-2.5 flex items-center gap-2 overflow-x-auto"
        >
          {LEARNING_CONFIG.babakLabels.map((b) => {
            const active = state.currentBabak === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => goBabak(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {b.number}. {b.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Workspace Toolbar: Mascot, Backsound Audio Control, Teacher Guide & Reset */}
      <div className="bg-slate-100/80 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <AhliKimiaAvatar size="sm" />
            <div className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900">{LEARNING_CONFIG.school}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{LEARNING_CONFIG.subject}</span>
              {state.nama && (
                <>
                  <span aria-hidden="true" className="mx-1.5">·</span>
                  <span className="font-medium text-sky-800">
                    {state.nama} ({state.kelas})
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Playful Looping Backsound Control */}
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg px-2.5 py-1">
              <button
                type="button"
                onClick={toggleAudio}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 hover:text-sky-700 cursor-pointer whitespace-nowrap min-h-[30px]"
                title={LEARNING_CONFIG.audioTitle}
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-sky-600" />
                    <span>Jeda Musik</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-sky-600" />
                    <span>Putar Backsound</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMuted((m) => !m)}
                aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>

              <input
                type="range"
                aria-label="Volume backsound"
                min={0.1}
                max={1}
                step={0.05}
                value={audioVolume}
                onChange={(e) => {
                  setIsMuted(false);
                  setAudioVolume(Number(e.target.value));
                }}
                className="w-16 hidden sm:block accent-sky-600 cursor-pointer"
              />
            </div>

            <button
              type="button"
              onClick={() => setIsTeacherModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer whitespace-nowrap min-h-[38px]"
            >
              <BookOpen className="w-3.5 h-3.5 text-sky-600" />
              <span>Panduan Guru &amp; Slide 16:9</span>
            </button>

            <button
              type="button"
              onClick={handleResetProgress}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-medium text-slate-600 cursor-pointer whitespace-nowrap min-h-[38px]"
              title="Mulai ulang jawaban dari awal"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {state.currentBabak === 'pemantik' && (
          <BabakPemantik
            state={state}
            onUpdate={updateState}
            onNext={() => goBabak('eksplorasi')}
            onStartAudio={startBacksound}
          />
        )}

        {state.currentBabak === 'eksplorasi' && (
          <BabakEksplorasi
            state={state}
            onUpdate={updateState}
            onNext={() => goBabak('konsep')}
            onPrev={() => goBabak('pemantik')}
          />
        )}

        {state.currentBabak === 'konsep' && (
          <BabakKonsep
            state={state}
            onUpdate={updateState}
            onNext={() => goBabak('penerapan')}
            onPrev={() => goBabak('eksplorasi')}
          />
        )}

        {state.currentBabak === 'penerapan' && (
          <BabakPenerapan
            state={state}
            onUpdate={updateState}
            onNext={() => goBabak('refleksi')}
            onPrev={() => goBabak('konsep')}
          />
        )}

        {state.currentBabak === 'refleksi' && (
          <BabakRefleksi
            state={state}
            onUpdate={updateState}
            onPrev={() => goBabak('penerapan')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            {LEARNING_CONFIG.title} · {LEARNING_CONFIG.school}
          </span>
          <span>Rujukan: Buku Teks IPA Kelas 7 Kurikulum Merdeka</span>
        </div>
      </footer>

      <TeacherGuideModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
      />
    </div>
  );
}
