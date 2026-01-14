import { useEffect, useMemo, useState } from 'react';
import type { Question } from '../types/quiz';
import { quizData as fallbackQuestions } from '../data/quizData';

interface QuestionPayload {
  meta?: Record<string, unknown>;
  questions?: Question[];
}

export const useQuestionBank = () => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadQuestions = async () => {
      try {
        setLoading(true);
        const response = await fetch('/questions.json', { cache: 'no-store' });

        if (!response.ok) {
          throw new Error(`Unable to fetch questions (${response.status})`);
        }

        const payload = (await response.json()) as QuestionPayload | Question[];
        const questionsArray = Array.isArray(payload)
          ? payload
          : Array.isArray(payload.questions)
            ? payload.questions
            : [];

        if (isMounted) {
          if (questionsArray.length === 0) {
            setQuestions(fallbackQuestions);
            setError('Remote question bank empty. Using bundled sample set.');
          } else {
            setQuestions(questionsArray);
            setError(null);
          }
        }
      } catch (err) {
        console.error('Question bank load failed:', err);
        if (isMounted) {
          setQuestions(fallbackQuestions);
          setError('Unable to load remote question bank. Showing bundled sample set.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadQuestions();

    return () => {
      isMounted = false;
    };
  }, []);

  const stats = useMemo(() => ({
    total: questions.length,
    categories: Array.from(new Set(questions.map((q) => q.category).filter(Boolean))) as string[],
  }), [questions]);

  return { questions, loading, error, stats };
};
