import React from 'react';

export function ScoringPatternIntroSlide({ slide }) {
  const { firstName, firstSpeaker = 0, secondSpeaker = 0, thirdSpeaker = 0 } = slide.data;

  // Generate dynamic quote based on scoring patterns
  const generateQuote = () => {
    const scores = [
      { position: 'Prime Ministers', value: firstSpeaker },
      { position: 'Deputy Prime Ministers', value: secondSpeaker },
      { position: 'Whips', value: thirdSpeaker }
    ];
    
    // Sort by score to find highest and lowest
    const sortedScores = [...scores].sort((a, b) => b.value - a.value);
    const highest = sortedScores[0];
    const lowest = sortedScores[2];
    const difference = highest.value - lowest.value;
    
    // If significant difference (0.66+ points)
    if (difference >= 0.66) {
      return `"${highest.position} > ${lowest.position}"`;
    }
    
    // No significant difference - check overall level
    const averageScore = (firstSpeaker + secondSpeaker + thirdSpeaker) / 3;
    
    if (averageScore < 74.5) {
      return '"All speakers are bad"';
    } else if (averageScore > 76) {
      return '"All speakers are good"';
    } else {
      return '"This circuit is just mediocre"';
    }
  };

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ fontStyle: 'italic', marginBottom: '2.5rem', fontSize: '1.1rem' }}>
        {generateQuote()}<br/>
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
