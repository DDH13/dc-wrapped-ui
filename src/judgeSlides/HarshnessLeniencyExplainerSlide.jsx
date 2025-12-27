import React from 'react';

export function HarshnessLeniencyExplainerSlide({ slide }) {
  return (
    <div className="slide-inner slide-center">
      <p className="slide-title" style={{ marginBottom: '2rem' }}>
        This section needs a little explanation.<br/>
        Bare with us.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Harshness Block */}
        <div style={{ 
          textAlign: 'center',
          padding: '1.25rem',
          background: 'rgba(239, 68, 68, 0.1)',
          borderRadius: '12px',
          border: '2px solid rgba(239, 68, 68, 0.3)'
        }}>
          <h3 style={{ 
            fontSize: '2rem', 
            fontWeight: '900',
            color: '#ef4444',
            letterSpacing: '0.05em',
            margin: '0 0 0.75rem 0'
          }}>
            HARSHNESS
          </h3>
          <p className="slide-subtitle" style={{ fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
            How much lesser you score a debater, compared to<br/>
            (their usual speaker score ± 0.5)
          </p>
        </div>

        {/* Leniency Block */}
        <div style={{ 
          textAlign: 'center',
          padding: '1.25rem',
          background: 'rgba(34, 197, 94, 0.1)',
          borderRadius: '12px',
          border: '2px solid rgba(34, 197, 94, 0.3)'
        }}>
          <h3 style={{ 
            fontSize: '2rem', 
            fontWeight: '900',
            color: '#22c55e',
            letterSpacing: '0.05em',
            margin: '0 0 0.75rem 0'
          }}>
            LENIENCY
          </h3>
          <p className="slide-subtitle" style={{ fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
            How much more you score a debater, compared to<br/>
            (their usual speaker score ± 0.5)
          </p>
        </div>
      </div>
    </div>
  );
}

export function HarshnessLeniencyExplainerSlideBackground() {
  return null;
}
