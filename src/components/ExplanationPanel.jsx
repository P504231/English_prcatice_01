import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  XCircle,
  BookOpen,
  Lightbulb,
  AlertTriangle,
  Sparkles,
  Link2,
  Brain,
  CheckCheck,
  ShieldAlert
} from 'lucide-react';

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function ExplanationPanel({ question, selectedAnswer, onNavigateQuestion }) {
  const isCorrect = selectedAnswer === question.correctAnswer;
  const rule = question.ruleDetails || {};

  return (
    <div className="mt-6 space-y-5 animate-fadeIn">
      {/* A. RESULT BANNER */}
      <div
        className={`p-5 rounded-2xl border ${
          isCorrect
            ? 'bg-emerald-50/90 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
            : 'bg-rose-50/90 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {isCorrect ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-600 dark:text-emerald-400 shrink-0" />
            ) : (
              <XCircle className="w-7 h-7 text-rose-600 dark:text-rose-400 shrink-0" />
            )}
            <div>
              <h3
                className={`text-lg font-bold ${
                  isCorrect ? 'text-emerald-800 dark:text-emerald-300' : 'text-rose-800 dark:text-rose-300'
                }`}
              >
                {isCorrect ? 'Correct! Now reinforce the underlying concept.' : 'Incorrect — Let’s master this grammar rule!'}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                Your Answer: <strong className="font-bold">{selectedAnswer || 'Unattempted'}</strong> &nbsp;|&nbsp; Book Answer:{' '}
                <strong className="font-bold text-emerald-700 dark:text-emerald-400">{question.correctAnswer}</strong>
                {question.hasDiscrepancy && question.verifiedAnswer !== question.correctAnswer && (
                  <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-200">
                    Verified Grammar Answer: {question.verifiedAnswer}
                  </span>
                )}
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200">
            Concept Always Shown
          </span>
        </div>

        <p className="mt-3 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-line">
          {question.explanation}
        </p>

        {question.hasDiscrepancy && (
          <div className="mt-3.5 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 flex items-start gap-2.5 text-sm text-amber-900 dark:text-amber-200">
            <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold block">Editorial / Book Key Verification Alert</strong>
              <span>{question.discrepancyNote}</span>
            </div>
          </div>
        )}
      </div>

      {/* D. SENTENCE CORRECTION */}
      <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/80">
        <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-sm uppercase tracking-wide mb-2">
          <CheckCheck className="w-4 h-4" />
          <span>Sentence Correction</span>
        </div>
        <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/60">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Key Correction: <span className="underline decoration-emerald-400 decoration-2 underline-offset-2">{question.correctionHighlight}</span>
          </p>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
            {question.correctedSentence}
          </p>
        </div>
      </div>

      {/* B. DETAILED OPTION ANALYSIS (ALL 4 OPTIONS) */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h4 className="font-bold text-sm uppercase tracking-wide text-slate-800 dark:text-slate-200 mb-3.5 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Detailed Option-by-Option Analysis (Why Every Choice Is Right or Wrong)</span>
        </h4>
        <div className="space-y-2.5">
          {['A', 'B', 'C', 'D'].map((opt) => {
            const isAns = opt === question.correctAnswer;
            return (
              <div
                key={opt}
                className={`p-3.5 rounded-xl border text-sm ${
                  isAns
                    ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/70'
                    : 'bg-slate-50/80 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-700/60'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span
                    className={`px-2 py-0.5 rounded text-xs font-bold ${
                      isAns
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    Option {opt}
                  </span>
                  <span className="font-medium text-slate-700 dark:text-slate-300 truncate">
                    {question.options[opt]}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed pl-1">
                  {question.optionAnalysis?.[opt]}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* C. GRAMMAR CONCEPT BREAKDOWN */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <span>Grammar Concept: {question.grammarRule}</span>
          </h4>
          <Link
            to={`/concepts/${slugify(question.topic)}`}
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Open Full Topic Guide →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
          <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60">
            <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">Beginner-Friendly Rule</p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{rule.simpleExplanation}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60">
            <p className="font-semibold text-indigo-900 dark:text-indigo-200 mb-1">Grammatical Structure / Formula</p>
            <p className="font-mono text-xs sm:text-sm text-indigo-800 dark:text-indigo-300 leading-relaxed">{rule.structure}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-800/60">
            <p className="font-semibold text-amber-900 dark:text-amber-300 mb-1 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> Common SSC Trap
            </p>
            <p className="text-amber-900/90 dark:text-amber-200/90 leading-relaxed">{rule.commonTrap}</p>
          </div>
          <div className="p-3.5 rounded-xl bg-violet-50/70 dark:bg-violet-950/25 border border-violet-200 dark:border-violet-800/60">
            <p className="font-semibold text-violet-900 dark:text-violet-300 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Memory Trick / Mnemonic
            </p>
            <p className="text-violet-900/90 dark:text-violet-200/90 leading-relaxed">{rule.memoryTrick}</p>
          </div>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-sm">
          <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1">Exceptions to Watch</p>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{rule.exceptions}</p>
        </div>

        {rule.examples && rule.examples.length > 0 && (
          <div className="text-sm">
            <p className="font-semibold text-slate-800 dark:text-slate-100 mb-1.5">Additional Examples:</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-300">
              {rule.examples.map((ex, i) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-sm flex items-start gap-2.5">
          <Lightbulb className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-emerald-900 dark:text-emerald-300">Exam Shortcut: </span>
            <span className="text-emerald-900/90 dark:text-emerald-200/90">{question.examTip}</span>
          </div>
        </div>
      </div>

      {/* E. CONNECTED KNOWLEDGE & RELATED QUESTIONS */}
      <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
        <h4 className="font-bold text-sm uppercase tracking-wide text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <Link2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Connected Knowledge & Related Practice</span>
        </h4>
        <div className="flex flex-wrap gap-2">
          {(question.relatedConcepts || []).map((concept) => (
            <Link
              key={concept}
              to={`/concepts/${slugify(concept)}`}
              className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition"
            >
              {concept}
            </Link>
          ))}
        </div>

        {question.relatedQuestionIds && question.relatedQuestionIds.length > 0 && (
          <div className="pt-2">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
              Practice other questions testing this same rule:
            </p>
            <div className="flex flex-wrap gap-2">
              {question.relatedQuestionIds.map((rid) => (
                <button
                  key={rid}
                  type="button"
                  onClick={() => onNavigateQuestion && onNavigateQuestion(rid)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-indigo-600 hover:text-white text-slate-700 dark:text-slate-200 transition"
                >
                  Question #{rid}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
