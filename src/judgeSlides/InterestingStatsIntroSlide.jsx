import React from 'react';

export function InterestingStatsIntroSlide() {
  return (
    <div className="slide-inner slide-center">
      <h2 style={{ 
        fontSize: 'clamp(2rem, 8vw, 4rem)', 
        fontWeight: '900',
        lineHeight: '1.1',
        textAlign: 'center',
        letterSpacing: '-0.02em',
        textTransform: 'uppercase',
        margin: 0,
        padding: '0 1rem'
      }}>
        NOW,<br/>
        ONTO MORE<br/>
        INTERESTING<br/>
        STATS.
      </h2>
    </div>
  );
}

export function InterestingStatsIntroSlideBackground() {
  return null;
}
