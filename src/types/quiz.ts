export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  category?: string;
  difficulty?: Difficulty;
  state?: string;
  source?: string;
  hint?: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  showScore: boolean;
  selectedOption: number | null;
}
