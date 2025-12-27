import React from 'react';

export function RoundsIntroSlide({ slide }) {
  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ marginBottom: '2rem' }}>
        To start off,
      </p>
      
      <h2 style={{ 
        fontSize: '3.5rem', 
        fontWeight: '900',
        lineHeight: '1.1',
        textAlign: 'center',
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        margin: 0
      }}>
        LET'S SEE HOW<br/>
        MANY ROUNDS<br/>
        YOU'VE ADJED<br/>
        IN 2025.
      </h2>
    </div>
  );
}

export function RoundsIntroSlideBackground() {
  return null;
}
