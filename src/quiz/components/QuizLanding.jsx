import React from 'react';
import dcLogo from '../../assets/dc-logo.svg';
import wrappedLogo from '../../assets/wrapped-logo.svg';
import './QuizLanding.css';

export function QuizLanding({ onStart, onReturnToHome }) {
  return (
    <div className="quiz-landing">
      <header className="quiz-screen-header">
        <img 
          src={dcLogo} 
          alt="Debate Council Logo" 
          className="quiz-screen-logo"
          onClick={onReturnToHome}
          style={{ cursor: 'pointer' }}
        />
          <img src={wrappedLogo} alt="DC Wrapped 2025" className="wrapped-logo" />
      </header>
      <div className="quiz-landing-content">
        <h1 className="quiz-landing-title">
          <div>FIND OUT WHICH</div>
          <div className="quiz-landing-title-main">DEBATE PERSONALITY</div>
          <div>YOU FIT INTO!</div>
        </h1>
        <h3 className="quiz-landing-subtitle">Are you a Visionary, Disruptor, Innovator or something else entirely? 
        </h3>
        <h3 className="quiz-landing-subtitle">
          Spend 10 minutes taking our quiz to find out!
        </h3>
        <p className="quiz-landing-description">
      
        {/* <li>The cost of taking this quiz is 10 minutes from your life that you will never get back</li>
        <li>This quiz contains around 40 questions of questionable scientific value</li> */}
        
        <b>This quiz is open to any and all debaters out there!</b>
      
        </p>
        
        <button className="quiz-start-button" onClick={onStart}>
          Let's Go
        </button>
        
        <p className="quiz-landing-note">
          Don't overthink it. It's not like there are wrong answers.
        </p>
        <p className="quiz-landing-note">
          Ps. To get the best results, answer honestly and avoid defaulting to "neutral" responses.
        </p>
      </div>
    </div>
  );
}