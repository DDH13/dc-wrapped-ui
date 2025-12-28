import React, { useState, useEffect } from 'react';
import { fetchDebatersByPersonality } from '../../api';
import './PersonalityMatches.css';

export function PersonalityMatches({ personalityCode, personalityName, onClose }) {
  const [debaters, setDebaters] = useState([]);
  const [judges, setJudges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadPeople = async () => {
      try {
        setLoading(true);
        const data = await fetchDebatersByPersonality(personalityCode);
        
        // Handle the response which contains debaterFullNames and judgeFullNames
        const debaterNames = data?.debaterFullNames || [];
        const judgeNames = data?.judgeFullNames || [];
        
        setDebaters(debaterNames);
        setJudges(judgeNames);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch people:', err);
        setError('Failed to load people with this personality.');
      } finally {
        setLoading(false);
      }
    };

    loadPeople();
  }, [personalityCode]);

  const totalCount = debaters.length + judges.length;

  return (
    <div className="personality-matches-overlay">
      <div className="personality-matches-card">
        <div className="personality-matches-header">
          <h2 className="personality-matches-title">
            Meet Your {personalityName.replace(/^The\s+/i, '')} Brethren
          </h2>
          <button className="personality-matches-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {loading && (
          <div className="personality-matches-loading">
            <p>Loading people with your personality...</p>
          </div>
        )}

        {error && (
          <div className="personality-matches-error">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && totalCount === 0 && (
          <div className="personality-matches-empty">
            <p>No one with this personality found yet. Be the first!</p>
          </div>
        )}

        {!loading && !error && totalCount > 0 && (
          <div className="personality-matches-list">
            <p className="personality-matches-count">
              Found {totalCount} person{totalCount !== 1 ? 's' : ''} who share your personality
            </p>

            {debaters.length > 0 && (
              <div className="personality-section">
                <h3 className="personality-section-title debater-section-title">
                  Debaters
                </h3>
                <div className="people-grid">
                  {debaters.map((name, index) => (
                    <div key={`debater-${index}`} className="person-card debater-card">
                      <div className="person-name">{name}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {judges.length > 0 && (
              <div className="personality-section">
                <h3 className="personality-section-title judge-section-title">
                  Judges
                </h3>
                <div className="people-grid">
                  {judges.map((name, index) => (
                    <div key={`judge-${index}`} className="person-card judge-card">
                      <div className="person-name">{name}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="personality-matches-actions">
          <button className="personality-matches-button" onClick={onClose}>
            Back to Results
          </button>
        </div>
      </div>
    </div>
  );
}
