import React from 'react';

export function OverallSentimentSlide({ slide }) {
  const { 
    neutralCount = 0, 
    totalSpeeches = 0,
    overallSentiment = 0
  } = slide.data;

  // Determine if judge is harsh, lenient, or balanced
  const getSentimentDescription = (sentiment) => {
    if (sentiment < -0.1) {
      return "That means you're a harsh judge overall 🫢";
    } else if (sentiment > 0.1) {
      return "That means you're a lenient judge overall 😊";
    } else {
      return "That means you're a perfectly balanced judge! 😌";
    }
  };

  return (
    <div className="slide-inner slide-center">
      <p className="slide-subtitle" style={{ marginBottom: '1rem', fontSize: '1.1rem' }}>
        Out of all the speeches you've judged, you've judged the kids
      </p>
      
      <h2 style={{ 
        fontSize: '3.5rem', 
        fontWeight: '900',
        color: '#9ca3af',
        margin: '0.5rem 0',
        letterSpacing: '0.05em'
      }}>
        NEUTRALLY
      </h2>
      
      <div style={{ marginBottom: '0.5rem' }}>
        <h3 className="rank-big-number" style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>
          {totalSpeeches > 0 ? ((neutralCount / totalSpeeches) * 100).toFixed(0) : 0}%
          OF THE TIME
        </h3>
      </div>
      
      <p className="slide-footnote" style={{ marginBottom: '1rem' }}>
        Great ratio.
      </p>
      
      <p className="slide-subtitle" style={{ margin: '0.5rem 0', fontSize: '1rem' }}>
        That means your overall sentiment is
      </p>
      
      <h2 className="rank-big-number" style={{ 
        fontSize: 'clamp(4.5rem, 15vw, 6rem)', 
        margin: '0.5rem 0'
      }}>
        {overallSentiment.toFixed(2)}
      </h2>
      
      <p className="slide-footnote">
        {getSentimentDescription(overallSentiment)}
      </p>
    </div>
  );
}

export function OverallSentimentSlideBackground() {
  return null;
}
