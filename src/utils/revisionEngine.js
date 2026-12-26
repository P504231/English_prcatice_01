export function buildRevisionQueues(questions, progress) {
  const attempts = progress.attempts || {};
  const bookmarks = new Set(progress.bookmarks || []);

  const incorrect = [];
  const skipped = [];
  const bookmarked = [];
  const masteredAfterMistake = [];
  const priorityQueue = [];

  questions.forEach((q) => {
    const rec = attempts[q.id];
    const isBookmarked = bookmarks.has(q.id);
    if (isBookmarked) bookmarked.push(q);

    if (rec) {
      if (rec.skipped && rec.total === 0) {
        skipped.push(q);
      }
      if (rec.total > 0 && !rec.lastCorrect) {
        incorrect.push(q);
      }
      if (rec.incorrect > 0 && rec.correct >= 2 && rec.lastCorrect) {
        masteredAfterMistake.push(q);
      }
      // Compute priority score for Smart Revision
      let score = 0;
      if (rec.incorrect > 0) score += rec.incorrect * 30;
      if (rec.total > 0 && !rec.lastCorrect) score += 50;
      if (isBookmarked) score += 25;
      if (rec.skipped) score += 15;
      if (score > 0) {
        priorityQueue.push({
          ...q,
          priorityScore: score,
          accuracy: rec.total > 0 ? Math.round((rec.correct / rec.total) * 100) : 0,
          attemptsCount: rec.total || 0,
          incorrectCount: rec.incorrect || 0,
          lastDate: rec.lastDate || null
        });
      }
    } else if (isBookmarked) {
      priorityQueue.push({
        ...q,
        priorityScore: 25,
        accuracy: 0,
        attemptsCount: 0,
        incorrectCount: 0,
        lastDate: null
      });
    }
  });

  priorityQueue.sort((a, b) => b.priorityScore - a.priorityScore || a.id - b.id);

  return {
    incorrect,
    skipped,
    bookmarked,
    masteredAfterMistake,
    priorityQueue
  };
}

export function getDailyChallenge(questions, progress) {
  const todaySeed = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const seedNum = Number(todaySeed) || 20261226;
  const attempts = progress.attempts || {};

  // Prioritize incorrect or weak-topic questions, fill rest deterministically for today
  const weakPool = questions.filter((q) => {
    const rec = attempts[q.id];
    return rec && rec.incorrect > 0;
  });
  const unattemptedPool = questions.filter((q) => !attempts[q.id] || attempts[q.id].total === 0);

  const selected = [];
  const used = new Set();

  for (const q of weakPool) {
    if (selected.length >= 6) break;
    selected.push(q);
    used.add(q.id);
  }

  const fallbackPool = unattemptedPool.length >= 10 ? unattemptedPool : questions;
  let idx = seedNum % fallbackPool.length;
  while (selected.length < 10 && used.size < questions.length) {
    const candidate = fallbackPool[idx % fallbackPool.length];
    if (!used.has(candidate.id)) {
      selected.push(candidate);
      used.add(candidate.id);
    }
    idx += 7;
  }
  return selected;
}
