import { useMemo, useState } from 'react';
import type { Question } from './types/quiz';
import { Quiz } from './components/Quiz';
import { Results } from './components/Results';
import { quizData } from './data/quizData';
import { useQuestionBank } from './hooks/useQuestionBank';
import './App.css';

const QUESTIONS_PER_ROUND = 50;
const USED_QUESTION_IDS_KEY = 'quiz_used_question_ids_v1';

const pickRandomQuestions = (questions: Question[], count: number) => {
  const pool = [...questions];

  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, Math.min(count, pool.length));
};

const readUsedQuestionIds = () => {
  try {
    const raw = localStorage.getItem(USED_QUESTION_IDS_KEY);
    if (!raw) return new Set<number>();
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set<number>();
    const ids = parsed.filter((item) => typeof item === 'number') as number[];
    return new Set<number>(ids);
  } catch {
    return new Set<number>();
  }
};

const writeUsedQuestionIds = (ids: Set<number>) => {
  try {
    localStorage.setItem(USED_QUESTION_IDS_KEY, JSON.stringify([...ids]));
  } catch {
    // ignore
  }
};

const pickFreshQuestions = (questions: Question[], count: number) => {
  const used = readUsedQuestionIds();
  let available = questions.filter((q) => !used.has(q.id));

  if (available.length < Math.min(count, questions.length)) {
    used.clear();
    available = [...questions];
  }

  const selected = pickRandomQuestions(available, count);
  selected.forEach((q) => used.add(q.id));
  writeUsedQuestionIds(used);

  return selected;
};

function App() {
  const [gameState, setGameState] = useState<'start' | 'playing' | 'finished'>('start');
  const [score, setScore] = useState(0);
  const [questionSet, setQuestionSet] = useState<Question[]>([]);

  const { questions: bank, loading, error, stats } = useQuestionBank();

  const totalPool = useMemo(() => bank.length || quizData.length, [bank.length]);

  const startQuiz = () => {
    const source = bank.length > 0 ? bank : quizData;
    setQuestionSet(pickFreshQuestions(source, QUESTIONS_PER_ROUND));
    setScore(0);
    setGameState('playing');
  };

  const resetQuestionHistory = () => {
    const ok = window.confirm(
      'Reset question history? You may see previously asked questions again.'
    );
    if (!ok) return;
    try {
      localStorage.removeItem(USED_QUESTION_IDS_KEY);
    } catch {
      // ignore
    }
  };

  const handleQuizComplete = (finalScore: number) => {
    setScore(finalScore);
    setGameState('finished');
  };

  const restartQuiz = () => {
    const source = bank.length > 0 ? bank : quizData;
    setQuestionSet(pickFreshQuestions(source, QUESTIONS_PER_ROUND));
    setGameState('playing');
    setScore(0);
  };

  return (
    <div className="app">
      <div className="aurora" aria-hidden />
      <header className="hero">
        <div className="hero-badge">India GK Challenge</div>
        <h1>Test Your India Quotient</h1>
        <p>
          Curated bank of {totalPool.toLocaleString()}+ Indian history, culture, polity, and sports
          questions. Each round serves up {QUESTIONS_PER_ROUND} fresh picks.
        </p>
        <div className="hero-stats">
          <div>
            <span>Total Pool</span>
            <strong>{totalPool.toLocaleString()}</strong>
          </div>
          <div>
            <span>Categories</span>
            <strong>{stats.categories.length || '-'}</strong>
          </div>
          <div>
            <span>Questions / Round</span>
            <strong>{QUESTIONS_PER_ROUND}</strong>
          </div>
        </div>
        {error && <div className="hero-alert">{error}</div>}
      </header>

      <main>
        {loading && (
          <div className="loader-card">
            <div className="spinner" aria-hidden />
            <p>Loading question bank…</p>
          </div>
        )}

        {!loading && gameState === 'start' && (
          <div className="start-screen glass-card">
            <h2>Ready to start?</h2>
            <p>
              You will answer {QUESTIONS_PER_ROUND} questions randomly chosen
              from a pool rich in Indian heritage, polity, geography, and sports.
            </p>
            <div className="start-actions">
              <button className="primary-button" onClick={startQuiz}>
                Start Quiz
              </button>
              <button className="secondary-button" onClick={resetQuestionHistory}>
                Reset Question History
              </button>
            </div>
          </div>
        )}

        {!loading && gameState === 'playing' && questionSet.length > 0 && (
          <Quiz
            questions={questionSet}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {!loading && gameState === 'finished' && (
          <div className="results-wrap">
            <Results
              score={score}
              totalQuestions={questionSet.length}
              onRestart={restartQuiz}
            />
            <div className="results-actions">
              <button className="secondary-button" onClick={resetQuestionHistory}>
                Reset Question History
              </button>
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>Crafted for learners across India · Inspired by competitive exam prep</p>
      </footer>
    </div>
  );
}

export default App;
