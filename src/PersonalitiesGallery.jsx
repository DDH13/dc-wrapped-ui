import React, { useState } from 'react';
import { personalityTypes, PERSONALITY_TYPE_TITLES } from './quiz/quizData';
import dcLogo from './assets/dc-logo.svg';
import './PersonalitiesGallery.css';

export function PersonalitiesGallery({ onBack }) {
  const [selectedPersonality, setSelectedPersonality] = useState(null);

  const personalities = Object.values(personalityTypes);

  const handleCardClick = (personality) => {
    setSelectedPersonality(personality);
  };

  const handleCloseModal = () => {
    setSelectedPersonality(null);
  };

  return (
    <div className="personalities-gallery">
      <header className="gallery-header">
        <div className="gallery-header-content">
          <img 
            src={dcLogo} 
            alt="Debate Council Logo" 
            className="gallery-logo"
            onClick={onBack}
            style={{ cursor: 'pointer' }}
          />
          <div className="gallery-title">
            <h1>Debate Personalities</h1>
            <p>Explore all 16 personality archetypes</p>
          </div>
        </div>
      </header>

      <div className="gallery-container">
        <div className="personalities-grid">
          {personalities.map((personality) => (
            <div
              key={personality.id}
              className="personality-card"
              onClick={() => handleCardClick(personality)}
              style={{ '--card-color': personality.color }}
            >
              <div className="card-icon">{personality.icon}</div>
              <h3 className="card-name">{personality.name}</h3>
              <p className="card-code">{personality.code}</p>
              <div className="card-overlay">
                <p className="card-overlay-text">Click to learn more</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPersonality && (
        <div className="personality-modal-overlay" onClick={handleCloseModal}>
          <div className="personality-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={handleCloseModal}>✕</button>
            
            <div className="modal-header">
              <div className="modal-title-section">
                <h2>{selectedPersonality.name}</h2>
                <p className="modal-code">{selectedPersonality.code}</p>
              </div>
            </div>

            <div className="modal-body">
              <div className="modal-image-section">
                {selectedPersonality.id && (
                  <img 
                    src={new URL(`./assets/personalities/${selectedPersonality.id.charAt(0).toUpperCase() + selectedPersonality.id.slice(1)}.svg`, import.meta.url).href}
                    alt={selectedPersonality.name}
                    className="modal-personality-image"
                    onError={(e) => {
                      e.target.src = new URL(`./assets/personalities/${selectedPersonality.id.charAt(0).toUpperCase() + selectedPersonality.id.slice(1)}.png`, import.meta.url).href;
                      e.target.onerror = () => {
                        e.target.style.display = 'none';
                      };
                    }}
                  />
                )}
              </div>

              <div className="modal-section">
                <h3>Description</h3>
                <p>{selectedPersonality.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
