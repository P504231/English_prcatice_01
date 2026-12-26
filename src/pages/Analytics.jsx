import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';
import { TopicPerformanceChart, ImprovementTrendChart } from '../components/AnalyticsChart';
import { computeDashboardStats } from '../utils/analytics';

export default function Analytics({ questions, progress }) {
  const stats = useMemo(() => computeDashboardStats(questions, progress), [questions, progress]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Performance Analytics
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Track topic mastery, confidence calibration, and daily accuracy growth across all 700 questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h2 className="font-bold text-base mb-4">Topic Accuracy Overview</h2>
          <TopicPerformanceChart data={stats.topicPerformance} />
        </div>
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <h2 className="font-bold text-base mb-4">Improvement Over Time (Last 14 Active Days)</h2>
          <ImprovementTrendChart data={stats.dailyData} />
        </div>
      </div>

      {/* Confidence Calibration */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <h2 className="font-bold text-base mb-4">Confidence Calibration</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {['confident', 'unsure', 'guessed'].map((lvl) => {
            const c = stats.confidenceStats[lvl];
            const acc = c.total > 0 ? Math.round((c.correct / c.total) * 100) : 0;
            return (
              <div key={lvl} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <p className="text-xs font-bold uppercase text-slate-500">{lvl}</p>
                <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{acc}% accurate</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {c.correct} / {c.total} submissions
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Topic Mastery Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-x-auto">
        <h2 className="font-bold text-base mb-4">All 17 Grammar Topics Breakdown</h2>
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase text-slate-500">
              <th className="py-2.5 pr-4">Topic</th>
              <th className="py-2.5 px-3">Total Qs</th>
              <th className="py-2.5 px-3">Attempted</th>
              <th className="py-2.5 px-3">Correct</th>
              <th className="py-2.5 px-3">Accuracy</th>
              <th className="py-2.5 pl-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats.topicPerformance.map((t) => (
              <tr key={t.topic}>
                <td className="py-3 pr-4 font-semibold text-slate-800 dark:text-slate-100">{t.topic}</td>
                <td className="py-3 px-3">{t.total}</td>
                <td className="py-3 px-3">{t.attempted}</td>
                <td className="py-3 px-3 text-emerald-600 dark:text-emerald-400 font-semibold">{t.correct}</td>
                <td className="py-3 px-3 font-bold">{t.accuracy}%</td>
                <td className="py-3 pl-3 text-right">
                  <Link
                    to={`/practice?topic=${encodeURIComponent(t.topic)}`}
                    className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
                  >
                    Practice →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
