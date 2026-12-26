import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import LearnMode from './pages/LearnMode';
import TestMode from './pages/TestMode';
import Revision from './pages/Revision';
import Concepts from './pages/Concepts';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';
import { useTheme } from './hooks/useTheme';
import { useQuestions } from './hooks/useQuestions';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { questions, concepts, questionMap, topics, getSubTopics } = useQuestions();
  const {
    progress,
    recordAttempt,
    markSkipped,
    toggleBookmark,
    saveNote,
    reportQuestion,
    saveTestResult,
    importProgress,
    resetProgress
  } = useProgress();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const attemptedCount = Object.values(progress.attempts || {}).filter((a) => a.total > 0).length;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        attemptedCount={attemptedCount}
        totalCount={questions.length}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Header
          theme={theme}
          toggleTheme={toggleTheme}
          streak={progress.streak?.count || 0}
          onOpenMobileNav={() => setMobileNavOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 lg:pb-10 max-w-7xl w-full mx-auto">
          <Routes>
            <Route path="/" element={<Dashboard questions={questions} progress={progress} />} />
            <Route
              path="/practice"
              element={
                <Practice
                  questions={questions}
                  questionMap={questionMap}
                  topics={topics}
                  getSubTopics={getSubTopics}
                  progress={progress}
                  recordAttempt={recordAttempt}
                  toggleBookmark={toggleBookmark}
                  saveNote={saveNote}
                  reportQuestion={reportQuestion}
                />
              }
            />
            <Route
              path="/practice/:id"
              element={
                <Practice
                  questions={questions}
                  questionMap={questionMap}
                  topics={topics}
                  getSubTopics={getSubTopics}
                  progress={progress}
                  recordAttempt={recordAttempt}
                  toggleBookmark={toggleBookmark}
                  saveNote={saveNote}
                  reportQuestion={reportQuestion}
                />
              }
            />
            <Route
              path="/learn"
              element={
                <LearnMode
                  questions={questions}
                  progress={progress}
                  recordAttempt={recordAttempt}
                  toggleBookmark={toggleBookmark}
                  saveNote={saveNote}
                  reportQuestion={reportQuestion}
                />
              }
            />
            <Route
              path="/test"
              element={
                <TestMode
                  questions={questions}
                  topics={topics}
                  recordAttempt={recordAttempt}
                  markSkipped={markSkipped}
                  saveTestResult={saveTestResult}
                />
              }
            />
            <Route path="/revision" element={<Revision questions={questions} progress={progress} />} />
            <Route path="/concepts" element={<Concepts concepts={concepts} questions={questions} />} />
            <Route path="/concepts/:topic" element={<Concepts concepts={concepts} questions={questions} />} />
            <Route path="/analytics" element={<Analytics questions={questions} progress={progress} />} />
            <Route
              path="/settings"
              element={
                <Settings
                  theme={theme}
                  toggleTheme={toggleTheme}
                  progress={progress}
                  importProgress={importProgress}
                  resetProgress={resetProgress}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
