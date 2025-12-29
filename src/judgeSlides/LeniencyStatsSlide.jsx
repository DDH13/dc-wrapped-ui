import React from 'react';

export function LeniencyStatsSlide({ slide }) {
  const { 
    leniencyCount = 0, 
    totalSpeeches = 0,
    leniencyPoints = 0
  } = slide.data;

  const pointsPerSpeech = leniencyCount > 0 ? (leniencyPoints / leniencyCount).toFixed(1) : 0;

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ marginTop: '2rem', marginBottom: '1.5rem', fontSize: '1.1rem' }}>
        Out of the many speeches you've judged, you've judged the kids
      </p>
      
      <h2 style={{ 
        fontSize: '3.5rem', 
        fontWeight: '900',
        color: '#22c55e',
        margin: '0.5rem 0',
        letterSpacing: '0.05em'
      }}>
        LENIENTLY
      </h2>
      
      <div style={{ marginBottom: '2rem' }}>
        <h3 className="rank-big-number" style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>
          {totalSpeeches > 0 ? ((leniencyCount / totalSpeeches) * 100).toFixed(0) : 0}% 
          OF THE TIME
        </h3>
      </div>
      
      <p className="slide-subtitle" style={{ margin: '1.5rem 0', fontSize: '1rem' }}>
        From all the times you've judged leniently, you have given away a total of
      </p>
      
      <h2 className="rank-big-number" style={{ 
        fontSize: 'clamp(4rem, 12vw, 5.5rem)', 
        color: '#22c55e',
        margin: '1rem 0'
      }}>
        {leniencyPoints.toFixed(1)} POINTS!
      </h2>
      
      <p className="slide-footnote">
        That's roughly {pointsPerSpeech} points per speaker each time!
      </p>
    </div>
  );
}

export function LeniencyStatsSlideBackground() {
  return null;
}
