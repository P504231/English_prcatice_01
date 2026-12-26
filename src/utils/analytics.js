export function computeDashboardStats(questions, progress) {
  const total = questions.length;
  const attempts = progress.attempts || {};
  const attemptedIds = Object.keys(attempts).filter((id) => attempts[id].total > 0);
  const attempted = attemptedIds.length;
  const remaining = total - attempted;

  let totalCorrectAnswers = 0;
  let totalIncorrectAnswers = 0;
  let currentlyCorrect = 0;
  let currentlyIncorrect = 0;

  const topicMap = {};
  questions.forEach((q) => {
    if (!topicMap[q.topic]) {
      topicMap[q.topic] = {
        topic: q.topic,
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: 0
      };
    }
    topicMap[q.topic].total += 1;
    const rec = attempts[q.id];
    if (rec && rec.total > 0) {
      topicMap[q.topic].attempted += 1;
      totalCorrectAnswers += rec.correct || 0;
      totalIncorrectAnswers += rec.incorrect || 0;
      if (rec.lastCorrect) {
        currentlyCorrect += 1;
        topicMap[q.topic].correct += 1;
      } else {
        currentlyIncorrect += 1;
        topicMap[q.topic].incorrect += 1;
      }
    }
  });

  const totalSubmissions = totalCorrectAnswers + totalIncorrectAnswers;
  const overallAccuracy =
    totalSubmissions > 0 ? Math.round((totalCorrectAnswers / totalSubmissions) * 100) : 0;

  const topicPerformance = Object.values(topicMap)
    .map((t) => ({
      ...t,
      accuracy: t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0
    }))
    .sort((a, b) => b.total - a.total);

  const weakestTopics = topicPerformance
    .filter((t) => t.attempted > 0)
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect)
    .slice(0, 5);

  const dailyData = Object.entries(progress.dailyActivity || {})
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, val]) => ({
      date: date.slice(5),
      attempted: val.attempted || 0,
      correct: val.correct || 0,
      accuracy: val.attempted > 0 ? Math.round((val.correct / val.attempted) * 100) : 0
    }));

  // Confidence calibration
  const confidenceStats = {
    confident: { total: 0, correct: 0 },
    unsure: { total: 0, correct: 0 },
    guessed: { total: 0, correct: 0 }
  };
  Object.values(attempts).forEach((rec) => {
    (rec.history || []).forEach((h) => {
      if (h.confidence && confidenceStats[h.confidence]) {
        confidenceStats[h.confidence].total += 1;
        if (h.correct) confidenceStats[h.confidence].correct += 1;
      }
    });
  });

  return {
    total,
    attempted,
    remaining,
    currentlyCorrect,
    currentlyIncorrect,
    totalCorrectAnswers,
    totalIncorrectAnswers,
    overallAccuracy,
    topicPerformance,
    weakestTopics,
    dailyData,
    confidenceStats
  };
}

export function formatStudyTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  return `${mins}m`;
}
