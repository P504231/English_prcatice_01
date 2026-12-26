import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Play,
  Target,
  CheckCircle2,
  XCircle,
  Clock,
  Flame,
  Sparkles,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import ProgressCard from '../components/ProgressCard';
import { TopicPerformanceChart } from '../components/AnalyticsChart';
import { computeDashboardStats, formatStudyTime } from '../utils/analytics';
import { getDailyChallenge } from '../utils/revisionEngine';

export default function Dashboard({ questions, progress }) {
  const stats = useMemo(() => computeDashboardStats(questions, progress), [questions, progress]);
  const dailyChallenge = useMemo(() => getDailyChallenge(questions, progress), [questions, progress]);

  // Find next recommended unanswered question
  const nextQuestionId = useMemo(() => {
    const attempts = progress.attempts || {};
    const firstUnanswered = questions.find((q) => !attempts[q.id] || attempts[q.id].total === 0);
    return firstUnanswered ? firstUnanswered.id : progress.lastQuestionId || 1;
  }, [questions, progress]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> SSC CGL • CHSL • CPO • Steno • Selection Post
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Master the Grammar Behind All {stats.total} Questions
          </h1>
          <p className="text-sm text-indigo-100 leading-relaxed">
            Every question reveals complete option-by-option reasoning, rule formulas, SSC exam traps, and memory tricks — even when you answer correctly.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to={`/practice/${nextQuestionId}`}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white text-indigo-700 font-bold text-sm shadow-md hover:bg-indigo-50 transition"
          >
            <Play className="w-4 h-4 fill-indigo-700" />
            Continue Learning (Q.{nextQuestionId})
          </Link>
          <Link
            to="/test"
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition"
          >
            Take Timed Test
          </Link>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <ProgressCard
          title="Attempted"
          value={`${stats.attempted} / ${stats.total}`}
          subtitle={`${stats.remaining} remaining`}
          icon={Target}
          color="indigo"
        />
        <ProgressCard
          title="Overall Accuracy"
          value={`${stats.overallAccuracy}%`}
          subtitle={`${stats.totalCorrectAnswers} right • ${stats.totalIncorrectAnswers} wrong`}
          icon={CheckCircle2}
          color="emerald"
        />
        <ProgressCard
          title="Study Streak"
          value={`${progress.streak?.count || 0} Days`}
          subtitle="Keep solving daily"
          icon={Flame}
          color="amber"
        />
        <ProgressCard
          title="Total Study Time"
          value={formatStudyTime(progress.studyTimeSeconds || 0)}
          subtitle="Auto-tracked active time"
          icon={Clock}
          color="violet"
        />
      </div>

      {/* Daily Challenge + Weakest Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily 10-Question Challenge */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                Today’s 10-Question Daily Challenge
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Curated from your weak areas and unattempted SSC questions.
              </p>
            </div>
            <Link
              to={`/practice/${dailyChallenge[0]?.id || 1}`}
              className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
            >
              Start Drill
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {dailyChallenge.map((q) => {
              const rec = progress.attempts?.[q.id];
              const statusCls = rec
                ? rec.lastCorrect
                  ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-300 bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              return (
                <Link
                  key={q.id}
                  to={`/practice/${q.id}`}
                  className={`p-3 rounded-xl border text-center hover:border-indigo-500 transition ${statusCls}`}
                >
                  <div className="text-sm font-bold">Q.{q.id}</div>
                  <div className="text-[10px] truncate mt-0.5 opacity-80">{q.topic}</div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Weakest Grammar Topics */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-500" />
            Weakest Topics
          </h2>
          {stats.weakestTopics.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Attempt a few questions to automatically detect your weak grammar rules.
            </p>
          ) : (
            <div className="space-y-3">
              {stats.weakestTopics.map((t) => (
                <div key={t.topic} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700 dark:text-slate-200">{t.topic}</span>
                    <span className="text-rose-600 dark:text-rose-400">{t.accuracy}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full bg-rose-500 rounded-full" style={{ width: `${t.accuracy}%` }} />
                  </div>
                </div>
              ))}
            </div>
          )}
          <Link
            to="/revision"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-2"
          >
            Go to Smart Revision <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Topic-Wise Performance Chart */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Topic-Wise Accuracy</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Top 10 grammar categories by question volume
            </p>
          </div>
          <Link to="/analytics" className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline">
            Full Analytics →
          </Link>
        </div>
        <TopicPerformanceChart data={stats.topicPerformance} />
      </div>
    </div>
  );
}
