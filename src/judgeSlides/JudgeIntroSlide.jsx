import React from 'react';

export function JudgeIntroSlide({ slide, onNext }) {
  const { firstName } = slide.data;

  return (
    <div className="slide-inner welcome-layout" onClick={onNext}>
      <div className="welcome-content">
        
        <h1 className="welcome-title">
          Dear {firstName},
        </h1>
        
        <p className="welcome-text">
          From all of us here at <strong>The Debaters' Council</strong>, our heartiest 
          congratulations on an incredible year of judging. Your dedication and expertise 
          have been instrumental in shaping young minds and helping debaters grow throughout 
          the circuit.
        </p>
        
        <p className="welcome-text highlight">
          We've crunched the numbers and done the math.
        </p>
        
        <p className="welcome-text" style={{ textAlign: 'center', marginTop: '1rem' }}>
          Here is
        </p>
      </div>

      <div className="welcome-hero">
        <div className="hero-word-your">YOUR</div>
        <div className="hero-word-year glitch-text-mask">2025</div>
        <div className="hero-word-wrapped">DC WRAPPED</div>
      </div>
    </div>
  );
}

export function JudgeIntroSlideBackground() {
  return null;
}
