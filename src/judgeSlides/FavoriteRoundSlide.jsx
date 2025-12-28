import React from 'react';

export function FavoriteRoundSlide({ slide }) {
  const { favoriteRound = 'Round 1', judgedCount = 0 } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle">
        Your favorite round?
      </p>
      
      <h2 style={{ 
        fontSize: '5rem', 
        fontWeight: '900',
        lineHeight: '1.2',
        margin: '1rem 0'
      }}>
        {favoriteRound.toUpperCase()}
      </h2>
      
      <p className="slide-title" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>
        You judged it {judgedCount} times this year.
      </p>
      
      <p className="slide-footnote" style={{ marginTop: '2rem' }}>
        Must be something special about it.
      </p>
    </div>
  );
}

export function FavoriteRoundSlideBackground() {
  return null;
}
