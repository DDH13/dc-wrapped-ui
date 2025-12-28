import React, { useState, useEffect } from 'react';
import { useQuiz } from '../QuizContext';
import { QuizProgress } from './QuizProgress';
import { QUESTION_TYPES } from '../quizData';
import dcLogo from '../../assets/dc-logo.svg';
import './QuestionScreen.css';

export function QuestionScreen({ onReturnToHome }) {
  const { 
    currentQuestion, 
    answerQuestion, 
    nextQuestion, 
    previousQuestion,
    getAnswer,
    hasAnswered,
    isFirstQuestion,
    isLastQuestion
  } = useQuiz();

  const [selectedValue, setSelectedValue] = useState(null);

  useEffect(() => {
    // Load existing answer when question changes
    const existingAnswer = getAnswer(currentQuestion.id);
    setSelectedValue(existingAnswer || null);
  }, [currentQuestion.id, getAnswer]);

  const handleSelect = (value) => {
    setSelectedValue(value);
    answerQuestion(currentQuestion.id, value);
  };

  const handleNext = () => {
    if (selectedValue !== null) {
      nextQuestion();
    }
  };

  const isAnswered = hasAnswered(currentQuestion.id);
  const canProceed = selectedValue !== null;

  return (
    <div className="question-screen">
      {/* Header with logo and year */}
      <header className="quiz-screen-header">
        <img 
          src={dcLogo} 
          alt="Debate Council Logo" 
          className="quiz-screen-logo" 
          onClick={onReturnToHome}
          title="Return to Home"
        />
        <div className="quiz-screen-year">
          <div className="year-label">DC WRAPPED</div>
          <div className="year-number">2025</div>
        </div>
      </header>

      <div className="question-card">
        <QuizProgress />
        
        <h2 className="question-text">{currentQuestion.text}</h2>
        
        {currentQuestion.type === QUESTION_TYPES.LIKERT && (
          <LikertScale 
            options={currentQuestion.options}
            selectedValue={selectedValue}
            onSelect={handleSelect}
          />
        )}
        
        {currentQuestion.type === QUESTION_TYPES.MCQ && (
          <MultipleChoice 
            options={currentQuestion.options}
            selectedValue={selectedValue}
            onSelect={handleSelect}
          />
        )}
        
        <div className="question-navigation">
          {!isFirstQuestion && (
            <button 
              className="question-nav-button back-button"
              onClick={previousQuestion}
            >
              ← Back
            </button>
          )}
          
          <button 
            className={`question-nav-button next-button ${!canProceed ? 'disabled' : ''}`}
            onClick={handleNext}
            disabled={!canProceed}
          >
            {isLastQuestion ? 'See Results' : 'Next'} →
          </button>
        </div>
      </div>
    </div>
  );
}

function LikertScale({ options, selectedValue, onSelect }) {
  return (
    <div className="likert-scale">
      <div className="likert-scale-track">
        {options.map((option, index) => (
          <div 
            key={option.value} 
            className="likert-scale-item"
            style={{ left: `${(index / (options.length - 1)) * 100}%` }}
          >
            <button
              className={`likert-scale-circle ${selectedValue === option.value ? 'selected' : ''}`}
              onClick={() => onSelect(option.value)}
            >
              <div className="likert-scale-dot" />
            </button>
            <span className="likert-scale-label">{option.label}</span>
          </div>
        ))}
        <div className="likert-scale-line" />
      </div>
    </div>
  );
}

function MultipleChoice({ options, selectedValue, onSelect }) {
  return (
    <div className="mcq-options">
      {options.map((option) => (
        <button
          key={option.value}
          className={`mcq-option ${selectedValue === option.value ? 'selected' : ''}`}
          onClick={() => onSelect(option.value)}
        >
          <div className="mcq-radio">
            {selectedValue === option.value && <div className="mcq-dot" />}
          </div>
          <span className="mcq-label">{option.label}</span>
        </button>
      ))}
    </div>
  );
}
