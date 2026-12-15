import { jsPDF } from 'jspdf';
import { LEARNING_CONFIG } from '../data/learningConfig';
import { StudentState } from '../types/learning';

export function computeScore(challengeAnswers: Record<string, string>): {
  score: number;
  maxScore: number;
  correctCount: number;
} {
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;

  for (const q of LEARNING_CONFIG.challenges) {
    maxScore += q.points;
    const chosenId = challengeAnswers[q.id];
    const chosenOption = q.options.find((o) => o.id === chosenId);
    if (chosenOption?.isCorrect) {
      score += q.points;
      correctCount += 1;
    }
  }
  return { score, maxScore, correctCount };
}

export function downloadStudentPDF(state: StudentState): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const maxLineWidth = pageWidth - margin * 2;
  let y = 18;

  const addWrappedText = (text: string, fontSize = 10, isBold = false, color: [number, number, number] = [15, 23, 42]) => {
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, maxLineWidth) as string[];
    for (const line of lines) {
      if (y > 275) {
        doc.addPage();
        y = 18;
      }
      doc.text(line, margin, y);
      y += fontSize * 0.48 + 1.2;
    }
  };

  const addGap = (mm = 3) => {
    y += mm;
  };

  // Header
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageWidth, 28, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text('LAPORAN BELAJAR INTERAKTIF IPA', margin, 12);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`${LEARNING_CONFIG.school} · ${LEARNING_CONFIG.subject}`, margin, 19);
  doc.text('Topik: Reaksi Endoterm, Eksoterm, Suhu, Pemuaian, dan Kalor', margin, 24);

  y = 38;
  const todayStr = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const { score, maxScore, correctCount } = computeScore(state.challengeAnswers);

  // Identitas
  addWrappedText('IDENTITAS PESERTA DIDIK', 11, true, [2, 132, 199]);
  addGap(1);
  addWrappedText(`Nama Lengkap : ${state.nama.trim() || '(Belum diisi)'}`, 10);
  addWrappedText(`Kelas        : ${state.kelas}`, 10);
  addWrappedText(`Sekolah      : ${LEARNING_CONFIG.school}`, 10);
  addWrappedText(`Tanggal      : ${todayStr}`, 10);
  addWrappedText(`Skor Akhir   : ${score} / ${maxScore} (${correctCount} dari ${LEARNING_CONFIG.challenges.length} soal benar)`, 10, true);
  addGap(4);

  // Babak 1
  addWrappedText('BABAK 1 · PREDIKSI AWAL (PEMANTIK)', 11, true, [2, 132, 199]);
  addGap(1);
  const chosenPred =
    LEARNING_CONFIG.pemantik.options.find((o) => o.id === state.predictionChoice)?.label || '(Belum memilih prediksi)';
  addWrappedText(`Pilihan Prediksi: ${chosenPred}`, 10);
  addWrappedText(`Alasan Awal: ${state.predictionReason.trim() || '(Belum menuliskan alasan)'}`, 10);
  addGap(4);

  // Babak 2
  addWrappedText('BABAK 2 · HASIL EKSPLORASI SIMULASI', 11, true, [2, 132, 199]);
  addGap(1);
  const tempC = (
    LEARNING_CONFIG.simulationParams.ambientTempC +
    (state.activitySlider / 100) * LEARNING_CONFIG.simulationParams.maxDeltaTemp
  ).toFixed(1);
  addWrappedText(
    `Posisi Terakhir Slider Aktivitas: ${state.activitySlider > 0 ? `+${state.activitySlider}% (Eksoterm)` : state.activitySlider < 0 ? `${state.activitySlider}% (Endoterm)` : '0% (Setimbang)'} · Suhu Simulasi: ${tempC} °C`,
    10
  );
  addWrappedText(`Catatan Pengamatan Siswa: ${state.observationNotes.trim() || '(Belum ada catatan pengamatan)'}`, 10);
  addGap(4);

  // Babak 4
  addWrappedText('BABAK 4 · JAWABAN TANTANGAN PENERAPAN', 11, true, [2, 132, 199]);
  addGap(1);
  LEARNING_CONFIG.challenges.forEach((q, idx) => {
    const ansId = state.challengeAnswers[q.id];
    const opt = q.options.find((o) => o.id === ansId);
    const status = opt ? (opt.isCorrect ? 'BENAR' : 'KURANG TEPAT') : 'BELUM DIJAWAB';
    addWrappedText(`${idx + 1}. ${q.question} [${status}]`, 9.5, true);
    addWrappedText(`   Jawaban: ${opt ? opt.label : '-'}`, 9.5);
    addGap(1.5);
  });
  addGap(2);

  // Babak 5
  addWrappedText('BABAK 5 · REFLEKSI PEMAHAMAN', 11, true, [2, 132, 199]);
  addGap(1);
  const changeLabel =
    state.predictionChanged === 'berubah'
      ? 'Ya, dugaan awal saya berubah'
      : state.predictionChanged === 'tetap'
      ? 'Tidak, dugaan awal saya sudah tepat'
      : '(Belum dipilih)';
  addWrappedText(`Perbandingan dengan Prediksi Awal: ${changeLabel}`, 10);
  addWrappedText(`Penjelasan Refleksi: ${state.reflectionWhy.trim() || '(Belum diisi)'}`, 10);
  addWrappedText(`Kaitan dengan Kehidupan Sehari-hari: ${state.dailyLifeReflection.trim() || '(Belum diisi)'}`, 10);

  const safeName = (state.nama.trim() || 'siswa').toLowerCase().replace(/[^a-z0-9]+/g, '_');
  doc.save(`Laporan_Lab_Kalor_${safeName}_${state.kelas.replace(/\s+/g, '')}.pdf`);
}

