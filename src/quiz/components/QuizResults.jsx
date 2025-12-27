import React from 'react';
import { useQuiz } from '../QuizContext';
import { getDimensionLabel, getDimensionDescription, DIMENSIONS } from '../quizData';
import './QuizResults.css';

export function QuizResults({ onRetake, onReturn, onSavePrompt, hasAuth }) {
  const { result } = useQuiz();

  if (!result) {
    return <div>Loading results...</div>;
  }

  const { personalityType, dimensionScores } = result;

  return (
    <div className="quiz-results">
      <div className="results-card">
        <div className="results-header">
          <div className="results-icon">{personalityType.icon}</div>
          <h1 className="results-title">{personalityType.name}</h1>
          <p className="results-description">{personalityType.description}</p>
        </div>

        <div className="results-traits">
          <h3 className="results-section-title">Your Key Traits</h3>
          <div className="trait-tags">
            {personalityType.traits.map((trait, index) => (
              <span key={index} className="trait-tag">{trait}</span>
            ))}
          </div>
        </div>

        <div className="results-dimensions">
          <h3 className="results-section-title">Your Debate Profile</h3>
          {Object.entries(dimensionScores).map(([dimension, score]) => (
            <DimensionBar 
              key={dimension}
              label={getDimensionLabel(dimension)}
              description={getDimensionDescription(dimension, score)}
              score={score}
            />
          ))}
        </div>

        <div className="results-strengths">
          <h3 className="results-section-title">Your Strengths</h3>
          <ul className="strengths-list">
            {personalityType.strengths.map((strength, index) => (
              <li key={index} className="strength-item">
                <span className="strength-icon">✓</span>
                {strength}
              </li>
            ))}
          </ul>
        </div>

        <div className="results-advice">
          <h3 className="results-section-title">Growth Opportunity</h3>
          <p className="advice-text">{personalityType.advice}</p>
        </div>

        <div className="results-actions">
          <button className="results-button secondary" onClick={onRetake}>
            Retake Quiz
          </button>
          {!hasAuth && (
            <button className="results-button primary" onClick={onSavePrompt}>
              Save My Results
            </button>
          )}
          {onReturn && (
            <button className="results-button primary" onClick={onReturn}>
              {hasAuth ? 'Return to Wrapped' : 'Return to Home'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function DimensionBar({ label, description, score }) {
  const percentage = (score / 10) * 100;
  
  return (
    <div className="dimension-bar">
      <div className="dimension-header">
        <span className="dimension-label">{label}</span>
        <span className="dimension-description">{description}</span>
      </div>
      <div className="dimension-track">
        <div 
          className="dimension-fill" 
          style={{ 
            width: `${percentage}%`,
            background: getBarColor(score)
          }}
        >
          <span className="dimension-score">{score.toFixed(1)}</span>
        </div>
      </div>
    </div>
  );
}

function getBarColor(score) {
  if (score < 4) return 'linear-gradient(90deg, #F59E0B 0%, #F97316 100%)';
  if (score > 6) return 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
  return 'linear-gradient(90deg, #10B981 0%, #059669 100%)';
}
