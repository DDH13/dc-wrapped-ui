import React from 'react';

export function ActivityRankSlide({ slide }) {
  const { 
    prelimsRank = 0, 
    breaksRank = 0, 
    overallRank = 0 
  } = slide.data;

  // Helper function to get ordinal suffix
  const getOrdinal = (num) => {
    const lastDigit = num % 10;
    const lastTwoDigits = num % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 13) {
      return 'TH';
    }
    
    switch (lastDigit) {
      case 1: return 'ST';
      case 2: return 'ND';
      case 3: return 'RD';
      default: return 'TH';
    }
  };

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ marginBottom: '1.5rem' }}>
        Alright. So that would mean you're the
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ lineHeight: '1' }}>
          <h2 className="rank-big-number" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
            {prelimsRank}<sup style={{ fontSize: '1.8rem' }}>{getOrdinal(prelimsRank)}</sup> MOST ACTIVE
          </h2>
          <p className="slide-subtitle" style={{ margin: 0 }}>prelims judge</p>
        </div>
        
        <div style={{ lineHeight: '1' }}>
          <h2 className="rank-big-number" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
            {breaksRank}<sup style={{ fontSize: '1.8rem' }}>{getOrdinal(breaksRank)}</sup> MOST ACTIVE
          </h2>
          <p className="slide-subtitle" style={{ margin: 0 }}>breaks judge</p>
        </div>
        
        <div style={{ lineHeight: '1' }}>
          <h2 className="rank-big-number" style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}>
            {overallRank}<sup style={{ fontSize: '1.8rem' }}>{getOrdinal(overallRank)}</sup> MOST ACTIVE
          </h2>
          <p className="slide-subtitle" style={{ margin: 0 }}>judge in the circuit overall</p>
        </div>
      </div>
    </div>
  );
}

export function ActivityRankSlideBackground() {
  return null;
}
