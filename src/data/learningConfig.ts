import { ChallengeQuestion, ConceptScreen, SlideStoryboard, StudentState } from '../types/learning';

export const ASSETS = {
  ahliKimiaPhoto: '/assets/aistudio/lab_IPA_7_Suhu_Kalor_af577c30.png',
  backsoundAudio:
    '/assets/aistudio/LAGU_MUSIK_HARI_MERDEKA__17-AGUSTUS-1945_KARAOKE__UNTUK_UPACARA_17_AGUSTUS_IRANGAN_MUSIK_AGUSTUS_737d7313.mp3',
};

export const STORAGE_KEY = 'lab_kalor_smpn10_jember_v1';

export const INITIAL_STUDENT_STATE: StudentState = {
  nama: '',
  kelas: 'VII A',
  missionStarted: false,
  currentBabak: 'pemantik',
  predictionChoice: '',
  predictionReason: '',
  activitySlider: 0,
  selectedMedium: 'kompres',
  expansionMaterial: 'gas',
  blackHotMass: 200,
  blackHotTemp: 80,
  blackColdMass: 200,
  blackColdTemp: 20,
  observationNotes: '',
  exploredMarkers: {
    endoterm: false,
    eksoterm: false,
    pemuaian: false,
    azasBlack: false,
  },
  conceptSlideIndex: 0,
  challengeAnswers: {},
  predictionChanged: '',
  reflectionWhy: '',
  dailyLifeReflection: '',
  completedAt: '',
};

/**
 * KONFIGURASI TERPUSAT MEDIA PEMBELAJARAN
 * Guru dapat mengubah teks, soal, kunci jawaban, dan parameter simulasi di objek ini.
 */
