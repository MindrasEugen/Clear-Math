/**
 * Costanti e configurazioni del progetto ClearMath
 */

// Livelli di difficoltà
export const DIFFICULTY = {
  LOW: 'low',
  MID: 'mid',
  HIGH: 'high'
};

export const DIFF_LABELS = {
  [DIFFICULTY.LOW]: 'Basso',
  [DIFFICULTY.MID]: 'Medio',
  [DIFFICULTY.HIGH]: 'Avanzato'
};

// Numero base di esercizi per difficulty
export const BASE_EXERCISE_COUNT = {
  [DIFFICULTY.LOW]: 6,
  [DIFFICULTY.MID]: 5,
  [DIFFICULTY.HIGH]: 4
};

/**
 * Ritorna il range di esercizi (min, max) in base alla fascia scolastica del grado
 * @param {number} grade - Numero del grado (1-13)
 * @returns {{min: number, max: number}} Range di esercizi
 */
export function getExerciseRangeForGrade(grade) {
  if (grade >= 1 && grade <= 5) {
    // Primaria
    return { min: 10, max: 15 };
  } else if (grade >= 6 && grade <= 8) {
    // Secondaria I Grado
    return { min: 15, max: 22 };
  } else if (grade >= 9 && grade <= 13) {
    // Secondaria II Grado
    return { min: 20, max: 30 };
  }
  // Default (fallback, non dovrebbe succedere)
  return { min: 20, max: 30 };
}

// Viste disponibili
export const VIEWS = {
  DASHBOARD: 'dashboard',
  WORKSPACE: 'workspace',
  REVIEW: 'review'
};

// Colori tema ClearMath
export const COLORS = {
  PRIMARY: '#004d5b',
  PRIMARY_LIGHT: '#006778',
  PRIMARY_LIGHTER: '#86d2e5',
  SURFACE: '#f8f9fa',
  SURFACE_CONTAINER: '#edeeef',
  TEXT_PRIMARY: '#191c1d',
  TEXT_SECONDARY: '#3f484b',
  ACCENT: '#6a3a06',
  BACKGROUND: '#f8f9fa'
};

// Tipografia
export const FONTS = {
  HEADLINE: 'Quicksand, sans-serif',
  BODY: 'Lexend, sans-serif'
};

// Dimensione sidebar
export const SIDEBAR_WIDTH = '256px';
export const HEADER_HEIGHT = '80px';

// Configurazione generatore random (LCG)
export const RANDOM_SEED_MULTIPLIER = 1664525;
export const RANDOM_SEED_INCREMENT = 1013904223;
