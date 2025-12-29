import React, { useState } from 'react';
// import logo from '../assets/dclogo.png';
import logo from '../assets/dc-logo.svg';

export default function LandingHome({ onSelectRole, onStartQuiz, onViewSavedResults }) {
  // Optional: State to handle selection if needed later
  const [, setRole] = useState(null);
  const [hasSavedResults] = useState(() => {
    // Check if results are stored in localStorage
    const savedResults = localStorage.getItem('quizResults');
    return !!savedResults;
  });

  const handleSelection = (selectedRole) => {
    setRole(selectedRole);
    if (onSelectRole) onSelectRole(selectedRole);
  };

  return (
    <div className="app-root app-gradient">
      <header className="quiz-screen-header">
        <img src={logo} alt="Debaters' Council Logo" className="quiz-screen-logo" />
        <div className="quiz-screen-year">
          <div className="year-label">DC WRAPPED</div>
          <div className="year-number">2025</div>
        </div>
      </header>
      <div className="landing-card slide-center">
        
        {/* Logo Section */}
        <div className="logo-lockup">
          <img src={logo} alt="Debaters' Council Logo" className="logo-image" />
        </div>

        {/* Typewriter Text */}
        <div className="typewriter-wrapper">
          <h1 className="typewriter-text">Let's get started.</h1>
        </div>

        <p className="landing-question">Are you a</p>

        {/* Buttons */}
        <div className="landing-actions">
          <button 
            className="secondary-button landing-btn"
            onClick={() => handleSelection('judge')}
          >
            Judge
          </button>
          
          <button 
            className="secondary-button landing-btn"
            onClick={() => handleSelection('debater')}
          >
            Debater
          </button>
        </div>

        {/* Quiz Button */}
        {onStartQuiz && (
          <div className="landing-quiz-section">
            <div className="landing-quiz-divider"></div>
            <button 
              className="secondary-button landing-btn"
              onClick={onStartQuiz}
            >
              Take the Personality Quiz
            </button>
            {hasSavedResults && onViewSavedResults && (
              <button 
                className="secondary-button landing-btn"
                onClick={onViewSavedResults}
                style={{ marginTop: '10px' }}
              >
                View Your Results
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
}