import { useState } from 'react';
import type { Question } from '../types/quiz';

interface QuizProps {
  questions: Question[];
  onQuizComplete: (score: number) => void;
}

const formatDifficulty = (difficulty?: Question['difficulty']) => {
  switch (difficulty) {
    case 'easy':
      return 'Easy';
    case 'hard':
      return 'Challenging';
    case 'medium':
    default:
      return 'Moderate';
  }
};

export const Quiz = ({ questions, onQuizComplete }: QuizProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  if (questions.length === 0) {
    return null;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  const handleAnswer = (optionIndex: number) => {
    if (showFeedback) return;

    setSelectedOption(optionIndex);
    setShowFeedback(true);
    const isCorrect = optionIndex === currentQuestion.correctAnswer;
    const nextScore = score + (isCorrect ? 1 : 0);

    if (isCorrect) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      if (isLastQuestion) {
        onQuizComplete(nextScore);
      } else {
        setCurrentQuestionIndex((prev) => prev + 1);
        setSelectedOption(null);
        setShowFeedback(false);
      }
    }, 1500);
  };

  const progressValue = showFeedback ? currentQuestionIndex + 1 : currentQuestionIndex;
  const progressMax = questions.length;

  return (
    <div className="quiz-container glass-card">
      <div className="quiz-header">
        <div>
          <p className="question-count">
            Question {currentQuestionIndex + 1} / {questions.length}
          </p>
          <h2>{currentQuestion.question}</h2>
        </div>
        <div className="score-pill">
          <span>Score</span>
          <strong>{score}</strong>
        </div>
      </div>

      <progress
        className="progress-bar"
        value={progressValue}
        max={progressMax}
        aria-label="Quiz progress"
      />

      <div className="question-meta">
        {currentQuestion.category && <span className="chip">{currentQuestion.category}</span>}
        {currentQuestion.difficulty && (
          <span className={`chip difficulty-${currentQuestion.difficulty}`}>
            {formatDifficulty(currentQuestion.difficulty)}
          </span>
        )}
        {currentQuestion.state && <span className="chip muted">{currentQuestion.state}</span>}
      </div>

      {currentQuestion.hint && (
        <div className="hint-card">
          <strong>Hint</strong>
          <p>{currentQuestion.hint}</p>
        </div>
      )}

      <div className="options">
        {currentQuestion.options.map((option, index) => {
          let className = 'option';

          if (showFeedback) {
            if (index === currentQuestion.correctAnswer) {
              className += ' correct';
            } else if (index === selectedOption && index !== currentQuestion.correctAnswer) {
              className += ' incorrect';
            }
          } else if (selectedOption === index) {
            className += ' selected';
          }

          return (
            <button
              key={index}
              className={className}
              onClick={() => handleAnswer(index)}
              disabled={showFeedback}
            >
              <span className="option-index">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
