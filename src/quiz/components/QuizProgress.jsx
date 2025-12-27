import React from 'react';
import { useQuiz } from '../QuizContext';
import './QuizProgress.css';

export function QuizProgress() {
  const { currentIndex, totalQuestions, progress } = useQuiz();

  return (
    <div className="quiz-progress-container">
      <div className="quiz-progress-text">
        Question {currentIndex + 1} of {totalQuestions}
      </div>
      <div className="quiz-progress-bar-outer">
        <div 
          className="quiz-progress-bar-inner" 
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
