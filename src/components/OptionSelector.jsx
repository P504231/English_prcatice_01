import React from 'react';
import { CheckCircle2, XCircle } from 'lucide-react';

export default function OptionSelector({
  options,
  selected,
  submitted,
  correctAnswer,
  onSelect,
  hideReveal = false
}) {
  const keys = ['A', 'B', 'C', 'D'];

  return (
    <div className="grid grid-cols-1 gap-3">
      {keys.map((key) => {
        const text = options[key];
        const isSelected = selected === key;
        const isCorrect = correctAnswer === key;

        let containerStyle =
          'border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20';
        let badgeStyle =
          'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';

        if (!submitted || hideReveal) {
          if (isSelected) {
            containerStyle =
              'border-indigo-600 dark:border-indigo-500 bg-indigo-50/80 dark:bg-indigo-950/40 ring-2 ring-indigo-500/20';
            badgeStyle = 'bg-indigo-600 text-white border-indigo-600';
          }
        } else {
          if (isCorrect) {
            containerStyle =
              'border-emerald-500 bg-emerald-50/80 dark:bg-emerald-950/30 ring-2 ring-emerald-500/20';
            badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
          } else if (isSelected && !isCorrect) {
            containerStyle =
              'border-rose-500 bg-rose-50/80 dark:bg-rose-950/30 ring-2 ring-rose-500/20';
            badgeStyle = 'bg-rose-600 text-white border-rose-600';
          } else {
            containerStyle =
              'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 opacity-75';
          }
        }

        return (
          <button
            key={key}
            type="button"
            disabled={submitted && !hideReveal}
            onClick={() => onSelect(key)}
            className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${containerStyle}`}
          >
            <span
              className={`w-7 h-7 rounded-lg border text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 transition-colors ${badgeStyle}`}
            >
              {key}
            </span>
            <span className="flex-1 text-sm sm:text-base text-slate-800 dark:text-slate-100 leading-relaxed">
              {text}
            </span>
            {submitted && !hideReveal && isCorrect && (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            )}
            {submitted && !hideReveal && isSelected && !isCorrect && (
              <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            )}
          </button>
        );
      })}
    </div>
  );
}
