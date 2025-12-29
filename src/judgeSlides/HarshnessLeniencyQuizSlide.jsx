import React from 'react';

export function HarshnessLeniencyQuizSlide({ slide }) {
  return (
    <div className="slide-inner slide-center">
      <h2 className="slide-title" style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '2rem' }}>
        POP QUIZ:
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h3 style={{ 
          fontSize: '2rem', 
          fontWeight: '700',
          letterSpacing: '0.05em',
          margin: 0
        }}>
          DEFINE <span style={{ color: '#ef4444' }}>HARSHNESS</span>
        </h3>
        
        <h3 style={{ 
          fontSize: '2rem', 
          fontWeight: '700',
          letterSpacing: '0.05em',
          margin: 0
        }}>
          DEFINE <span style={{ color: '#22c55e' }}>LENIENCY</span>
        </h3>
      </div>
      
      <p className="slide-footnote">
        No, really. The next few stats won't make sense unless you know.
      </p>
    </div>
  );
}

export function HarshnessLeniencyQuizSlideBackground() {
  return null;
}
