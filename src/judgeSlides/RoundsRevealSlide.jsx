import React from 'react';

export function RoundsRevealSlide({ slide }) {
  const { prelims = 0, breaks = 0 } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle">
        Alright.
      </p>
      
      <p className="slide-title" style={{ fontSize: '1.8rem', margin: '0.5rem 0' }}>
        You've judged
      </p>
      
      <h2 style={{ 
        fontSize: '4.5rem', 
        fontWeight: '900',
        lineHeight: '1.2',
        margin: '0.5rem 0'
      }}>
        {prelims} PRELIMS
      </h2>
      
      <h2 style={{ 
        fontSize: '4.5rem', 
        fontWeight: '900',
        lineHeight: '1.2',
        margin: '0.5rem 0'
      }}>
        {breaks} BREAKS.
      </h2>
      
      <p className="slide-footnote" style={{ marginTop: '2rem', fontSize: '0.85rem' }}>
        You do know you don't get paid, right?
      </p>
    </div>
  );
}

export function RoundsRevealSlideBackground() {
  return null;
}
