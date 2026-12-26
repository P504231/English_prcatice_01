import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import TopicFilter from '../components/TopicFilter';
import QuestionCard from '../components/QuestionCard';
import { filterQuestions } from '../utils/questionFilters';

const DEFAULT_FILTERS = {
  topic: 'ALL',
  subTopic: 'ALL',
  difficulty: 'ALL',
  status: 'ALL',
  search: '',
  limit: 'ALL',
  random: false
};

export default function Practice({
  questions,
  questionMap,
  topics,
  getSubTopics,
  progress,
  recordAttempt,
  toggleBookmark,
  saveNote,
  reportQuestion
}) {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    search: searchParams.get('q') || '',
    topic: searchParams.get('topic') || 'ALL'
  }));

  useEffect(() => {
    const qParam = searchParams.get('q');
    const tParam = searchParams.get('topic');
    if (qParam !== null || tParam !== null) {
      setFilters((prev) => ({
        ...prev,
        search: qParam ?? prev.search,
        topic: tParam ?? prev.topic
      }));
    }
  }, [searchParams]);

  const filtered = useMemo(
    () => filterQuestions(questions, filters, progress),
    [questions, filters, progress]
  );

  // If /practice/:id is visited, render that exact question directly!
  const activeQuestion = useMemo(() => {
    if (id) {
      const q = questionMap[Number(id)];
      if (q) return q;
    }
    return filtered[0] || null;
  }, [id, questionMap, filtered]);

  const activeIdx = useMemo(() => {
    if (!activeQuestion) return -1;
    return filtered.findIndex((q) => q.id === activeQuestion.id);
  }, [activeQuestion, filtered]);

  const goToQuestion = (qid) => navigate(`/practice/${qid}`);

  const handlePrev = () => {
    if (activeIdx > 0) {
      goToQuestion(filtered[activeIdx - 1].id);
    } else if (activeQuestion && activeQuestion.id > 1) {
      goToQuestion(activeQuestion.id - 1);
    }
  };

  const handleNext = () => {
    if (activeIdx >= 0 && activeIdx < filtered.length - 1) {
      goToQuestion(filtered[activeIdx + 1].id);
    } else if (activeQuestion && activeQuestion.id < questions.length) {
      goToQuestion(activeQuestion.id + 1);
    }
  };

  const bookmarksSet = useMemo(() => new Set(progress.bookmarks || []), [progress.bookmarks]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Practice Question Bank</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Filter all {questions.length} SSC Spot the Error questions by grammar rule, difficulty, or status.
        </p>
      </div>

      <TopicFilter
        filters={filters}
        onChange={(next) => {
          setFilters(next);
          if (id) navigate('/practice');
        }}
        topics={topics}
        subTopics={getSubTopics(filters.topic)}
        totalMatched={filtered.length}
        onReset={() => {
          setFilters(DEFAULT_FILTERS);
          navigate('/practice');
        }}
      />

      {!activeQuestion ? (
        <div className="p-10 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center">
          <p className="text-slate-600 dark:text-slate-400 font-medium">
            No questions match your current filters. Try resetting filters.
          </p>
        </div>
      ) : (
        <QuestionCard
          question={activeQuestion}
          indexLabel={
            activeIdx >= 0
              ? `Item ${activeIdx + 1} of ${filtered.length}`
              : `Question #${activeQuestion.id} of ${questions.length}`
          }
          isBookmarked={bookmarksSet.has(activeQuestion.id)}
          savedNote={progress.notes?.[activeQuestion.id]}
          attemptRecord={progress.attempts?.[activeQuestion.id]}
          onToggleBookmark={toggleBookmark}
          onSaveNote={saveNote}
          onReport={reportQuestion}
          onSubmitAnswer={recordAttempt}
          onPrev={handlePrev}
          onNext={handleNext}
          hasPrev={activeIdx > 0 || (activeIdx === -1 && activeQuestion.id > 1)}
          hasNext={
            (activeIdx >= 0 && activeIdx < filtered.length - 1) ||
            (activeIdx === -1 && activeQuestion.id < questions.length)
          }
          onNavigateQuestion={goToQuestion}
        />
      )}
    </div>
  );
}