/**
 * Menghasilkan satu file HTML mandiri (Format Keluaran A) sesuai spesifikasi prompt:
 * HTML+CSS+JS inline, objek konfigurasi terpusat, localStorage autosave (try/catch),
 * dan tombol Unduh PDF (jsPDF CDN versi tetap).
 */
export function downloadStandaloneHTML(): void {
  const escapedConfig = JSON.stringify(
    {
      school: LEARNING_CONFIG.school,
      subject: LEARNING_CONFIG.subject,
      title: LEARNING_CONFIG.title,
      ambientTempC: LEARNING_CONFIG.simulationParams.ambientTempC,
      maxDeltaTemp: LEARNING_CONFIG.simulationParams.maxDeltaTemp,
      pemantik: LEARNING_CONFIG.pemantik,
      concepts: LEARNING_CONFIG.conceptScreens,
      challenges: LEARNING_CONFIG.challenges,
      refleksi: LEARNING_CONFIG.refleksi,
    },
    null,
    2
  ).replace(/<\/script>/gi, '<\\/script>');

  const htmlContent = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Simulasi Reaksi Endoterm & Eksoterm — ${LEARNING_CONFIG.school}</title>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js" crossorigin="anonymous"></script>
  <style>
    :root { --bg:#f8fafc; --card:#ffffff; --text:#0f172a; --muted:#475569; --border:#e2e8f0; --endo:#0284c7; --exo:#dc2626; --ok:#059669; }
    * { box-sizing:border-box; }
    body { margin:0; font-family:system-ui,-apple-system,sans-serif; background:var(--bg); color:var(--text); line-height:1.55; }
    header { background:#fff; border-bottom:1px solid var(--border); padding:14px 20px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; }
    .brand { font-weight:800; font-size:18px; }
    .nav { display:flex; gap:8px; flex-wrap:wrap; }
    .nav button { background:transparent; border:1px solid var(--border); padding:8px 14px; border-radius:8px; cursor:pointer; font-weight:600; color:var(--muted); min-height:42px; }
    .nav button.active { background:#0f172a; color:#fff; border-color:#0f172a; }
    main { max-width:1040px; margin:24px auto; padding:0 16px 48px; }
    .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:24px; margin-bottom:20px; }
    h1,h2,h3 { margin-top:0; }
    .grid-2 { display:grid; grid-template-columns:1.25fr 1fr; gap:20px; }
    @media(max-width:768px){ .grid-2 { grid-template-columns:1fr; } }
    label { display:block; font-weight:600; margin-bottom:6px; font-size:14px; }
    input[type=text], select, textarea { width:100%; padding:10px 12px; border:1px solid #cbd5e1; border-radius:8px; font:inherit; margin-bottom:14px; }
    .btn { background:#0f172a; color:#fff; border:none; padding:11px 18px; border-radius:8px; font-weight:600; cursor:pointer; min-height:44px; }
    .btn.secondary { background:#f1f5f9; color:#0f172a; border:1px solid var(--border); }
    .opt { display:block; width:100%; text-align:left; padding:12px 14px; border:1px solid var(--border); border-radius:10px; background:#fff; margin-bottom:10px; cursor:pointer; font:inherit; }
    .opt.selected { border-color:#0284c7; background:#f0f9ff; font-weight:600; }
    .metrics { display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin:14px 0; }
    .metric { background:#f8fafc; border:1px solid var(--border); border-radius:10px; padding:10px; text-align:center; font-variant-numeric:tabular-nums; }
    .metric strong { display:block; font-size:18px; }
    .feedback { padding:12px 14px; border-radius:10px; margin-top:10px; font-size:14px; }
    .feedback.ok { background:#ecfdf5; border:1px solid #a7f3d0; color:#065f46; }
    .feedback.warn { background:#fffbeb; border:1px solid #fde68a; color:#92400e; }
    .hidden { display:none; }
    @media (prefers-reduced-motion: reduce) { * { transition:none !important; animation:none !important; } }
  </style>
</head>
<body>
  <header>
    <div class="brand">🧪 Lab Kalor IPA · ${LEARNING_CONFIG.school}</div>
    <nav class="nav" id="nav-tabs"></nav>
    <button class="btn" id="btn-pdf">Unduh PDF</button>
  </header>
  <main id="app"></main>

  <script>
    // OBJEK KONFIGURASI TERPUSAT (MUDAH DIEDIT GURU)
    const CONFIG = ${escapedConfig};
    const STORAGE_KEY = 'lab_kalor_mandiri_v1';

    let state = {
      babak: 0,
      nama: '',
      kelas: 'VII A',
      predictionChoice: '',
      predictionReason: '',
      activitySlider: 0,
      observationNotes: '',
      conceptIdx: 0,
      answers: {},
      predictionChanged: '',
      reflectionWhy: '',
      dailyLife: ''
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) state = { ...state, ...JSON.parse(saved) };
    } catch (e) {}

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    }

    const BABAKS = ['1. Pemantik', '2. Eksplorasi', '3. Konsep', '4. Penerapan', '5. Refleksi'];

    function renderNav() {
      const nav = document.getElementById('nav-tabs');
      nav.innerHTML = BABAKS.map((b, i) =>
        '<button class="' + (state.babak === i ? 'active' : '') + '" onclick="goBabak(' + i + ')">' + b + '</button>'
      ).join('');
    }

    window.goBabak = function(i) {
      state.babak = i;
      saveState();
      render();
    };

    function calcTemps(slider) {
      const c = CONFIG.ambientTempC + (slider / 100) * CONFIG.maxDeltaTemp;
      const r = (4/5) * c;
      const f = (9/5) * c + 32;
      const k = c + 273;
      return { c: c.toFixed(1), r: r.toFixed(1), f: f.toFixed(1), k: k.toFixed(1) };
    }

    function render() {
      renderNav();
      const el = document.getElementById('app');
      if (state.babak === 0) {
        el.innerHTML = \`
          <div class="card">
            <p style="color:#0284c7;font-weight:700;font-size:13px;margin:0 0 6px">\${CONFIG.pemantik.kicker}</p>
            <h1>\${CONFIG.pemantik.headline}</h1>
            <p>\${CONFIG.pemantik.story}</p>
            <div class="grid-2">
              <div>
                <label>Nama Lengkap</label>
                <input type="text" id="inp-nama" value="\${state.nama}" placeholder="Contoh: Raka Pratama" />
              </div>
              <div>
                <label>Kelas</label>
                <select id="inp-kelas">
                  \${['VII A','VII B','VII C','VII D','VII E','VII F','VII G','VII H'].map(k => '<option ' + (state.kelas===k?'selected':'') + '>' + k + '</option>').join('')}
                </select>
              </div>
            </div>
            <label>\${CONFIG.pemantik.question}</label>
            \${CONFIG.pemantik.options.map(o => '<button class="opt ' + (state.predictionChoice===o.id?'selected':'') + '" onclick="pickPred(\\'' + o.id + '\\')">' + o.label + '</button>').join('')}
            <label>Alasan singkat dugaanmu:</label>
            <textarea id="inp-reason" rows="2" placeholder="Tuliskan alasanmu...">\${state.predictionReason}</textarea>
            <button class="btn" onclick="goBabak(1)">Lanjut ke Eksplorasi Simulasi →</button>
          </div>\`;
        document.getElementById('inp-nama').oninput = e => { state.nama = e.target.value; saveState(); };
        document.getElementById('inp-kelas').onchange = e => { state.kelas = e.target.value; saveState(); };
        document.getElementById('inp-reason').oninput = e => { state.predictionReason = e.target.value; saveState(); };
      } else if (state.babak === 1) {
        const t = calcTemps(state.activitySlider);
        const mode = state.activitySlider < -5 ? 'ENDOTERM (Menyerap Kalor ←)' : state.activitySlider > 5 ? 'EKSOTERM (Melepas Kalor →)' : 'SETIMBANG (Tidak ada kalor neto)';
        const color = state.activitySlider < -5 ? '#0284c7' : state.activitySlider > 5 ? '#dc2626' : '#059669';
        const expansionMm = (100 + (parseFloat(t.c) - 27) * 0.35).toFixed(1);
        el.innerHTML = \`
          <div class="card">
            <h2>Simulasi Slider Aktivitas Endoterm & Eksoterm</h2>
            <p style="font-size:13px;color:#475569">Data Simulasi (Model Ideal: wadah terisolasi parsial, suhu ruang awal 27°C).</p>
            <div class="grid-2">
              <div style="border:1px solid var(--border);border-radius:12px;padding:18px;text-align:center">
                <div style="font-weight:800;color:\${color};font-size:17px;margin-bottom:10px">\${mode}</div>
                <svg viewBox="0 0 260 170" width="100%" style="max-width:320px">
                  <rect x="75" y="25" width="110" height="120" rx="10" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
                  <rect x="79" y="65" width="102" height="76" rx="6" fill="\${state.activitySlider < -5 ? '#bae6fd' : state.activitySlider > 5 ? '#fecaca' : '#d1fae5'}"/>
                  <text x="130" y="108" text-anchor="middle" font-size="16" font-weight="700" fill="#0f172a">\${t.c} °C</text>
                  \${state.activitySlider < -5 ? '<text x="35" y="105" font-size="13" font-weight="700" fill="#0284c7">→ Q Masuk</text>' : ''}
                  \${state.activitySlider > 5 ? '<text x="192" y="105" font-size="13" font-weight="700" fill="#dc2626">Q Keluar →</text>' : ''}
                </svg>
                <div class="metrics">
                  <div class="metric"><span>Celcius</span><strong>\${t.c} °C</strong></div>
                  <div class="metric"><span>Reamur</span><strong>\${t.r} °R</strong></div>
                  <div class="metric"><span>Fahrenheit</span><strong>\${t.f} °F</strong></div>
                  <div class="metric"><span>Kelvin</span><strong>\${t.k} K</strong></div>
                </div>
                <p style="font-size:14px">Panjang Batang Uji (Pemuaian): <strong>\${expansionMm} mm</strong></p>
              </div>
              <div>
                <label>Slider Aktivitas Reaksi (\${state.activitySlider}%)</label>
                <input type="range" min="-100" max="100" value="\${state.activitySlider}" id="slider-act" style="width:100%" />
                <div style="display:flex;justify-content:space-between;font-size:12px;color:#475569;margin-bottom:14px">
                  <span>-100% Endoterm</span><span>0% Setimbang</span><span>+100% Eksoterm</span>
                </div>
                <label>Catat Hasil Pengamatanmu:</label>
                <textarea id="inp-obs" rows="4" placeholder="Apa yang terjadi pada arah panah kalor, suhu, dan panjang batang saat slider digeser ke kiri & kanan?">\${state.observationNotes}</textarea>
                <button class="btn" onclick="goBabak(2)">Lanjut ke Penjelasan Konsep →</button>
              </div>
            </div>
          </div>\`;
        document.getElementById('slider-act').oninput = e => { state.activitySlider = Number(e.target.value); saveState(); render(); };
        document.getElementById('inp-obs').oninput = e => { state.observationNotes = e.target.value; saveState(); };
      } else if (state.babak === 2) {
        const c = CONFIG.concepts[state.conceptIdx];
        el.innerHTML = \`
          <div class="card">
            <p style="color:#0284c7;font-weight:700;font-size:13px">\${c.kicker}</p>
            <h2>\${c.title}</h2>
            <p>\${c.summary}</p>
            <div style="background:#f1f5f9;padding:12px 16px;border-radius:10px;font-family:monospace;font-weight:700;margin-bottom:14px">\${c.formula}</div>
            <ul>\${c.keyPoints.map(k => '<li>' + k + '</li>').join('')}</ul>
            <div class="feedback warn"><strong>\${c.misconceptionLabel}</strong> \${c.misconceptionText}</div>
            <div style="display:flex;justify-content:space-between;margin-top:18px">
              <button class="btn secondary" onclick="stepConcept(-1)">← Sebelumnya</button>
              <button class="btn" onclick="stepConcept(1)">\${state.conceptIdx < CONFIG.concepts.length-1 ? 'Konsep Berikutnya →' : 'Mulai Tantangan →'}</button>
            </div>
          </div>\`;
      } else if (state.babak === 3) {
        el.innerHTML = CONFIG.challenges.map((q, idx) => {
          const picked = state.answers[q.id];
          const opt = q.options.find(o => o.id === picked);
          return \`
            <div class="card">
              <p style="color:#0284c7;font-weight:700;font-size:13px">Tantangan \${idx+1} · \${q.category}</p>
              <p>\${q.scenario}</p>
              <h3>\${q.question}</h3>
              \${q.options.map(o => '<button class="opt ' + (picked===o.id?'selected':'') + '" onclick="pickAns(\\'' + q.id + '\\',\\'' + o.id + '\\')">' + o.label + '</button>').join('')}
              \${opt ? '<div class="feedback ' + (opt.isCorrect?'ok':'warn') + '"><strong>' + (opt.isCorrect?'✓ Tepat: ':'⚠ Penjelasan: ') + '</strong>' + opt.feedback + '</div>' : ''}
            </div>\`;
        }).join('') + '<button class="btn" onclick="goBabak(4)">Lanjut ke Refleksi →</button>';
      } else {
        const predLabel = (CONFIG.pemantik.options.find(o => o.id === state.predictionChoice) || {}).label || '(Belum diisi)';
        el.innerHTML = \`
          <div class="card">
            <h2>Refleksi Pemahaman</h2>
            <div class="feedback warn"><strong>Prediksi Awalmu:</strong> \${predLabel}<br/><em>Alasan: \${state.predictionReason || '-'}</em></div>
            <label style="margin-top:14px">\${CONFIG.refleksi.question1}</label>
            <select id="inp-chg">
              <option value="">-- Pilih --</option>
              <option value="berubah" \${state.predictionChanged==='berubah'?'selected':''}>Ya, dugaan saya berubah setelah melihat simulasi</option>
              <option value="tetap" \${state.predictionChanged==='tetap'?'selected':''}>Tidak, dugaan saya tetap dan terbukti benar</option>
            </select>
            <textarea id="inp-why" rows="3" placeholder="Jelaskan mengapa...">\${state.reflectionWhy}</textarea>
            <label>\${CONFIG.refleksi.question2}</label>
            <textarea id="inp-daily" rows="3" placeholder="Tuliskan contoh nyata di rumah atau sekolah...">\${state.dailyLife}</textarea>
            <button class="btn" onclick="downloadPDF()">Unduh Laporan PDF</button>
          </div>\`;
        document.getElementById('inp-chg').onchange = e => { state.predictionChanged = e.target.value; saveState(); };
        document.getElementById('inp-why').oninput = e => { state.reflectionWhy = e.target.value; saveState(); };
        document.getElementById('inp-daily').oninput = e => { state.dailyLife = e.target.value; saveState(); };
      }
    }

    window.pickPred = function(id) { state.predictionChoice = id; saveState(); render(); };
    window.pickAns = function(qid, oid) { state.answers[qid] = oid; saveState(); render(); };
    window.stepConcept = function(d) {
      if (state.conceptIdx + d >= CONFIG.concepts.length) { goBabak(3); return; }
      state.conceptIdx = Math.max(0, state.conceptIdx + d);
      saveState(); render();
    };

    window.downloadPDF = function() {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      let score = 0;
      CONFIG.challenges.forEach(q => {
        const o = q.options.find(x => x.id === state.answers[q.id]);
        if (o && o.isCorrect) score += q.points;
      });
      doc.setFontSize(14);
      doc.text('Laporan Simulasi Endoterm & Eksoterm - ' + CONFIG.school, 14, 20);
      doc.setFontSize(11);
      doc.text('Nama: ' + (state.nama || '-') + ' | Kelas: ' + state.kelas, 14, 32);
      doc.text('Tanggal: ' + new Date().toLocaleDateString('id-ID'), 14, 40);
      doc.text('Skor Penerapan: ' + score + ' / 100', 14, 48);
      doc.text('Catatan Eksplorasi: ' + (state.observationNotes || '-'), 14, 60, { maxWidth: 180 });
      doc.text('Refleksi: ' + (state.reflectionWhy || '-'), 14, 85, { maxWidth: 180 });
      doc.text('Contoh Sehari-hari: ' + (state.dailyLife || '-'), 14, 110, { maxWidth: 180 });
      doc.save('Laporan_Lab_Kalor.pdf');
    };

    document.getElementById('btn-pdf').onclick = window.downloadPDF;
    render();
  </script>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Simulasi_Endoterm_Eksoterm_SMPN10Jember.html';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