export const LEARNING_CONFIG = {
  school: 'SMP Negeri 10 Jember',
  subject: 'IPA · Kelas 7 · Fase D',
  duration: '± 120 Menit',
  title: 'Simulasi Reaksi Endoterm dan Eksoterm',
  subtitle: 'Suhu, Pemuaian, Kalor, dan Kestabilan Suhu Tubuh',
  mascotName: 'Bu Soesy',
  audioTitle: 'Backsound Misi: Hari Merdeka (Instrumental)',

  learningObjectives: [
    '3.1 Menggunakan termometer untuk mengukur suhu zat dengan tepat.',
    '3.2 Mengkonversi skala termometer Celcius ke Reamur, Fahrenheit, dan Kelvin.',
    '3.3 Menyelidiki proses pemuaian pada zat padat, cair, dan gas.',
    '3.4 Menyelidiki pengaruh kalor terhadap perubahan suhu, wujud zat, penguapan, dan Azas Black.',
    '3.5 Menyelidiki perpindahan kalor (konduksi, konveksi, radiasi) serta mekanisme menjaga kestabilan suhu tubuh manusia dan hewan.',
  ],

  langkah0: {
    konsepInti:
      'Kalor selalu berpindah dari sistem bersuhu lebih tinggi ke suhu lebih rendah; arah aliran kalor (diserap pada proses endoterm atau dilepas pada proses eksoterm) menentukan perubahan suhu, pemuaian zat, perubahan wujud, hingga kestabilan suhu tubuh.',
    subkonsep: [
      '1. Pengukuran suhu dan konversi skala termometer (°C, °R, °F, K).',
      '2. Arah aliran kalor pada reaksi endoterm (serap kalor) vs eksoterm (lepas kalor) dan dampaknya terhadap pemuaian zat padat, cair, dan gas.',
      '3. Kalor pengubah suhu (Q = m·c·ΔT), perubahan wujud, faktor penguapan, dan kesetimbangan Azas Black (Q_lepas = Q_terima).',
      '4. Perpindahan kalor (konduksi, konveksi, radiasi) dan regulasi suhu tubuh manusia serta hewan.',
    ],
    prasyarat:
      'Siswa kelas 7 sudah mengenal konsep dasar energi, wujud zat (padat, cair, gas), partikel penyusun zat, serta mampu melakukan operasi perbandingan pecahan sederhana.',
    miskonsepsi: [
      {
        salah: 'Benda dingin "mengirimkan hawa dingin" ke tangan kita.',
        luruskan:
          'Diluruskan di Babak 2 & 3: Yang berpindah hanyalah kalor (panas) dari tangan kita yang lebih hangat masuk ke benda dingin (proses endoterm).',
      },
      {
        salah: 'Suhu sama dengan kalor.',
        luruskan:
          'Diluruskan di Babak 3.1: Suhu adalah ukuran derajat panas (energi kinetik rata-rata partikel), sedangkan kalor adalah energi panas yang berpindah karena beda suhu.',
      },
      {
        salah: 'Saat es mencair atau air mendidih, suhunya terus naik.',
        luruskan:
          'Diluruskan di Babak 3.3: Selama perubahan wujud berlangsung, kalor dipakai untuk memutus/mengatur ikatan partikel sehingga suhu tetap konstan.',
      },
      {
        salah: 'Jaket tebal menghasilkan panas untuk tubuh.',
        luruskan:
          'Diluruskan di Babak 3.4: Jaket hanya bersifat isolator yang memerangkap udara agar kalor tubuh tidak cepat lepas ke lingkungan.',
      },
    ],
    modelDanBatas:
      'Model visual menggunakan gelas reaksi dengan partikel bergerak dan panah aliran kalor berlabel satuan (°C, °R, °F, K, mm, Joule). Batas model: wadah disimulasikan terisolasi parsial dari meja laboratorium sehingga perubahan suhu murni sebanding dengan slider aktivitas reaksi; di dunia nyata, laju reaksi melambat seiring habisnya pereaksi dan sebagian kalor hilang ke udara.',
    interaksiUtama:
      'Slider Aktivitas Reaksi (-100% Endoterm hingga +100% Eksoterm): satu gerakan menggeser langsung membalik arah panah kalor, mengubah kecepatan gerak partikel, menggeser bacaan termometer 4 skala sekaligus, dan memicu pemuaian atau penyusutan zat.',
  },

  babakLabels: [
    { id: 'pemantik', number: '1', label: 'Pemantik' },
    { id: 'eksplorasi', number: '2', label: 'Eksplorasi' },
    { id: 'konsep', number: '3', label: 'Konsep' },
    { id: 'penerapan', number: '4', label: 'Penerapan' },
    { id: 'refleksi', number: '5', label: 'Refleksi' },
  ] as const,

  pemantik: {
    kicker: 'Fenomena Nyata · Lapangan SMP Negeri 10 Jember',
    headline: 'Dua Kantong Ajaib Saat Upacara di Hari Terik',
    story:
      'Bayangkan selesai upacara di lapangan SMP Negeri 10 Jember yang terik. Tim PMR memegang dua kantong eksperimen: Kantong A (kompres dingin instan untuk teman yang kepanasan) dan Kantong B (penghangat tangan instan). Saat keduanya diremas untuk memicu reaksi di dalamnya, tanganmu menyentuh permukaan kedua kantong tersebut.',
    question:
      'Menurut dugaan awalmu, ke mana arah kalor (energi panas) berpindah ketika kamu memegang Kantong A yang terasa dingin?',
    options: [
      {
        id: 'dingin_ke_tangan',
        label: 'Hawa dingin keluar dari Kantong A lalu masuk ke telapak tanganku.',
      },
      {
        id: 'kalor_tangan_ke_kantong',
        label: 'Kalor dari telapak tanganku berpindah masuk ke dalam Kantong A karena reaksinya menyerap kalor.',
      },
      {
        id: 'tidak_ada_perpindahan',
        label: 'Tidak ada kalor yang berpindah, kantong hanya berubah warna saja.',
      },
    ],
    mascotHint:
      'Jangan takut salah! Pilih dugaan awalmu dulu dan tuliskan alasannya. Nanti kita buktikan lewat simulasi lab.',
  },

  simulationParams: {
    ambientTempC: 27, // Suhu ruang lab di Jember (°C)
    minActivity: -100,
    maxActivity: 100,
    maxDeltaTemp: 45, // ±45°C dari suhu ruang -> rentang -18°C s.d. +72°C
    baseLengthMm: 100,
  },

  conceptScreens: [
    {
      id: 'c1',
      title: 'Suhu, Termometer, dan Konversi Skala',
      kicker: 'Konsep 1 dari 4 · TP 3.1 & 3.2',
      summary:
        'Suhu menyatakan derajat panas suatu benda dan diukur dengan termometer (memanfaatkan sifat pemuaian cairan atau sensor digital). Empat skala termometer yang umum digunakan dapat dikonversi dengan perbandingan titik tetap bawah dan atas.',
      formula: 'C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5',
      formulaNote: 'Titik didih air: 100°C = 80°R = 212°F = 373 K · Titik lebur es: 0°C = 0°R = 32°F = 273 K',
      keyPoints: [
        'Satuan Internasional (SI) suhu adalah Kelvin (K), bukan Celcius (°C).',
        'R = (4/5) × C | F = (9/5) × C + 32 | K = C + 273.',
        'Indra peraba (tangan) tidak akurat untuk mengukur suhu karena bersifat relatif.',
      ],
      misconceptionLabel: 'Ternyata...',
      misconceptionText:
        'Suhu bukan jumlah kalor! Secangkir air 80°C dan seember air 80°C punya suhu sama, tetapi seember air menyimpan energi kalor jauh lebih banyak karena massanya lebih besar.',
      visualType: 'thermometer',
    },
    {
      id: 'c2',
      title: 'Reaksi Endoterm, Eksoterm, dan Pemuaian Zat',
      kicker: 'Konsep 2 dari 4 · Inti & TP 3.3',
      summary:
        'Reaksi endoterm menyerap kalor dari lingkungan ke dalam sistem sehingga lingkungan/termometer menjadi lebih dingin. Reaksi eksoterm melepas kalor dari sistem ke lingkungan sehingga suhu lingkungan naik. Perubahan suhu ini membuat partikel bergerak lebih lambat atau lebih cepat.',
      formula: 'ΔL = L₀ · α · ΔT  (Pemuaian Panjang Zat Padat)',
      formulaNote: 'Pada kenaikan suhu (ΔT) yang sama: Pemuaian Gas > Pemuaian Cair > Pemuaian Padat.',
      keyPoints: [
        'Endoterm: Kalor masuk (Lingkungan → Sistem), suhu larutan turun, udara sekitar menyusut.',
        'Eksoterm: Kalor keluar (Sistem → Lingkungan), suhu larutan naik, benda sekitar memuai.',
        'Celah rel kereta api dan bimetal memanfaatkan prinsip pemuaian zat padat.',
      ],
      misconceptionLabel: 'Ternyata...',
      misconceptionText:
        'Benda dingin seperti kompres es tidak pernah "mengirimkan dingin" ke tanganmu! Rasa dingin muncul karena kalor dari tanganmu diserap masuk ke kantong kompres (endoterm).',
      visualType: 'endo_exo',
    },
    {
      id: 'c3',
      title: 'Kalor, Perubahan Wujud, Penguapan, dan Azas Black',
      kicker: 'Konsep 3 dari 4 · TP 3.4',
      summary:
        'Kalor dapat mengubah suhu benda (Q = m · c · ΔT) maupun mengubah wujud zat tanpa mengubah suhu. Saat dua zat berbeda suhu dicampur, kalor yang dilepas zat panas sama dengan kalor yang diterima zat dingin.',
      formula: 'Q = m · c · ΔT   |   Azas Black: Q_lepas = Q_terima',
      formulaNote: '4 Cara mempercepat penguapan: memanaskan, memperluas permukaan, meniupkan udara, mengurangi tekanan.',
      keyPoints: [
        'Perubahan wujud yang menyerap kalor (endoterm): mencair, menguap, menyublim.',
        'Perubahan wujud yang melepas kalor (eksoterm): membeku, mengembun, mengkristal.',
        'Azas Black: m₁ · c₁ · (T₁ − T_campur) = m₂ · c₂ · (T_campur − T₂).',
      ],
      misconceptionLabel: 'Ternyata...',
      misconceptionText:
        'Ketika es sedang mencair di gelas (0°C) atau air mendidih (100°C), suhu termometer berhenti naik meskipun dipanaskan! Kalornya dipakai untuk mengubah ikatan wujud zat.',
      visualType: 'phase_black',
    },
    {
      id: 'c4',
      title: 'Perpindahan Kalor dan Kestabilan Suhu Tubuh',
      kicker: 'Konsep 4 dari 4 · TP 3.5',
      summary:
        'Kalor berpindah melalui tiga cara: konduksi (lewat zat padat tanpa partikel berpindah), konveksi (aliran fluida cair/gas), dan radiasi (tanpa medium). Manusia dan hewan menjaga suhu tubuh stabil lewat mekanisme termoregulasi.',
      formula: 'Suhu Normal Tubuh Manusia ≈ 36,5°C – 37,5°C',
      formulaNote: 'Konduktor: logam (besi, tembaga) · Isolator: kayu, plastik, udara terperangkap.',
      keyPoints: [
        'Saat kepanasan: pembuluh darah melebar dan tubuh berkeringat. Keringat menguap (endoterm) dengan menyerap kalor dari kulit.',
        'Saat kedinginan: tubuh menggigil (otot berkontraksi menghasilkan panas/eksoterm) dan pori-pori mengecil.',
        'Hewan beradaptasi: anjing menjulurkan lidah (penguapan), gajah mengibaskan telinga (radiasi & konveksi).',
      ],
      misconceptionLabel: 'Ternyata...',
      misconceptionText:
        'Jaket tebal tidak menciptakan panas! Jaket berfungsi sebagai isolator yang memerangkap udara agar kalor tubuh kita tidak berpindah ke udara luar yang dingin.',
      visualType: 'transfer_body',
    },
  ] as ConceptScreen[],

  challenges: [
    {
      id: 'q1',
      category: 'Endoterm & Perpindahan Kalor',
      scenario:
        'Setelah berlari keliling lapangan SMPN 10 Jember, kulit Raka berkeringat. Saat angin sepoi-sepoi bertiup, tubuh Raka terasa sejuk jauh lebih cepat.',
      question: 'Mengapa tiupan angin membuat tubuh Raka terasa sejuk?',
      points: 25,
      options: [
        {
          id: 'a',
          label: 'Angin meniup hawa dingin dari udara masuk ke pori-pori kulit Raka.',
          isCorrect: false,
          feedback:
            'Kurang tepat. Dingin bukanlah zat yang berpindah masuk. Yang terjadi adalah perpindahan kalor keluar dari kulit.',
        },
        {
          id: 'b',
          label:
            'Angin mempercepat penguapan keringat; penguapan bersifat endoterm sehingga menyerap kalor dari kulit.',
          isCorrect: true,
          feedback:
            'Tepat sekali! Menguap adalah perubahan wujud cair ke gas yang menyerap kalor (endoterm). Tiupan angin mempercepat penguapan sehingga kalor kulit cepat terserap.',
        },
        {
          id: 'c',
          label: 'Keringat mengalami reaksi eksoterm sehingga melepaskan rasa dingin ke udara.',
          isCorrect: false,
          feedback:
            'Terbalik. Reaksi eksoterm melepaskan kalor (panas), bukan menyerap kalor. Penguapan keringat membutuhkan kalor dari kulit (endoterm).',
        },
      ],
    },
    {
      id: 'q2',
      category: 'Konversi Skala Termometer',
      scenario:
        'Pada simulasi reaksi eksoterm di laboratorium IPA, termometer Celcius menunjukkan suhu larutan naik menjadi 45°C.',
      question: 'Berapakah suhu tersebut jika dinyatakan dalam skala Reamur (°R) dan Kelvin (K)?',
      points: 25,
      options: [
        {
          id: 'a',
          label: '36°R dan 318 K',
          isCorrect: true,
          feedback:
            'Benar! R = (4/5) × 45 = 36°R, dan K = 45 + 273 = 318 K. Kamu sudah menguasai konversi skala termometer.',
        },
        {
          id: 'b',
          label: '56°R dan 318 K',
          isCorrect: false,
          feedback:
            'Hati-hati pada perbandingan Reamur: skala R hanya sampai 80, sehingga R = (4/5) × C, bukan (5/4) × C. Nilai R seharusnya 36°R.',
        },
        {
          id: 'c',
          label: '36°R dan 228 K',
          isCorrect: false,
          feedback:
            'Skala Reamur benar (36°R), namun untuk Kelvin seharusnya ditambah 273 (45 + 273 = 318 K), bukan dikurangi.',
        },
      ],
    },
    {
      id: 'q3',
      category: 'Pemuaian Zat Padat & Gas',
      scenario:
        'Sebuah tutup botol logam sangat sulit dibuka. Bu Guru menyarankan untuk menyiram bagian tutup logam sebentar dengan air hangat.',
      question: 'Mengapa cara tersebut efektif membuka tutup botol yang macet?',
      points: 25,
      options: [
        {
          id: 'a',
          label: 'Air hangat menyerap kalor dari tutup logam sehingga logam menyusut.',
          isCorrect: false,
          feedback:
            'Air hangat bersuhu lebih tinggi, jadi ia justru memberikan (melepas) kalor ke tutup logam, bukan menyerapnya.',
        },
        {
          id: 'b',
          label:
            'Tutup logam menerima kalor dan memuai lebih cepat daripada kaca botol sehingga tutup menjadi longgar.',
          isCorrect: true,
          feedback:
            'Benar! Logam punya koefisien muai lebih besar daripada kaca. Saat menerima kalor dari air hangat, logam memuai lebih besar dan tutup botol pun longgar.',
        },
        {
          id: 'c',
          label: 'Kaca botol menyusut saat terkena air hangat sehingga diameternya mengecil.',
          isCorrect: false,
          feedback:
            'Kaca juga menerima kalor dan memuai sedikit, tidak menyusut. Kuncinya adalah logam memuai lebih cepat dan lebih besar daripada kaca.',
        },
      ],
    },
    {
      id: 'q4',
      category: 'Azas Black',
      scenario:
        'Dina mencampur 200 gram air teh panas bersuhu 70°C dengan 200 gram air dingin bersuhu 30°C di dalam gelas terisolasi.',
      question: 'Berapakah suhu akhir campuran air teh tersebut menurut Azas Black?',
      points: 25,
      options: [
        {
          id: 'a',
          label: '40°C karena air dingin lebih kuat menurunkan suhu',
          isCorrect: false,
          feedback:
            'Karena massa dan jenis zatnya sama (sama-sama 200 g air), kalor jenis c sama, sehingga suhu campuran tepat berada di tengah-tengah.',
        },
        {
          id: 'b',
          label: '50°C karena Q_lepas = Q_terima dan massa kedua air sama besar',
          isCorrect: true,
          feedback:
            'Tepat! Dengan Azas Black: 200·c·(70 − Tc) = 200·c·(Tc − 30), maka 70 − Tc = Tc − 30 → 2Tc = 100 → Tc = 50°C.',
        },
        {
          id: 'c',
          label: '100°C karena kedua suhu dijumlahkan',
          isCorrect: false,
          feedback:
            'Suhu campuran tidak pernah lebih tinggi dari suhu benda terpanas atau lebih rendah dari benda terdingin. Suhu akhir berada di antara 30°C dan 70°C.',
        },
      ],
    },
  ] as ChallengeQuestion[],

  refleksi: {
    question1: 'Bandingkan dengan prediksi awalmu di Babak 1. Apakah dugaanmu berubah setelah mencoba simulasi? Jelaskan mengapa!',
    question2:
      'Berikan 1 contoh peristiwa endoterm atau eksoterm (atau perpindahan kalor) yang kamu temui di rumah/sekolah hari ini beserta arah aliran kalornya!',
  },

  storyboard16x9: [
    {
      slideNumber: 1,
      title: 'Sampul Misi Lab IPA SMPN 10 Jember',
      babak: 'Pembuka',
      shortText: 'Simulasi Reaksi Endoterm & Eksoterm: Suhu, Pemuaian, dan Kalor (Kelas 7 Fase D).',
      visualDescription:
        'Foto Laboratorium Fisika SMP Negeri 10 Jember di kanan, avatar Bu Soesy & tombol besar "Mulai Misi" di kiri. Palet putih bersih dengan aksen biru dan merah-oranye.',
      interactiveElement: 'Tombol Trigger Audio Backsound (Playful Loop) + Hyperlink ke Slide 2.',
      navigation: 'Tombol: Mulai Misi → Slide 2 | Panduan Guru → Slide 12',
      assetKeywords: 'laboratorium IPA SMP, termometer digital, gelas kimia',
      teacherNote: 'Putar backsound saat membuka pelajaran untuk membangun suasana antusias sebelum apersepsi.',
    },
    {
      slideNumber: 2,
      title: 'Pemantik: Dua Kantong Ajaib Saat Upacara',
      babak: 'Babak 1 · Pemantik',
      shortText: 'Saat memegang kompres dingin instan di lapangan sekolah yang terik, ke mana arah aliran kalor?',
      visualDescription:
        'Ilustrasi telapak tangan menyentuh Kantong A (Kompres Dingin) dan Kantong B (Penghangat Tangan) dengan tanda tanya besar di tengah.',
      interactiveElement: '3 Tombol Pilihan Prediksi Awal (klik mengunci pilihan siswa atau polling kelas).',
      navigation: 'Beranda (Slide 1) | Lanjut ke Eksplorasi (Slide 3)',
      assetKeywords: 'kompres dingin instan, tangan upacara sekolah, ilustrasi tanda tanya',
      teacherNote: 'Minta siswa mengangkat tangan sesuai prediksi A, B, atau C sebelum membuka simulasi.',
    },
    {
      slideNumber: 3,
      title: 'Eksplorasi: Slider Aktivitas Endoterm vs Eksoterm',
      babak: 'Babak 2 · Eksplorasi',
      shortText: 'Geser aktivitas ke kiri (Endoterm) atau kanan (Eksoterm). Amati arah panah kalor, gerak partikel, dan suhu 4 skala!',
      visualDescription:
        'Dua zona: kiri berupa animasi gelas reaksi + termometer °C/°R/°F/K + indikator pemuaian; kanan berupa slider aktivitas (-100% s.d. +100%).',
      interactiveElement: 'Slider interaktif (atau tombol state Endoterm Kuat / Setimbang / Eksoterm Kuat di PowerPoint Morph).',
      navigation: 'Kembali (Slide 2) | Eksplorasi Pemuaian (Slide 4) | Lanjut Konsep (Slide 5)',
      assetKeywords: 'diagram reaksi endoterm eksoterm, panah panas masuk keluar, termometer 4 skala',
      teacherNote: 'Gunakan transisi Morph di PowerPoint/Canva jika mengekspor ke presentasi statis untuk efek pergeseran slider.',
    },
    {
      slideNumber: 4,
      title: 'Eksplorasi Lanjutan: Pemuaian & Azas Black',
      babak: 'Babak 2 · Eksplorasi',
      shortText: 'Kalor membuat partikel bergerak lebih cepat dan jarak antarpartikel melebar (memuai). Saat dicampur, Q_lepas = Q_terima.',
      visualDescription:
        '3 kolom perbandingan pemuaian (Padat: rel kereta, Cair: raksa termometer, Gas: balon mengembang) dan skema pencampuran air panas + dingin.',
      interactiveElement: 'Klik tab Padat / Cair / Gas untuk memunculkan animasi pembesaran ukuran.',
      navigation: 'Kembali (Slide 3) | Lanjut Penjelasan Konsep (Slide 5)',
      assetKeywords: 'pemuaian rel kereta api, balon mengembang dipanaskan, pencampuran air hangat',
      teacherNote: 'Tekankan bahwa gas memuai paling besar dibanding cair dan padat.',
    },
    {
      slideNumber: 5,
      title: 'Konsep 1: Suhu, Termometer & Konversi Skala',
      babak: 'Babak 3 · Penjelasan',
      shortText: 'C : R : (F−32) : (K−273) = 5 : 4 : 9 : 5. Ternyata suhu bukan jumlah kalor!',
      visualDescription:
        '4 gambar termometer sejajar menunjukkan titik beku air dan titik didih air lengkap dengan rumus perbandingan.',
      interactiveElement: 'Kartu klik "Buka Fakta Pelurusan Miskonsepsi" (animasi muncul).',
      navigation: 'Beranda | Kembali (Slide 4) | Lanjut (Slide 6)',
      assetKeywords: 'perbandingan skala termometer celcius reamur fahrenheit kelvin',
      teacherNote: 'Uji cepat 1 angka misalnya 25°C ke Reamur dan Kelvin secara lisan.',
    },
    {
      slideNumber: 6,
      title: 'Konsep 2: Pelurusan Miskonsepsi Endoterm & Eksoterm',
      babak: 'Babak 3 · Penjelasan',
      shortText: 'Endoterm = kalor diserap sistem. Eksoterm = kalor dilepas sistem. Dingin tidak pernah mengalir masuk ke tangan!',
      visualDescription:
        'Diagram perbandingan dua gelas: kiri panah biru masuk (Endoterm, T turun), kanan panah merah keluar (Eksoterm, T naik).',
      interactiveElement: 'Tombol perbandingan reaksi + contoh nyata.',
      navigation: 'Beranda | Kembali (Slide 5) | Lanjut (Slide 7)',
      assetKeywords: 'diagram aliran kalor sistem dan lingkungan kimia',
      teacherNote: 'Kaitkan kembali dengan pertanyaan Kantong A di Slide 2.',
    },
    {
      slideNumber: 7,
      title: 'Konsep 3: Kalor, Wujud Zat, Penguapan & Azas Black',
      babak: 'Babak 3 · Penjelasan',
      shortText: 'Q = m·c·ΔT dan Q_lepas = Q_terima. Saat mencair dan mendidih, suhu tetap konstan.',
      visualDescription:
        'Grafik kurva pemanasan es → air → uap air dengan bagian mendatar diberi sorotan "Kalor untuk mengubah wujud".',
      interactiveElement: 'Klik titik kurva untuk melihat penjelasan fase padat, melebur, cair, menguap.',
      navigation: 'Beranda | Kembali (Slide 6) | Lanjut (Slide 8)',
      assetKeywords: 'grafik perubahan wujud es menjadi uap kalor laten',
      teacherNote: 'Jelaskan 4 faktor penguapan dengan contoh menjemur seragam sekolah.',
    },
    {
      slideNumber: 8,
      title: 'Konsep 4: Perpindahan Kalor & Suhu Tubuh',
      babak: 'Babak 3 · Penjelasan',
      shortText: 'Konduksi (zat padat), Konveksi (aliran fluida), Radiasi (tanpa medium). Keringat mendinginkan kulit secara endoterm!',
      visualDescription:
        'Ilustrasi panci dipanaskan (menunjukkan konduksi pegangan, konveksi air, radiasi api) berdampingan dengan ikon tubuh berkeringat.',
      interactiveElement: 'Klik ikon Konduksi / Konveksi / Radiasi / Termoregulasi untuk memunculkan teks singkat.',
      navigation: 'Beranda | Kembali (Slide 7) | Mulai Tantangan (Slide 9)',
      assetKeywords: 'konduksi konveksi radiasi panci air mendidih, termoregulasi berkeringat',
      teacherNote: 'Luruskan miskonsepsi tentang jaket yang dikira menghasilkan panas.',
    },
    {
      slideNumber: 9,
      title: 'Tantangan Penerapan 1 & 2',
      babak: 'Babak 4 · Penerapan',
      shortText: 'Soal kontekstual: (1) Mengapa angin membuat kulit berkeringat terasa sejuk? (2) Konversi 45°C ke °R dan K.',
      visualDescription:
        'Layar kuis bersih dengan 3 tombol pilihan besar (A, B, C) yang terhubung hyperlink ke Slide 10 (Umpan Balik).',
      interactiveElement: 'Hyperlink tombol pilihan ke slide umpan balik Benar/Salah dengan penjelasan alasan.',
      navigation: 'Beranda | Kembali (Slide 8) | Cek Jawaban (Slide 10)',
      assetKeywords: 'kuis interaktif IPA siswa SMP, ikon termometer',
      teacherNote: 'Minta siswa menuliskan alasan sebelum menekan tombol jawaban.',
    },
    {
      slideNumber: 10,
      title: 'Umpan Balik Benar & Salah (Dengan Penjelasan)',
      babak: 'Babak 4 · Umpan Balik',
      shortText: 'Bukan sekadar Benar/Salah: jelaskan mengapa penguapan bersifat endoterm dan rumus perbandingan konversi.',
      visualDescription:
        'Dua kotak terpisah dengan warna dan ikon tegas: Hijau (✓ Tepat + Penjelasan) dan Kuning/Merah (⚠ Coba Lagi + Pelurusan Konsep).',
      interactiveElement: 'Tombol "Coba Lagi" kembali ke Slide 9 atau "Lanjut ke Refleksi" ke Slide 11.',
      navigation: 'Ulangi Soal (Slide 9) | Lanjut Refleksi (Slide 11)',
      assetKeywords: 'umpan balik pendidikan ikon centang penjelasan ilmiah',
      teacherNote: 'Pastikan siswa membaca alasan pada umpan balik sebelum lanjut.',
    },
    {
      slideNumber: 11,
      title: 'Refleksi: Apakah Dugaanmu Berubah?',
      babak: 'Babak 5 · Refleksi',
      shortText: 'Bandingkan prediksi awalmu di Slide 2 dengan bukti eksperimen di Slide 3. Temukan contoh kalor di rumahmu!',
      visualDescription:
        'Dua kolom berdampingan: "Prediksi Awal Saya" vs "Pemahaman Baru Saya", disertai ikon Bu Soesy.',
      interactiveElement: 'Kotak isian refleksi kelas / QR Code ke lembar kerja atau tombol Unduh PDF.',
      navigation: 'Beranda (Slide 1) | Panduan Guru (Slide 12)',
      assetKeywords: 'refleksi belajar siswa diagram perbandingan sebelum sesudah',
      teacherNote: 'Tunjuk 2–3 siswa membacakan perubahan pemahamannya di depan kelas.',
    },
    {
      slideNumber: 12,
      title: 'Panduan Guru & Checklist Kualitas Media',
      babak: 'Lampiran Guru',
      shortText: 'Alur 120 menit, pertanyaan pemantik lisan, rubrik penilaian pemahaman konsep & keterampilan simulasi.',
      visualDescription:
        'Tabel ringkas pembagian waktu (15m Pemantik, 35m Eksplorasi, 30m Konsep, 25m Penerapan, 15m Refleksi) & checklist 6 kriteria.',
      interactiveElement: 'Tombol kembali ke Slide 1 (Beranda).',
      navigation: 'Kembali ke Beranda (Slide 1)',
      assetKeywords: 'rencana pelaksanaan pembelajaran guru IPA SMP',
      teacherNote: 'Slide khusus referensi guru, dapat disembunyikan saat presentasi siswa.',
    },
  ] as SlideStoryboard[],

  teacherGuide: {
    timeline: [
      { phase: '1. Pembukaan & Pemantik', duration: '15 menit', activity: 'Nyalakan backsound misi, siswa mengisi identitas & prediksi awal kasus dua kantong upacara.' },
      { phase: '2. Eksplorasi Simulasi', duration: '35 menit', activity: 'Siswa menggeser Slider Aktivitas (-100% s.d. +100%), mengamati termometer 4 skala, pemuaian, dan Azas Black, lalu mencatat hasil.' },
      { phase: '3. Penjelasan & Diskusi Konsep', duration: '30 menit', activity: 'Guru memandu 4 layar konsep dan meluruskan 4 miskonsepsi umum menggunakan fitur "Ternyata...".' },
      { phase: '4. Tantangan Penerapan', duration: '25 menit', activity: 'Siswa mengerjakan 4 soal kontekstual dan membaca umpan balik alasan pada setiap opsi.' },
      { phase: '5. Refleksi & Unduh Laporan PDF', duration: '15 menit', activity: 'Siswa membandingkan dugaan awal vs hasil akhir, lalu mengunduh laporan PDF untuk dikumpulkan.' },
    ],
    oralQuestions: [
      'Saat slider digeser ke kiri (Endoterm), ke mana arah panah kalor dan mengapa suhu termometer turun?',
      'Mengapa pada suhu yang sama, balon gas memuai jauh lebih terlihat daripada batang besi?',
      'Jika kamu memakai jaket tebal di hari panas, apakah jaket membuat tubuhmu memproduksi panas? Jelaskan!',
    ],
    assessmentRubric: [
      'Ketepatan prediksi & kedalaman refleksi perubahan konsep (Babak 1 & 5).',
      'Kelengkapan eksplorasi semua mode simulasi dan ketelitian catatan pengamatan (Babak 2).',
      'Skor penalaran pada 4 tantangan kontekstual (Babak 4, maks 100 poin).',
    ],
  },

  qualityChecklist: [
    { item: 'Seluruh elemen mendukung satu konsep inti (arah aliran kalor menentukan perubahan suhu, pemuaian, wujud, dan termoregulasi).', checked: true },
    { item: 'Konsep, rumus, dan satuan (SI & konversi °C/°R/°F/K, mm, Joule) akurat untuk IPA SMP Kelas 7 serta miskonsepsi diluruskan.', checked: true },
    { item: 'Alur lengkap 5 babak: Prediksi (Pemantik), Interaksi (Eksplorasi), Penjelasan, Penerapan, dan Refleksi.', checked: true },
    { item: 'Kalimat singkat, satu ide per layar, bahasa ramah siswa SMP tanpa jargon teknis berlebihan.', checked: true },
    { item: 'Umpan balik pada seluruh soal penerapan menjelaskan alasan ilmiah secara rinci, bukan hanya benar/salah.', checked: true },
    { item: 'Tampilan responsif nyaman di layar HP maupun proyektor kelas, menghormati prefers-reduced-motion, dan tidak bergantung pada warna saja.', checked: true },
  ],
};
