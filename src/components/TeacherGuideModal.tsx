import React, { useState } from 'react';
import { CheckCircle2, Download, FileCode2, Presentation, X } from 'lucide-react';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { downloadStandaloneHTML } from '../utils/exporters';

interface TeacherGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type GuideTab = 'langkah0' | 'storyboard' | 'panduan' | 'checklist';

export const TeacherGuideModal: React.FC<TeacherGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<GuideTab>('langkah0');

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl w-full max-w-5xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-sky-700">{LEARNING_CONFIG.school} · Dokumentasi Guru</p>
            <h2 id="teacher-modal-title" className="text-lg sm:text-xl font-bold text-slate-900">
              Perencanaan Keilmuan, Storyboard 16:9, &amp; Ekspor HTML
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={downloadStandaloneHTML}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
            >
              <FileCode2 className="w-4 h-4" />
              <span>Unduh 1 File HTML Mandiri (.html)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup panduan guru"
              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sub-tabs */}
        <div className="px-6 py-2.5 bg-slate-50 border-b border-slate-200 flex flex-wrap gap-2">
          {[
            { id: 'langkah0' as const, label: 'Langkah 0: Keilmuan' },
            { id: 'storyboard' as const, label: 'Format B: Slide 16:9 (12 Slide)' },
            { id: 'panduan' as const, label: 'Panduan Guru (±120 Menit)' },
            { id: 'checklist' as const, label: 'Checklist Kualitas' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer min-h-[36px] ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 border border-slate-300 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-slate-700">
          {activeTab === 'langkah0' && (
            <div className="space-y-5">
              <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
                <h3 className="font-bold text-sky-950 mb-1">Satu Konsep Inti</h3>
                <p className="text-sky-900 leading-relaxed">{LEARNING_CONFIG.langkah0.konsepInti}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900">Urutan Logis Subkonsep</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {LEARNING_CONFIG.langkah0.subkonsep.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900">Tujuan Pembelajaran (TP 3.1 – 3.5)</h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm">
                    {LEARNING_CONFIG.learningObjectives.map((tp, i) => (
                      <li key={i}>{tp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                <h3 className="font-bold text-slate-900">Prasyarat &amp; Interaksi Utama</h3>
                <p><strong>Prasyarat:</strong> {LEARNING_CONFIG.langkah0.prasyarat}</p>
                <p><strong>Interaksi Utama:</strong> {LEARNING_CONFIG.langkah0.interaksiUtama}</p>
                <p><strong>Model &amp; Batas Kebenaran:</strong> {LEARNING_CONFIG.langkah0.modelDanBatas}</p>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-bold text-slate-900">Miskonsepsi Umum &amp; Bagian Pelurusannya</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {LEARNING_CONFIG.langkah0.miskonsepsi.map((m, i) => (
                    <div key={i} className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200">
                      <p className="font-semibold text-amber-950 text-xs mb-1">Miskonsepsi: &ldquo;{m.salah}&rdquo;</p>
                      <p className="text-xs text-slate-700">{m.luruskan}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'storyboard' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div className="flex items-center gap-2.5">
                  <Presentation className="w-5 h-5 text-sky-600" />
                  <div>
                    <p className="font-bold text-slate-900">Rancangan Slide 16:9 (Canva / PowerPoint)</p>
                    <p className="text-xs text-slate-600">
                      12 slide ramping lengkap dengan navigasi Beranda/Kembali/Lanjut, slide umpan balik Benar/Salah, dan kata kunci aset visual.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {LEARNING_CONFIG.storyboard16x9.map((sl) => (
                  <div key={sl.slideNumber} className="p-4 rounded-xl border border-slate-200 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-bold text-slate-900">
                        Slide {sl.slideNumber}: {sl.title}
                      </h3>
                      <span className="text-xs font-semibold text-sky-700">{sl.babak}</span>
                    </div>
                    <p><strong>Teks Singkat:</strong> {sl.shortText}</p>
                    <p><strong>Visual:</strong> {sl.visualDescription}</p>
                    <p><strong>Elemen Interaktif:</strong> {sl.interactiveElement}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-slate-500 pt-1 border-t border-slate-100">
                      <span><strong>Navigasi:</strong> {sl.navigation}</span>
                      <span><strong>Kata Kunci Aset:</strong> {sl.assetKeywords}</span>
                    </div>
                    <p className="text-xs text-amber-900 bg-amber-50 px-3 py-1.5 rounded-lg">
                      <strong>Catatan Guru:</strong> {sl.teacherNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'panduan' && (
            <div className="space-y-5">
              <div>
                <h3 className="font-bold text-slate-900 mb-3">Urutan Kegiatan Pembelajaran (± 120 Menit)</h3>
                <div className="space-y-2.5">
                  {LEARNING_CONFIG.teacherGuide.timeline.map((t, i) => (
                    <div key={i} className="p-3.5 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="font-bold text-slate-900">{t.phase}</p>
                        <p className="text-xs sm:text-sm text-slate-600">{t.activity}</p>
                      </div>
                      <span className="font-mono-data text-xs font-semibold text-sky-700 shrink-0">{t.duration}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900">Pertanyaan Pemantik Lisan</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                    {LEARNING_CONFIG.teacherGuide.oralQuestions.map((q, i) => (
                      <li key={i}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl border border-slate-200 space-y-2">
                  <h3 className="font-bold text-slate-900">Cara Menilai</h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
                    {LEARNING_CONFIG.teacherGuide.assessmentRubric.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Evaluasi mandiri terhadap prinsip &ldquo;Sederhana tetapi Bermakna&rdquo; dan rujukan Buku Teks IPA Kurikulum Merdeka Kelas 7:
              </p>
              <div className="space-y-2.5">
                {LEARNING_CONFIG.qualityChecklist.map((c, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-900">{c.item}</span>
                  </div>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-slate-600">
                  Butuh versi offline dalam 1 file tunggal? Klik tombol untuk mengunduh Format A (.html mandiri).
                </p>
                <button
                  type="button"
                  onClick={downloadStandaloneHTML}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh File HTML Mandiri</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
