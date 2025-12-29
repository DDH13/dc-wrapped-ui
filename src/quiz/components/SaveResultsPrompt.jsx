import React, { useState } from 'react';
import './SaveResultsPrompt.css';

export function SaveResultsPrompt({ onSave, onSkip, isLoading, error }) {
  const [identifier, setIdentifier] = useState('');
  const [inputType, setInputType] = useState('email'); // 'email' or 'code'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (identifier.trim()) {
      onSave(identifier.trim(), inputType === 'code' ? 'judge' : 'debater');
    }
  };

  return (
    <div className="save-prompt-overlay">
      <div className="save-prompt-card">
        <div className="save-prompt-header">
          <h2 className="save-prompt-title">Save Your Results?</h2>
          <p className="save-prompt-description">
            Enter your email (for debaters) or judge code to save your personality results.
          </p>
        </div>

        <div className="input-type-toggle">
          <button
            className={`toggle-button ${inputType === 'email' ? 'active' : ''}`}
            onClick={() => setInputType('email')}
          >
            Debater Email
          </button>
          <button
            className={`toggle-button ${inputType === 'code' ? 'active' : ''}`}
            onClick={() => setInputType('code')}
          >
            Judge Code
          </button>
        </div>

        <form className="save-prompt-form" onSubmit={handleSubmit}>
          <input
            className="save-prompt-input"
            type={inputType === 'email' ? 'email' : 'text'}
            placeholder={inputType === 'email' ? 'your@email.com' : 'Judge code'}
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            disabled={isLoading}
          />

          {error && (
            <div className="save-prompt-error-container">
              <p className="save-prompt-error">{error}</p>
              <p className="save-prompt-error-help">
               Please fill out this{' '}
                <a href="https://forms.gle/6kFCMBtMMQVFjfch7" target="_blank" rel="noopener noreferrer">
                  technical issues form
                </a>
                .
              </p>
            </div>
          )}

          <div className="save-prompt-actions">
            <button
              type="button"
              className="save-prompt-button secondary"
              onClick={onSkip}
              disabled={isLoading}
            >
              Not Now
            </button>
            <button
              type="submit"
              className="save-prompt-button primary"
              disabled={isLoading || !identifier.trim()}
            >
              {isLoading ? 'Saving...' : 'Save Results'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
