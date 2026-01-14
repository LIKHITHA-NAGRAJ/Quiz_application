interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export const Results = ({ score, totalQuestions, onRestart }: ResultsProps) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  let message = '';
  if (percentage >= 80) {
    message = 'Excellent! 🎉';
  } else if (percentage >= 60) {
    message = 'Good job! 😊';
  } else if (percentage >= 40) {
    message = 'Not bad! 👍';
  } else {
    message = 'Keep practicing! 💪';
  }

  return (
    <div className="results-container">
      <h2>Quiz Complete!</h2>
      <div className="score-circle">
        <div className="score-text">
          <span className="score-percentage">{percentage}%</span>
          <span className="score-fraction">{score}/{totalQuestions} correct</span>
        </div>
      </div>
      <p className="result-message">{message}</p>
      <button className="restart-button" onClick={onRestart}>
        Try Again
      </button>
    </div>
  );
};
