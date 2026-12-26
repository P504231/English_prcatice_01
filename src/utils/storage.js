const STORAGE_KEY = 'grammarmaster_700_progress_v1';
const THEME_KEY = 'grammarmaster_700_theme';

export const DEFAULT_PROGRESS = {
  attempts: {}, // { [id]: { total, correct, incorrect, lastSelected, lastCorrect, lastDate, history: [{date, correct, confidence}], skipped: bool } }
  bookmarks: [], // [id, ...]
  notes: {}, // { [id]: "user note" }
  reports: [], // [{ id, reason, details, date }]
  streak: { count: 0, lastActiveDate: null },
  studyTimeSeconds: 0,
  dailyActivity: {}, // { 'YYYY-MM-DD': { attempted, correct } }
  lastQuestionId: 1,
  testHistory: [] // [{ date, total, correct, accuracy, durationSec }]
};

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      attempts: parsed.attempts || {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      notes: parsed.notes || {},
      reports: Array.isArray(parsed.reports) ? parsed.reports : [],
      streak: parsed.streak || { count: 0, lastActiveDate: null },
      dailyActivity: parsed.dailyActivity || {},
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : []
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (err) {
    console.error('Failed to save progress to LocalStorage:', err);
  }
}

export function resetProgressStorage() {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_PROGRESS };
}

export function exportProgressJSON(progress) {
  const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `grammarmaster-700-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getSavedTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {}
}
