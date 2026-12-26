import React, { useState, useEffect } from 'react';
import {
  Bookmark,
  Flag,
  StickyNote,
  ChevronLeft,
  ChevronRight,
  Check,
  ShieldAlert
} from 'lucide-react';
import OptionSelector from './OptionSelector';
import ExplanationPanel from './ExplanationPanel';

export default function QuestionCard({
  question,
  indexLabel,
  isBookmarked,
  savedNote,
  attemptRecord,
  onToggleBookmark,
  onSaveNote,
  onReport,
  onSubmitAnswer,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  onNavigateQuestion
}) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [confidence, setConfidence] = useState('confident');
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [noteDraft, setNoteDraft] = useState(savedNote || '');
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Answer key discrepancy');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSent, setReportSent] = useState(false);

  // Reset state whenever question changes
  useEffect(() => {
    setSelected(null);
    setSubmitted(false);
    setConfidence('confident');
    setNoteDraft(savedNote || '');
    setShowNoteBox(false);
    setShowReportModal(false);
    setReportSent(false);
  }, [question.id, savedNote]);

  const handleSubmit = () => {
    if (!selected || submitted) return;
    setSubmitted(true);
    const isCorrect = selected === question.correctAnswer;
    onSubmitAnswer(question.id, selected, isCorrect, confidence);
  };

  // Keyboard shortcuts: A/B/C/D or 1/2/3/4, Enter to submit, Left/Right arrows
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        return;
      }
      const key = e.key.toLowerCase();
      if (!submitted) {
        if (key === 'a' || key === '1') setSelected('A');
        if (key === 'b' || key === '2') setSelected('B');
        if (key === 'c' || key === '3') setSelected('C');
        if (key === 'd' || key === '4') setSelected('D');
        if (key === 'enter' && selected) handleSubmit();
      }
      if (e.key === 'ArrowRight' && hasNext) onNext();
      if (e.key === 'ArrowLeft' && hasPrev) onPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [submitted, selected, hasNext, hasPrev, onNext, onPrev]);

  const handleSendReport = (e) => {
    e.preventDefault();
    onReport(question.id, reportReason, reportDetails);
    setReportSent(true);
    setReportDetails('');
    setTimeout(() => setShowReportModal(false), 1200);
  };

  const diffColor =
    question.difficulty === 'Hard'
      ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
      : question.difficulty === 'Easy'
      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
      : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300';

  return (
    <div className="space-y-4">
      <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-indigo-600 text-white text-xs font-bold">
              Q.{question.id}
            </span>
            {indexLabel && (
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{indexLabel}</span>
            )}
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
              {question.topic}
            </span>
            <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${diffColor}`}>
              {question.difficulty}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400 hidden sm:inline">
              • {question.exam}
            </span>
            {question.hasDiscrepancy && (
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-semibold"
                title="Contains book key / printing verification note"
              >
                <ShieldAlert className="w-3.5 h-3.5" /> Flagged Key
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleBookmark(question.id)}
              className={`p-2 rounded-lg border transition ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-300 dark:border-amber-700 text-amber-600'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Bookmark for Revision"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-500' : ''}`} />
            </button>
            <button
              type="button"
              onClick={() => setShowNoteBox((v) => !v)}
              className={`p-2 rounded-lg border transition ${
                savedNote
                  ? 'bg-indigo-50 dark:bg-indigo-950/50 border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400'
                  : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Personal Notes"
            >
              <StickyNote className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowReportModal(true)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition"
              title="Report Question / Key Error"
            >
              <Flag className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Previous Attempt Badge */}
        {attemptRecord && attemptRecord.total > 0 && (
          <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 flex items-center gap-3">
            <span>
              History: <strong>{attemptRecord.correct}</strong>/{attemptRecord.total} correct
            </span>
            <span>•</span>
            <span>Last: {attemptRecord.lastCorrect ? 'Correct' : 'Incorrect'}</span>
          </div>
        )}

        {/* Question Text */}
        <div className="my-5">
          <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-50 leading-relaxed">
            {question.question}
          </p>
        </div>

        {/* Options */}
        <OptionSelector
          options={question.options}
          selected={selected}
          submitted={submitted}
          correctAnswer={question.correctAnswer}
          onSelect={setSelected}
        />

        {/* Confidence Selector & Submit Row */}
        {!submitted && (
          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Confidence:</span>
              {['confident', 'unsure', 'guessed'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setConfidence(lvl)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border transition ${
                    confidence === lvl
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={!selected}
              onClick={handleSubmit}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-sm transition"
            >
              Submit Answer (Enter)
            </button>
          </div>
        )}

        {/* Personal Notes Drawer */}
        {showNoteBox && (
          <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
              Personal Revision Note for Q.{question.id}
            </label>
            <textarea
              rows={3}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              placeholder="Write your own shortcut, Hindi mnemonic, or mistake reminder..."
              className="w-full p-2.5 text-sm rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <div className="mt-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  onSaveNote(question.id, noteDraft);
                  setShowNoteBox(false);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700"
              >
                <Check className="w-3.5 h-3.5" /> Save Note
              </button>
            </div>
          </div>
        )}

        {/* Prev / Next Navigation */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            Shortcuts: A-D select • Enter submit • ←/→ navigate
          </span>
          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-semibold hover:opacity-90 disabled:opacity-40"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ALWAYS SHOW EXPLANATION PANEL AFTER SUBMISSION */}
      {submitted && (
        <ExplanationPanel
          question={question}
          selectedAnswer={selected}
          onNavigateQuestion={onNavigateQuestion}
        />
      )}

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
              Report Question #{question.id}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Flag an incorrect book answer key, ambiguous sentence, or explanation issue.
            </p>
            {reportSent ? (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-sm font-semibold">
                Report logged locally! You can review all flagged items in Settings.
              </div>
            ) : (
              <form onSubmit={handleSendReport} className="space-y-3">
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                >
                  <option>Answer key discrepancy</option>
                  <option>Ambiguous / double error sentence</option>
                  <option>Explanation needs improvement</option>
                  <option>Typo in original PDF text</option>
                </select>
                <textarea
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Describe the issue..."
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
                />
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg text-sm font-semibold bg-rose-600 text-white hover:bg-rose-700"
                  >
                    Submit Flag
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
