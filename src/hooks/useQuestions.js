import { useMemo } from 'react';
import questionsData from '../data/questions.json';
import conceptsData from '../data/grammarConcepts.json';

export function useQuestions() {
  const questions = questionsData;
  const concepts = conceptsData;

  const questionMap = useMemo(() => {
    const map = {};
    questions.forEach((q) => {
      map[q.id] = q;
    });
    return map;
  }, [questions]);

  const topics = useMemo(() => {
    return Array.from(new Set(questions.map((q) => q.topic))).sort();
  }, [questions]);

  const getSubTopics = (topic) => {
    if (!topic || topic === 'ALL') {
      return Array.from(new Set(questions.map((q) => q.subTopic))).sort();
    }
    return Array.from(
      new Set(questions.filter((q) => q.topic === topic).map((q) => q.subTopic))
    ).sort();
  };

  return { questions, concepts, questionMap, topics, getSubTopics };
}
