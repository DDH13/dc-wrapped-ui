import React from 'react';

export function ScoringPatternIntroSlide({ slide }) {
  const { firstName } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ fontStyle: 'italic', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
        {/* TODO dynamic */}
        "Prime Ministers &gt; Whips"<br/>
        <span style={{ fontStyle: 'normal', fontSize: '0.9rem' }}>— {firstName}</span>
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
        HOW DO YOU<br/>
        USUALLY SCORE<br/>
        DIFFERENT<br/>
        SPEAKERS?
      </h2>
    </div>
  );
}

export function ScoringPatternIntroSlideBackground() {
  return null;
}
