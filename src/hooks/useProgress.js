import { useEffect, useState, useCallback } from 'react';
import { loadProgress, saveProgress, resetProgressStorage } from '../utils/storage';

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getYesterdayStr() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function useProgress() {
  const [progress, setProgress] = useState(loadProgress);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Passive study timer (ticks every 15s while tab is visible)
  useEffect(() => {
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        setProgress((prev) => ({
          ...prev,
          studyTimeSeconds: (prev.studyTimeSeconds || 0) + 15
        }));
      }
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const recordAttempt = useCallback((questionId, selectedOption, isCorrect, confidence = null) => {
    const today = getTodayStr();
    const yesterday = getYesterdayStr();

    setProgress((prev) => {
      const existing = prev.attempts[questionId] || {
        total: 0,
        correct: 0,
        incorrect: 0,
        history: [],
        skipped: false
      };

      const updatedRec = {
        ...existing,
        total: existing.total + 1,
        correct: existing.correct + (isCorrect ? 1 : 0),
        incorrect: existing.incorrect + (isCorrect ? 0 : 1),
        lastSelected: selectedOption,
        lastCorrect: isCorrect,
        lastDate: new Date().toISOString(),
        skipped: false,
        history: [
          ...(existing.history || []),
          { date: new Date().toISOString(), selected: selectedOption, correct: isCorrect, confidence }
        ].slice(-20)
      };

      // Update streak
      let newStreak = prev.streak || { count: 0, lastActiveDate: null };
      if (newStreak.lastActiveDate !== today) {
        if (newStreak.lastActiveDate === yesterday) {
          newStreak = { count: (newStreak.count || 0) + 1, lastActiveDate: today };
        } else {
          newStreak = { count: 1, lastActiveDate: today };
        }
      }

      const dayStats = prev.dailyActivity[today] || { attempted: 0, correct: 0 };
      const updatedDaily = {
        ...prev.dailyActivity,
        [today]: {
          attempted: dayStats.attempted + 1,
          correct: dayStats.correct + (isCorrect ? 1 : 0)
        }
      };

      return {
        ...prev,
        attempts: { ...prev.attempts, [questionId]: updatedRec },
        streak: newStreak,
        dailyActivity: updatedDaily,
        lastQuestionId: questionId
      };
    });
  }, []);

  const markSkipped = useCallback((questionId) => {
    setProgress((prev) => {
      const existing = prev.attempts[questionId] || {
        total: 0,
        correct: 0,
        incorrect: 0,
        history: []
      };
      return {
        ...prev,
        attempts: {
          ...prev.attempts,
          [questionId]: { ...existing, skipped: true }
        }
      };
    });
  }, []);

  const toggleBookmark = useCallback((questionId) => {
    setProgress((prev) => {
      const set = new Set(prev.bookmarks || []);
      if (set.has(questionId)) set.delete(questionId);
      else set.add(questionId);
      return { ...prev, bookmarks: Array.from(set) };
    });
  }, []);

  const saveNote = useCallback((questionId, noteText) => {
    setProgress((prev) => ({
      ...prev,
      notes: { ...prev.notes, [questionId]: noteText }
    }));
  }, []);

  const reportQuestion = useCallback((questionId, reason, details) => {
    setProgress((prev) => ({
      ...prev,
      reports: [
        { id: questionId, reason, details, date: new Date().toISOString() },
        ...(prev.reports || [])
      ]
    }));
  }, []);

  const saveTestResult = useCallback((result) => {
    setProgress((prev) => ({
      ...prev,
      testHistory: [result, ...(prev.testHistory || [])].slice(0, 30)
    }));
  }, []);

  const importProgress = useCallback((jsonData) => {
    setProgress(jsonData);
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(resetProgressStorage());
  }, []);

  return {
    progress,
    recordAttempt,
    markSkipped,
    toggleBookmark,
    saveNote,
    reportQuestion,
    saveTestResult,
    importProgress,
    resetProgress
  };
}
