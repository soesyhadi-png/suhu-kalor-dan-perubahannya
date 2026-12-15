export type BabakId = 'pemantik' | 'eksplorasi' | 'konsep' | 'penerapan' | 'refleksi';

export interface StudentState {
  nama: string;
  kelas: string;
  missionStarted: boolean;
  currentBabak: BabakId;
  // Babak 1: Pemantik
  predictionChoice: string;
  predictionReason: string;
  // Babak 2: Eksplorasi
  activitySlider: number; // -100 (Endoterm Kuat) to +100 (Eksoterm Kuat)
  selectedMedium: 'kompres' | 'pemanas' | 'air';
  expansionMaterial: 'padat' | 'cair' | 'gas';
  blackHotMass: number; // gram
  blackHotTemp: number; // °C
  blackColdMass: number; // gram
  blackColdTemp: number; // °C
  observationNotes: string;
  exploredMarkers: {
    endoterm: boolean;
    eksoterm: boolean;
    pemuaian: boolean;
    azasBlack: boolean;
  };
  // Babak 3: Konsep
  conceptSlideIndex: number;
  // Babak 4: Penerapan
  challengeAnswers: Record<string, string>;
  // Babak 5: Refleksi
  predictionChanged: 'berubah' | 'tetap' | '';
  reflectionWhy: string;
  dailyLifeReflection: string;
  completedAt: string;
}

export interface ChallengeQuestion {
  id: string;
  category: string;
  scenario: string;
  question: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  points: number;
}

export interface ConceptScreen {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  formula?: string;
  formulaNote?: string;
  keyPoints: string[];
  misconceptionLabel: string;
  misconceptionText: string;
  visualType: 'thermometer' | 'endo_exo' | 'phase_black' | 'transfer_body';
}

export interface SlideStoryboard {
  slideNumber: number;
  title: string;
  babak: string;
  shortText: string;
  visualDescription: string;
  interactiveElement: string;
  navigation: string;
  assetKeywords: string;
  teacherNote: string;
}
