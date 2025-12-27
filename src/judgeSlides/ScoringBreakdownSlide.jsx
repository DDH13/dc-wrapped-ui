import React from 'react';

export function ScoringBreakdownSlide({ slide }) {
  const { 
    firstSpeaker = 77.77, 
    secondSpeaker = 77.77, 
    thirdSpeaker = 77.77 
  } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-title" style={{ marginBottom: '1.5rem' }}>
        On average, you score
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="slide-subtitle" style={{ 
            fontSize: '1.2rem', 
            fontWeight: '700',
            letterSpacing: '0.05em',
            marginBottom: '0.25rem'
          }}>
            1ST SPEAKERS:
          </div>
          <div style={{ fontSize: '3.5rem', fontWeight: '900', lineHeight: '1' }}>
            {firstSpeaker.toFixed(2)}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div className="slide-subtitle" style={{ 
            fontSize: '1.2rem', 
            fontWeight: '700',
            letterSpacing: '0.05em',
            marginBottom: '0.25rem'
          }}>
            2ND SPEAKERS:
          </div>
          <div style={{ fontSize: '3.5rem', fontWeight: '900', lineHeight: '1' }}>
            {secondSpeaker.toFixed(2)}
          </div>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div className="slide-subtitle" style={{ 
            fontSize: '1.2rem', 
            fontWeight: '700',
            letterSpacing: '0.05em',
            marginBottom: '0.25rem'
          }}>
            3RD SPEAKERS:
          </div>
          <div style={{ fontSize: '3.5rem', fontWeight: '900', lineHeight: '1' }}>
            {thirdSpeaker.toFixed(2)}
          </div>
        </div>
      </div>
      
      <p className="slide-footnote" style={{ marginTop: '1.5rem', fontSize: '0.85rem' }}>
        Maybe let the teams know your scoring pattern pre-debate next time.
      </p>
    </div>
  );
}

export function ScoringBreakdownSlideBackground() {
  return null;
}
