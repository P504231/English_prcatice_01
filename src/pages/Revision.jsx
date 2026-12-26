import React, { useState, useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import RevisionPanel from '../components/RevisionPanel';
import { buildRevisionQueues } from '../utils/revisionEngine';

export default function Revision({ questions, progress }) {
  const [activeTab, setActiveTab] = useState('priority');
  const queues = useMemo(() => buildRevisionQueues(questions, progress), [questions, progress]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <RotateCcw className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          Smart Revision Engine
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Automatically prioritizes frequently missed questions, bookmarked rules, skipped items, and recovered mistakes.
        </p>
      </div>

      <RevisionPanel queues={queues} activeTab={activeTab} onSelectTab={setActiveTab} />
    </div>
  );
}
