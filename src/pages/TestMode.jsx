import React, { useState, useEffect } from 'react';
import { Timer, Flag, CheckCircle2, XCircle, Play, AlertTriangle } from 'lucide-react';
import OptionSelector from '../components/OptionSelector';
import ExplanationPanel from '../components/ExplanationPanel';

export default function TestMode({
  questions,
  topics,
  recordAttempt,
  markSkipped,
  saveTestResult
}) {
  const [stage, setStage] = useState('setup'); // setup | running | review
  const [config, setConfig] = useState({ count: 25, minutes: 20, topic: 'ALL' });
  const [testQs, setTestQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState(new Set());
  const [secondsLeft, setSecondsLeft] = useState(1200);
  const [showConfirm, setShowConfirm] = useState(false);

  const startTest = () => {
    let pool = config.topic === 'ALL' ? [...questions] : questions.filter((q) => q.topic === config.topic);
    pool = pool.sort(() => Math.random() - 0.5).slice(0, config.count);
    setTestQs(pool);
    setIdx(0);
    setAnswers({});
    setMarked(new Set());
    setSecondsLeft(config.minutes * 60);
    setStage('running');
  };

  useEffect(() => {
    if (stage !== 'running') return;
    if (secondsLeft <= 0) {
      finishTest();
      return;
    }
    const t = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [stage, secondsLeft]);

  const finishTest = () => {
    let correct = 0;
    testQs.forEach((q) => {
      const sel = answers[q.id];
      if (sel) {
        const ok = sel === q.correctAnswer;
        if (ok) correct += 1;
        recordAttempt(q.id, sel, ok, 'confident');
      } else {
        markSkipped(q.id);
      }
    });
    const accuracy = testQs.length > 0 ? Math.round((correct / testQs.length) * 100) : 0;
    saveTestResult({
      date: new Date().toISOString(),
      total: testQs.length,
      attempted: Object.keys(answers).length,
      correct,
      accuracy,
      durationSec: config.minutes * 60 - secondsLeft
    });
    setShowConfirm(false);
    setStage('review');
  };

  const toggleMark = (qid) => {
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(qid)) next.delete(qid);
      else next.add(qid);
      return next;
    });
  };

  const formatTimer = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  if (stage === 'setup') {
    return (
      <div className="max-w-2xl mx-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Timer className="w-6 h-6 text-indigo-600" />
            SSC Timed Test Mode
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Simulate real SSC CGL / CHSL exam pressure. Explanations stay hidden until you submit the test.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Questions</label>
            <select
              value={config.count}
              onChange={(e) => setConfig({ ...config, count: Number(e.target.value) })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value={10}>10 Questions</option>
              <option value={25}>25 Questions (SSC Tier-1)</option>
              <option value={50}>50 Questions (Tier-2 Drill)</option>
              <option value={100}>100 Questions Marathon</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Duration</label>
            <select
              value={config.minutes}
              onChange={(e) => setConfig({ ...config, minutes: Number(e.target.value) })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value={8}>8 Minutes</option>
              <option value={15}>15 Minutes</option>
              <option value={20}>20 Minutes</option>
              <option value={30}>30 Minutes</option>
              <option value={60}>60 Minutes</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 mb-1.5">Topic Scope</label>
            <select
              value={config.topic}
              onChange={(e) => setConfig({ ...config, topic: e.target.value })}
              className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm"
            >
              <option value="ALL">All Topics (Mixed)</option>
              {topics.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={startTest}
          className="w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
        >
          <Play className="w-4 h-4 fill-white" /> Start Timed Exam
        </button>
      </div>
    );
  }

  if (stage === 'running') {
    const q = testQs[idx];
    const attemptedCount = Object.keys(answers).length;
    const unansweredCount = testQs.length - attemptedCount;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm font-bold">
              Question {idx + 1} of {testQs.length} <span className="text-slate-400 font-normal">(DB Q.{q.id})</span>
            </div>
            <div
              className={`px-3.5 py-1.5 rounded-xl font-mono font-bold text-sm flex items-center gap-2 ${
                secondsLeft < 120
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                  : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
              }`}
            >
              <Timer className="w-4 h-4" />
              {formatTimer(secondsLeft)}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-white leading-relaxed">
              {q.question}
            </p>
            <OptionSelector
              options={q.options}
              selected={answers[q.id] || null}
              submitted={false}
              hideReveal={true}
              correctAnswer={q.correctAnswer}
              onSelect={(opt) => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
            />

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => toggleMark(q.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border ${
                    marked.has(q.id)
                      ? 'bg-amber-100 border-amber-400 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" /> {marked.has(q.id) ? 'Marked for Review' : 'Mark for Review'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-500"
                >
                  Clear
                </button>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => setIdx((i) => i - 1)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={idx === testQs.length - 1}
                  onClick={() => setIdx((i) => i + 1)}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Palette Sidebar */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 h-fit">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Question Palette</h3>
          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 font-bold">
              {attemptedCount} Done
            </div>
            <div className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold">
              {unansweredCount} Left
            </div>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold">
              {marked.size} Mark
            </div>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {testQs.map((item, i) => {
              const isAns = Boolean(answers[item.id]);
              const isMk = marked.has(item.id);
              let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              if (isMk) cls = 'bg-amber-500 text-white';
              else if (isAns) cls = 'bg-emerald-600 text-white';
              if (i === idx) cls += ' ring-2 ring-indigo-500 ring-offset-1';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`h-9 rounded-lg text-xs font-bold transition ${cls}`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition"
          >
            Submit Test
          </button>
        </div>

        {/* Submit Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
            <div className="w-full max-w-md p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-3 text-amber-600">
                <AlertTriangle className="w-6 h-6" />
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Submit Test?</h3>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Attempted: <strong>{attemptedCount}</strong> | Unanswered: <strong>{unansweredCount}</strong> | Marked:{' '}
                <strong>{marked.size}</strong>
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowConfirm(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold"
                >
                  Resume Exam
                </button>
                <button
                  type="button"
                  onClick={finishTest}
                  className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm font-bold"
                >
                  Confirm & View Solutions
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Review Stage
  const totalCorrect = testQs.filter((q) => answers[q.id] === q.correctAnswer).length;
  const totalWrong = testQs.filter((q) => answers[q.id] && answers[q.id] !== q.correctAnswer).length;
  const totalSkipped = testQs.length - totalCorrect - totalWrong;
  const scorePct = testQs.length > 0 ? Math.round((totalCorrect / testQs.length) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Test Analysis Report</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Review every question below with full option-by-option grammar explanations.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 text-sm font-bold">
          <span className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
            Score: {scorePct}%
          </span>
          <span className="px-4 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            Correct: {totalCorrect}
          </span>
          <span className="px-4 py-2 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
            Wrong: {totalWrong}
          </span>
          <span className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            Skipped: {totalSkipped}
          </span>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white"
          >
            New Test
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {testQs.map((q, i) => (
          <div key={q.id} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800">
                #{i + 1} (DB Q.{q.id}) • {q.topic}
              </span>
              {answers[q.id] === q.correctAnswer ? (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                  <CheckCircle2 className="w-4 h-4" /> Correct
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-600">
                  <XCircle className="w-4 h-4" /> {answers[q.id] ? 'Incorrect' : 'Skipped'}
                </span>
              )}
            </div>
            <p className="text-base font-medium text-slate-900 dark:text-white mb-4">{q.question}</p>
            <ExplanationPanel question={q} selectedAnswer={answers[q.id]} />
          </div>
        ))}
      </div>
    </div>
  );
}
