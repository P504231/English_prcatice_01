import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import QuestionCard from '../components/QuestionCard';

export default function LearnMode({
  questions,
  progress,
  recordAttempt,
  toggleBookmark,
  saveNote,
  reportQuestion
}) {
  const navigate = useNavigate();
  const initialIdx = useMemo(() => {
    const attempts = progress.attempts || {};
    const idx = questions.findIndex((q) => !attempts[q.id] || attempts[q.id].total === 0);
    return idx >= 0 ? idx : 0;
  }, []);

  const [currentIndex, setCurrentIndex] = useState(initialIdx);
  const currentQ = questions[currentIndex];
  const bookmarksSet = useMemo(() => new Set(progress.bookmarks || []), [progress.bookmarks]);

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <GraduationCap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            Learn Mode (Untimed Concept Mastery)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Zero time pressure. Solve sequentially and absorb every grammar rule immediately.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="text-slate-500">Jump to:</span>
          <input
            type="number"
            min={1}
            max={questions.length}
            value={currentIndex + 1}
            onChange={(e) => {
              const v = Math.max(1, Math.min(questions.length, Number(e.target.value) || 1));
              setCurrentIndex(v - 1);
            }}
            className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center"
          />
          <span className="text-slate-500">/ {questions.length}</span>
        </div>
      </div>

      <QuestionCard
        question={currentQ}
        indexLabel={`Step ${currentIndex + 1} of ${questions.length}`}
        isBookmarked={bookmarksSet.has(currentQ.id)}
        savedNote={progress.notes?.[currentQ.id]}
        attemptRecord={progress.attempts?.[currentQ.id]}
        onToggleBookmark={toggleBookmark}
        onSaveNote={saveNote}
        onReport={reportQuestion}
        onSubmitAnswer={recordAttempt}
        onPrev={() => setCurrentIndex((i) => Math.max(0, i - 1))}
        onNext={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
        hasPrev={currentIndex > 0}
        hasNext={currentIndex < questions.length - 1}
        onNavigateQuestion={(rid) => {
          const idx = questions.findIndex((q) => q.id === rid);
          if (idx >= 0) setCurrentIndex(idx);
          else navigate(`/practice/${rid}`);
        }}
      />
    </div>
  );
}
