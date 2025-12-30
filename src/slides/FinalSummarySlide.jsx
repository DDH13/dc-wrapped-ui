import React from 'react';
import { toPng } from 'html-to-image';
import dcLogo from '../assets/dc-logo.svg';
import { getBadgeInfo } from '../utils/badgeUtils';
import wrappedLogo from '../assets/wrapped-logo.svg';

// Helper function to calculate overall win rate
function calculateOverallWinRate(prelimsDebated, breaksDebated, winPercentagePrelims, winPercentageBreaks) {
  const totalRounds = prelimsDebated + breaksDebated;
  
  if (totalRounds === 0) return "0.0";
  
  const prelimWins = (prelimsDebated * winPercentagePrelims) / 100;
  const breakWins = (breaksDebated * winPercentageBreaks) / 100;
  const totalWins = prelimWins + breakWins;
  
  const overallWinRate = (totalWins / totalRounds) * 100;
  return overallWinRate.toFixed(1);
}

// Helper function to get top 3 tournament performances
function getTopThreePerformances(speakerPerformances) {
  if (!speakerPerformances || speakerPerformances.length === 0) {
    return [];
  }
  
  // Sort by average score (descending) and take top 3
  const sorted = [...speakerPerformances]
    .sort((a, b) => b.average - a.average)
    .slice(0, 3);
  
  // Map to the format needed by the slide
  return sorted.map(perf => ({
    tournament: perf.tournamentName,
    score: perf.average.toFixed(1)
  }));
}

export function FinalSummarySlide({ slide }) {
  const { data } = slide;
  const {
    firstName = "Debater",
    lastName = "",
    prelimsDebated = 0,
    breaksDebated = 0,
    winPercentagePrelims = 0,
    winPercentageBreaks = 0,
    averageSpeakerScore = 0,
    speakerPerformances = [],
    furthestRounds = [],
    tournamentsDebated = 0
  } = data;

  // Calculate derived values
  const name = firstName !== "" ? `${firstName}`.trim() : lastName !== "" ? `${lastName}`.trim() : "Debater";
  const overallWinRate = calculateOverallWinRate(prelimsDebated, breaksDebated, winPercentagePrelims, winPercentageBreaks);
  const overallAvgScore = averageSpeakerScore.toFixed(2);
  const topPerformances = getTopThreePerformances(speakerPerformances);
  const badgeInfo = getBadgeInfo(furthestRounds, tournamentsDebated);
  
  const badgeText = badgeInfo.text;
  const badgeSubtext = badgeInfo.subtext;
  const badgeImage = badgeInfo.badge;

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
        text: `Check out ${name}'s DC Wrapped 2025!`,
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
                {badgeImage ? (
                  <img src={badgeImage} alt={badgeText} className="final-summary-badge-image" width="100" height="100" />
                ) : (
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
                )}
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
                <span className="final-summary-stat-label">Win Rate</span>
                <span className="final-summary-stat-value">{overallWinRate}%</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">Average Speaker Score</span>
                <span className="final-summary-stat-value">{overallAvgScore}</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">Prelims Debated</span>
                <span className="final-summary-stat-value">{prelimsDebated}/71</span>
              </div>
            </div>

            {/* Top 3 Performances */}
            <div className="final-summary-top3">
              <h3 className="final-summary-top3-heading">top 3 tournament performances</h3>
              <div className="final-summary-top3-list">
                {topPerformances.length > 0 ? (
                  topPerformances.slice(0, 3).map((perf, idx) => {
                    const rankClass = idx === 0 ? 'first' : idx === 1 ? 'second' : 'third';
                    return (
                      <div key={idx} className="final-summary-top3-row">
                        <span className={`final-summary-top3-rank ${rankClass}`}>
                          #{idx + 1}
                        </span>
                        <span className="final-summary-top3-tournament">{perf.tournament}</span>
                        <span className="final-summary-top3-score">{perf.score}</span>
                      </div>
                    );
                  })
                ) : (
                  <div className="final-summary-top3-empty">
                    <span className="final-summary-stat-label">No tournament data available</span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column - Badge Placeholder Desktop */}
        <div className="final-summary-right">
          <div className="final-summary-badge-desktop">
            <div className="final-summary-badge-placeholder-large">
              {badgeImage ? (
                <img src={badgeImage} alt={badgeText} className="final-summary-badge-image-large" width="100" height="100" />
              ) : (
                <svg 
                  width="150" 
                  height="150" 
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
              )}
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
      >
        Share
      </button>
    </div>
  );
}

export function FinalSummarySlideBackground() {
  return (
    <div className="slide-bg-decorations final-summary-bg">
      {/* Optional: Add subtle background decorations */}
    </div>
  );
}
