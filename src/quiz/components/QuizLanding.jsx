import React from 'react';
import './QuizLanding.css';

export function QuizLanding({ onStart, hasAuth }) {
  return (
    <div className="quiz-landing">
      <div className="quiz-landing-content">
        <div className="quiz-icon">🧠</div>
        <h1 className="quiz-landing-title">Discover Your Debate Personality</h1>
        <p className="quiz-landing-description">
          Take our quick personality quiz to discover your unique debate style. 
          Are you a Strategic Analyst, Passionate Advocate, or something else entirely?
        </p>
        
        <div className="quiz-landing-features">
          <div className="quiz-feature">
            <span className="quiz-feature-icon">⏱️</span>
            <span className="quiz-feature-text">Takes just 2-3 minutes</span>
          </div>
          <div className="quiz-feature">
            <span className="quiz-feature-icon">📊</span>
            <span className="quiz-feature-text">10 carefully crafted questions</span>
          </div>
          <div className="quiz-feature">
            <span className="quiz-feature-icon">✨</span>
            <span className="quiz-feature-text">Personalized insights</span>
          </div>
          {hasAuth && (
            <div className="quiz-feature">
              <span className="quiz-feature-icon">💾</span>
              <span className="quiz-feature-text">Your results will be saved</span>
            </div>
          )}
        </div>

        <button className="quiz-start-button" onClick={onStart}>
          Start Quiz
        </button>
        
        <p className="quiz-landing-note">
          No wrong answers – just discover what makes you unique!
        </p>
      </div>
    </div>
  );
}
