import React from 'react';

const superscriptMap = (num) => {
  if (num % 10 === 1 && num % 100 !== 11) return 'ST';
  if (num % 10 === 2 && num % 100 !== 12) return 'ND';
  if (num % 10 === 3 && num % 100 !== 13) return 'RD';
  return 'TH';
} 

export function ActivityPercentileSlide({ slide }) {
  const { prelims = 0, breaks = 0, percentile = 0 } = slide.data;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-title" style={{ fontSize: '1.5rem', lineHeight: '1.5', marginBottom: '1.5rem' }}>
        With {prelims} prelims and {breaks} breaks,<br/>
        that places you in the
      </p>
      
      <h2 style={{ 
        fontSize: '5rem', 
        fontWeight: '900',
        lineHeight: '1',
        margin: '1rem 0'
      }}>
        {percentile}
        <sup style={{ 
          fontSize: '2rem',
          verticalAlign: 'super'
        }}>
          {superscriptMap(percentile)}
        </sup>
        <br/> 
        <span style={{fontSize: '3rem'}}> PERCENTILE </span>
      </h2>
      
      <p className="slide-subtitle" style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
        of all judges in the circuit.
      </p>
      
      <p className="slide-footnote">
        Sha.
      </p>
    </div>
  );
}

export function ActivityPercentileSlideBackground() {
  return null;
}
