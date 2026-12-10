import React, { useState } from 'react';
import { useQuiz } from '../QuizContext';
import { getDimensionLabel, getDimensionDescription, DIMENSIONS, getDimensionEndLabels } from '../quizData';
import { PersonalityMatches } from './PersonalityMatches';
import dcLogo from '../../assets/dc-logo.svg';
import { SEASON } from '../../constants';
import './QuizResults.css';

export function QuizResults({ onRetake, onReturn, onSavePrompt, hasAuth, resultsSaved, onViewPersonalities, savedResult }) {
  const quizContext = useQuiz();
  const result = savedResult || quizContext.result;
  const [showMatches, setShowMatches] = useState(false);
  const [showExploreWarning, setShowExploreWarning] = useState(false);
  const [showRetakeWarning, setShowRetakeWarning] = useState(false);
  const [showReturnWarning, setShowReturnWarning] = useState(false);

  if (!result) {
    return <div>Loading results...</div>;
  }

  const { personalityType, dimensionScores } = result;

  return (
    <div className="quiz-results">
      <header className="quiz-screen-header">
        <img 
          src={dcLogo} 
          alt="Debate Council Logo" 
          className="quiz-screen-logo" 
        />
          <span className="wrapped-logo px">DC Wrapped <span className="red">{SEASON}</span></span>
      </header>
      <div className="results-card">
        <div className="results-header">
          <div className="results-icon"></div>
          {personalityType.id && (
            <img 
              src={new URL(`../../assets/personalities/${personalityType.id.charAt(0).toUpperCase() + personalityType.id.slice(1)}.svg`, import.meta.url).href}
              alt={personalityType.name}
              className="results-image"
              onError={(e) => {
                // Fallback to .png if .svg doesn't exist
                e.target.src = new URL(`../../assets/personalities/${personalityType.id.charAt(0).toUpperCase() + personalityType.id.slice(1)}.png`, import.meta.url).href;
                e.target.onerror = () => {
                  e.target.style.display = 'none';
                };
              }}
            />
          )}
          <h1 className="results-title">{personalityType.name}</h1>
          <h1 className="results-subtitle">{personalityType.code} {personalityType.icon}</h1>
          <p className="results-description">{personalityType.description}</p>
        </div>

        {/* <div className="results-traits">
          <h3 className="results-section-title">Your Key Traits</h3>
          <div className="trait-tags">
            {personalityType.traits.map((trait, index) => (
              <span key={index} className="trait-tag">{trait}</span>
            ))}
          </div>
        </div> */}

        <div className="results-dimensions">
          <h3 className="results-section-title">Your Traits</h3>
          {Object.entries(dimensionScores).map(([dimension, score]) => (
            <DimensionBar 
              key={dimension}
              label={getDimensionLabel(dimension)}
              description={getDimensionDescription(dimension, score)}
              score={score}
              dimension={dimension}
            />
          ))}
        </div>

        <div className="results-actions">
          <button className="results-button secondary" onClick={() => {
            if (!resultsSaved) {
              setShowRetakeWarning(true);
            } else {
              onRetake();
            }
          }}>
            Retake Quiz
          </button>
          {onViewPersonalities && (
            <button className="results-button primary" onClick={() => {
              if (!resultsSaved) {
                setShowExploreWarning(true);
              } else {
                onViewPersonalities();
              }
            }}>
              Explore All Personalities
            </button>
          )}
          <div className="button-wrapper">
            <button 
              className="results-button primary" 
              onClick={() => setShowMatches(true)}
              disabled={!resultsSaved}
            >
              Find Matches
            </button>
            {!resultsSaved && (
              <div className="button-tooltip">
                Save your results first to find matches
              </div>
            )}
          </div>
          {!hasAuth && (
            <button className="results-button primary" onClick={onSavePrompt}>
              Save My Results
            </button>
          )}
          {onReturn && (
            <button className="results-button secondary" onClick={() => {
              if (!resultsSaved) {
                setShowReturnWarning(true);
              } else {
                onReturn();
              }
            }}>
              {hasAuth ? 'Return to Wrapped' : 'Return to Home'}
            </button>
          )}
        </div>
      </div>

      {showMatches && (
        <PersonalityMatches 
          personalityCode={personalityType.code}
          personalityName={personalityType.name}
          onClose={() => setShowMatches(false)}
        />
      )}

      {showExploreWarning && (
        <div className="modal-overlay" onClick={() => setShowExploreWarning(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Unsaved Results</h2>
            <p>Your results will be lost if you navigate away without saving. Do you want to save your results first?</p>
            <div className="modal-actions">
              <button className="modal-button secondary" onClick={() => setShowExploreWarning(false)}>
                Cancel
              </button>
              <button className="modal-button secondary" onClick={() => {
                setShowExploreWarning(false);
                onViewPersonalities();
              }}>
                Explore Anyway
              </button>
              <button className="modal-button primary" onClick={() => {
                setShowExploreWarning(false);
                onSavePrompt();
              }}>
                Save Results
              </button>
            </div>
          </div>
        </div>
      )}

      {showRetakeWarning && (
        <div className="modal-overlay" onClick={() => setShowRetakeWarning(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Retake Quiz</h2>
            <p>Your saved results will be lost if you retake the quiz. Are you sure?</p>
            <div className="modal-actions">
              <button className="modal-button secondary" onClick={() => setShowRetakeWarning(false)}>
                Cancel
              </button>
              <button className="modal-button primary" onClick={() => {
                setShowRetakeWarning(false);
                localStorage.clear();
                onRetake();
              }}>
                Yes, Retake Quiz
              </button>
            </div>
          </div>
        </div>
      )}

      {showReturnWarning && (
        <div className="modal-overlay" onClick={() => setShowReturnWarning(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Unsaved Results</h2>
            <p>Your results will be lost if you leave without saving. Do you want to save your results first?</p>
            <div className="modal-actions">
              <button className="modal-button secondary" onClick={() => setShowReturnWarning(false)}>
                Cancel
              </button>
              <button className="modal-button secondary" onClick={() => {
                setShowReturnWarning(false);
                onReturn();
              }}>
                Leave Anyway
              </button>
              <button className="modal-button primary" onClick={() => {
                setShowReturnWarning(false);
                onSavePrompt();
              }}>
                Save Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function DimensionBar({ label, description, score, dimension }) {
  const percentageRight = (score / 10) * 100;
  const percentageLeft = 100 - percentageRight;
  const { left, right } = getDimensionEndLabels(dimension);
  
  return (
    <div className="dimension-bar">
      <div className="dimension-header">
        <span className="dimension-label">{label}</span>
        <span className="dimension-description">{description}</span>
      </div>
      <div className="dimension-spectrum">
        <span className="spectrum-label left">{left}</span>
        <div className="dimension-track">
          <div 
            className="dimension-fill left-fill" 
            style={{ 
              width: `${percentageLeft}%`,
              background: 'linear-gradient(90deg, #f97316 0%, #ea580c 100%)'
            }}
          >
            <span className="dimension-score">{percentageLeft.toFixed(0) + '%'}</span>
          </div>
          <div className="center-indicator"></div>
          <div 
            className="dimension-fill right-fill" 
            style={{ 
              width: `${percentageRight}%`,
              background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
            }}
          >
            <span className="dimension-score">{percentageRight.toFixed(0) + '%'}</span>
          </div>
        </div>
        <span className="spectrum-label right">{right}</span>
      </div>
    </div>
  );
}

function getBarColor(score) {
  if (score < 4) return 'linear-gradient(90deg, #F59E0B 0%, #F97316 100%)';
  if (score > 6) return 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
  return 'linear-gradient(90deg, #10B981 0%, #059669 100%)';
}
