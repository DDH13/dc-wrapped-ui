import React from 'react';
import dcLogo from '../../assets/dc-logo.svg';
import './QuizLanding.css';

export function QuizLanding({ onStart, hasAuth }) {
  return (
    <div className="quiz-landing">
      <header className="quiz-screen-header">
        <img 
          src={dcLogo} 
          alt="Debate Council Logo" 
          className="quiz-screen-logo" 
        />
        <div className="quiz-screen-year">
          <div className="year-label">DC WRAPPED</div>
          <div className="year-number">2025</div>
        </div>
      </header>
      <div className="quiz-landing-content">
        <h1 className="quiz-landing-title">Find Out Which Debate Box You Fit Into</h1>
        <p className="quiz-landing-description">
          Spend a few minutes answering vague questions so we can tell you
          what you already know. Are you a "Strategic Analyst" or just someone who likes being right?
        </p>
        
        <div className="quiz-landing-features">
          <div className="quiz-feature">
            <span className="quiz-feature-text">Costs you 5 minutes you won't get back</span>
          </div>
          <div className="quiz-feature">
            <span className="quiz-feature-text">30 questions of questionable scientific value</span>
          </div>
          {hasAuth && (
            <div className="quiz-feature">
              <span className="quiz-feature-text">We'll save this to your profile forever</span>
            </div>
          )}
        </div>

        <button className="quiz-start-button" onClick={onStart}>
          Let's Go
        </button>
        
        <p className="quiz-landing-note">
          Don't overthink it. It's not like there are wrong answers.
        </p>
      </div>
    </div>
  );
}