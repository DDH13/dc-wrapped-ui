import React from 'react';
import { toPng } from 'html-to-image';
import dcLogo from '../assets/dc-logo.svg';
import wrappedLogo from '../assets/wrapped-logo.svg';

// Helper function to generate badge information for judges
function getJudgeBadgeInfo(prelimsJudged, breaksJudged, tournamentsJudged) {
  const totalRounds = prelimsJudged + breaksJudged;
  
  if (totalRounds >= 50) {
    return {
      text: "VETERAN JUDGE",
      subtext: `${totalRounds} rounds judged this season`
    };
  } else if (totalRounds >= 30) {
    return {
      text: "EXPERIENCED JUDGE",
      subtext: `${totalRounds} rounds judged this season`
    };
  } else if (tournamentsJudged >= 10) {
    return {
      text: `${tournamentsJudged}X JUDGE`,
      subtext: "tournament judged this season"
    };
  } else {
    return {
      text: "JUDGE",
      subtext: `${tournamentsJudged} tournament${tournamentsJudged !== 1 ? 's' : ''} this season`
    };
  }
}

export function JudgeFinalSummarySlide({ slide }) {
  const { data } = slide;
  const {
    firstName = "Judge",
    lastName = "",
    prelimsJudged = 0,
    breaksJudged = 0,
    activityPercentile = 0,
    averageSubstantive = 0,
    overallSentiment = 0,
    tournamentsJudged = 0,
    totalSpeeches = 0,
    harshnessCount = 0,
    leniencyCount = 0
  } = data;

  // Calculate derived values
  const name = firstName !== "" ? `${firstName}`.trim() : lastName !== "" ? `${lastName}`.trim() : "Judge";
  const totalRounds = prelimsJudged + breaksJudged;
  const badgeInfo = getJudgeBadgeInfo(prelimsJudged, breaksJudged, tournamentsJudged);
  
  const badgeText = badgeInfo.text;
  const badgeSubtext = badgeInfo.subtext;

  // Capture card as image
  const captureCard = async () => {
    const card = document.querySelector('.final-summary-container');
    
    if (!card) {
      throw new Error('Could not find element with class "final-summary-container"');
    }

    try {
      const dataUrl = await toPng(card, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#4c1414",
        style: {
          background: "rgba(15, 23, 42, 0.35)"
        }
      });
      return dataUrl;
    } catch (err) {
      console.error('Failed to capture card:', err);
      throw err;
    }
  };

  // Share handler
  const handleShare = async () => {
    const url = window.location.href;
    // remove anything after the hash
    const hashIndex = url.indexOf('#');
    const cleanUrl = hashIndex !== -1 ? url.substring(0, hashIndex) : url;

    try {
      // Capture the card as an image
      const imageDataUrl = await captureCard();
      
      // Convert data URL to blob
      const response = await fetch(imageDataUrl);
      const blob = await response.blob();
      const file = new File([blob], `${name}-dc-wrapped-2025.png`, { type: 'image/png' });

      const shareData = {
        title: `${name}'s DC Wrapped 2025`,
        text: `Check out ${name}'s Debate Council Wrapped 2025!`,
        url: cleanUrl,
        files: [file]
      };

      // Check if Web Share API is supported (prioritize this on mobile)
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        // Use native share sheet with image
        await navigator.share(shareData);
      } else {
        // Fallback: download image and copy link to clipboard
        // Download the image
        const link = document.createElement('a');
        link.href = imageDataUrl;
        link.download = `${name}-dc-wrapped-2025.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Copy URL to clipboard
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(cleanUrl);
          alert('Image downloaded! Link copied to clipboard.');
        } else {
          // Fallback for older browsers - use a temporary textarea
          const textArea = document.createElement('textarea');
          textArea.value = cleanUrl;
          textArea.style.position = 'fixed';
          textArea.style.left = '-999999px';
          document.body.appendChild(textArea);
          textArea.select();
          try {
            document.execCommand('copy');
            alert('Image downloaded! Link copied to clipboard.');
          } catch (err) {
            console.error('Copy failed:', err);
            alert('Image downloaded! Please copy link manually: ' + cleanUrl);
          }
          document.body.removeChild(textArea);
        }
      }
    } catch (err) {
      // If share fails or user cancels
      if (err.name !== 'AbortError') {
        console.error('Share failed:', err);
        // Try clipboard as fallback
        if (navigator.clipboard && navigator.clipboard.writeText) {
          try {
            await navigator.clipboard.writeText(cleanUrl);
            alert('Link copied to clipboard!');
          } catch (clipErr) {
            console.error('Clipboard failed:', clipErr);
            alert('Unable to share. Please copy manually: ' + cleanUrl);
          }
        } else {
          alert('Unable to share. Please copy manually: ' + cleanUrl);
        }
      }
    }
  };

  return (
    <div className="final-summary-slide">
      <div className="final-summary-container">
        {/* Left Column */}
        <div className="final-summary-left">
          {/* Logo */}
          <div className="final-summary-logo-wrapper">
            <img src={dcLogo} alt="DC Logo" className="final-summary-logo" />
          </div>

          {/* Mobile: Title + Badge Row, Desktop: Logo + Title + Badge Row */}
          <div className="final-summary-title-row-mobile">
            {/* Logo - Only shown on desktop */}
            <img src={dcLogo} alt="DC Logo" className="final-summary-logo-in-row" />

            {/* Title Block */}
            <div className="final-summary-title-block">
              <div className="final-summary-title-line final-summary-title-name">{name}'s</div>
              <img src={wrappedLogo} alt="DC Wrapped 2025" className="final-summary-wrapped-logo" />
            </div>

            {/* Badge Placeholder Mobile */}
            <div className="final-summary-badge-mobile">
              <div className="final-summary-badge-placeholder">
                <svg 
                  width="60" 
                  height="60" 
                  viewBox="0 0 60 60" 
                  fill="none" 
                  xmlns="http://www.w3.org/2000/svg"
                  className="final-summary-badge-icon"
                >
                  <path 
                    d="M30 5L35.5 20.5L52 22L40 32.5L44 49L30 40L16 49L20 32.5L8 22L24.5 20.5L30 5Z" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <circle 
                    cx="30" 
                    cy="28" 
                    r="8" 
                    stroke="currentColor" 
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
                <div className="final-summary-badge-text">{badgeText}</div>
              </div>
            </div>
          </div>

          {/* Desktop: Title Only */}
          <div className="final-summary-title-block-desktop">
            <div className="final-summary-title-line final-summary-title-name">{name}'s</div>
            <img src={wrappedLogo} alt="DC Wrapped 2025" className="final-summary-wrapped-logo" />
          </div>

          {/* Stats and Top 3 Row */}
          <div className="final-summary-stats-top3-row">
            {/* Stats Section */}
            <div className="final-summary-stats">
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">activity percentile</span>
                <span className="final-summary-stat-value">{activityPercentile.toFixed(1)}%</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">average score given</span>
                <span className="final-summary-stat-value">{averageSubstantive.toFixed(2)}</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">total rounds judged</span>
                <span className="final-summary-stat-value">{totalRounds}</span>
              </div>
            </div>

            {/* Judging Metrics */}
            <div className="final-summary-top3">
              <div className="final-summary-top3-list">
                <div className="final-summary-stat-row">
                  <span className="final-summary-stat-label final-summary-stat-harshness">harshness</span>
                  <span className="final-summary-stat-value final-summary-stat-harshness">{(harshnessCount/totalSpeeches * 100).toFixed(0)}%</span>
                </div>
                <div className="final-summary-stat-row">
                  <span className="final-summary-stat-label final-summary-stat-leniency">leniency</span>
                  <span className="final-summary-stat-value final-summary-stat-leniency">{(leniencyCount/totalSpeeches * 100).toFixed(0)}%</span>
                </div>
                <div className="final-summary-stat-row">
                  <span className="final-summary-stat-label final-summary-stat-sentiment">overall sentiment</span>
                  <span className="final-summary-stat-value final-summary-stat-sentiment">{overallSentiment.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>

          </div>

        {/* Right Column - Badge Placeholder Desktop */}
        <div className="final-summary-right">
          <div className="final-summary-badge-desktop">
            <div className="final-summary-badge-placeholder-large">
              <svg 
                width="120" 
                height="120" 
                viewBox="0 0 60 60" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="final-summary-badge-icon-large"
              >
                <path 
                  d="M30 5L35.5 20.5L52 22L40 32.5L44 49L30 40L16 49L20 32.5L8 22L24.5 20.5L30 5Z" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  fill="none"
                />
                <circle 
                  cx="30" 
                  cy="28" 
                  r="8" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  fill="none"
                />
              </svg>
              <div className="final-summary-badge-text-large">{badgeText}</div>
              <div className="final-summary-badge-subtext">{badgeSubtext}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Share Button - Outside the card */}
      <button 
        className="final-summary-share-button primary-button"
        onClick={handleShare}
        style={{zIndex: 10}}
      >
        Share
      </button>
    </div>
  );
}

export function JudgeFinalSummarySlideBackground() {
  return (
    <div className="slide-bg-decorations final-summary-bg">
      {/* Optional: Add subtle background decorations */}
    </div>
  );
}
