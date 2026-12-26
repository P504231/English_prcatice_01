import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, BookMarked, AlertTriangle, Sparkles, Lightbulb, Target } from 'lucide-react';
import ConceptCard from '../components/ConceptCard';

export default function Concepts({ concepts, questions }) {
  const { topic: topicSlug } = useParams();

  if (topicSlug) {
    const concept = concepts.find((c) => c.slug === topicSlug);
    if (!concept) {
      return (
        <div className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <p className="text-slate-600 dark:text-slate-300">Grammar topic not found.</p>
          <Link to="/concepts" className="text-indigo-600 font-bold hover:underline">
            ← Back to Grammar Library
          </Link>
        </div>
      );
    }

    const topicQuestions = questions.filter((q) => q.topic === concept.topic);

    return (
      <div className="space-y-6 max-w-4xl mx-auto">
        <Link
          to="/concepts"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Grammar Library
        </Link>

        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {concept.topic}
            </h1>
            <Link
              to={`/practice?topic=${encodeURIComponent(concept.topic)}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
            >
              <Target className="w-4 h-4" /> Practice All {concept.questionCount} Questions
            </Link>
          </div>

          <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {concept.simpleExplanation}
          </p>

          <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
            <p className="text-xs font-bold uppercase text-indigo-700 dark:text-indigo-300 mb-1">
              Core Grammatical Structure
            </p>
            <p className="font-mono text-sm text-indigo-900 dark:text-indigo-200">{concept.structure}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-sm">
              <p className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-4 h-4" /> Common SSC Exam Trap
              </p>
              <p className="text-amber-900/90 dark:text-amber-200/90">{concept.commonTrap}</p>
            </div>
            <div className="p-4 rounded-xl bg-violet-50/70 dark:bg-violet-950/30 border border-violet-200 dark:border-violet-800 text-sm">
              <p className="font-bold text-violet-900 dark:text-violet-300 flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4" /> Memory Trick
              </p>
              <p className="text-violet-900/90 dark:text-violet-200/90">{concept.memoryTrick}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-sm">
            <p className="font-bold text-slate-800 dark:text-slate-100 mb-1">Important Exceptions</p>
            <p className="text-slate-600 dark:text-slate-300">{concept.exceptions}</p>
          </div>

          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">Model Examples</h3>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
              {concept.examples.map((ex, i) => (
                <li key={i}>{ex}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-sm flex items-start gap-2.5">
            <Lightbulb className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <strong>Competitive Exam Tip:</strong> {concept.examTip}
            </div>
          </div>

          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              Sub-Rules Tested in This Book ({concept.subTopics.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {concept.subTopics.map((st) => (
                <span
                  key={st}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  {st}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Connected Questions List */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Connected Questions ({topicQuestions.length})
          </h2>
          <div className="grid grid-cols-1 gap-2.5 max-h-[460px] overflow-y-auto custom-scrollbar pr-1">
            {topicQuestions.map((q) => (
              <Link
                key={q.id}
                to={`/practice/${q.id}`}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition flex items-start justify-between gap-3"
              >
                <div>
                  <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">Q.{q.id}</span>
                  <span className="text-xs text-slate-400 ml-2">{q.subTopic}</span>
                  <p className="text-sm text-slate-800 dark:text-slate-200 mt-1 line-clamp-2">{q.question}</p>
                </div>
                <span className="text-xs font-semibold text-indigo-600 shrink-0">Solve →</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <BookMarked className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Grammar Concept Library
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          All 17 high-yield SSC grammar topics connected directly to the 700 extracted questions.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {concepts.map((c) => (
          <ConceptCard key={c.id} concept={c} />
        ))}
      </div>
    </div>
  );
}
