export function filterQuestions(questions, filters, progress) {
  const attempts = progress.attempts || {};
  const bookmarks = new Set(progress.bookmarks || []);

  let result = questions.filter((q) => {
    if (filters.topic && filters.topic !== 'ALL' && q.topic !== filters.topic) return false;
    if (filters.subTopic && filters.subTopic !== 'ALL' && q.subTopic !== filters.subTopic) return false;
    if (filters.difficulty && filters.difficulty !== 'ALL' && q.difficulty !== filters.difficulty) return false;

    const rec = attempts[q.id];
    const isAttempted = Boolean(rec && rec.total > 0);
    const isIncorrect = Boolean(rec && rec.total > 0 && !rec.lastCorrect);
    const isBookmarked = bookmarks.has(q.id);

    if (filters.status === 'UNATTEMPTED' && isAttempted) return false;
    if (filters.status === 'ATTEMPTED' && !isAttempted) return false;
    if (filters.status === 'INCORRECT' && !isIncorrect) return false;
    if (filters.status === 'BOOKMARKED' && !isBookmarked) return false;
    if (filters.status === 'FLAGGED' && !q.hasDiscrepancy) return false;

    if (filters.search && filters.search.trim()) {
      const term = filters.search.trim().toLowerCase();
      if (/^\d+$/.test(term)) {
        if (String(q.id) !== term) return false;
      } else {
        const hay = `${q.id} ${q.question} ${q.topic} ${q.subTopic} ${q.exam} ${Object.values(q.options).join(' ')}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
    }
    return true;
  });

  if (filters.random) {
    result = [...result].sort(() => Math.random() - 0.5);
  }

  if (filters.limit && filters.limit !== 'ALL') {
    result = result.slice(0, Number(filters.limit));
  }

  return result;
}
