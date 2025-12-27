import React from 'react';

export function AverageSpeechScoreSlide({ slide }) {
  const { averageScore = 77.65 } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-title" style={{ fontSize: '1.4rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
        That means, on average you score a substantive speech
      </p>
      
      <h2 style={{ 
        fontSize: '6rem', 
        fontWeight: '900',
        lineHeight: '1',
        margin: '1rem 0'
      }}>
        {averageScore.toFixed(2)}
      </h2>
      
      <p className="slide-subtitle" style={{ fontSize: '1.1rem' }}>
        Nice.
      </p>
    </div>
  );
}

export function AverageSpeechScoreSlideBackground() {
  return null;
}
