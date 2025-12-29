import React from 'react';
import dcLogo from '../assets/dc-logo.svg';
import champions from '../assets/badges/champions.png';
import finalists from '../assets/badges/finalists.png';
import semifinalists from '../assets/badges/semi-finalists.png';
import quarterfinalists from '../assets/badges/quarter-finalists.png';
import partialoctofinalists from '../assets/badges/partial-octo-finalists.png';
import octofinalists from '../assets/badges/octo-finalists.png';
import noviceChampions from '../assets/badges/novice-champions.png';
import noviceSemifinalists from '../assets/badges/novice-semi-finalists.png';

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

// Helper function to generate badge information
function getBadgeInfo(furthestRounds, tournamentsDebated) {
  // Define round priority (lower number = higher priority)
  const OUTROUND_PRIORITY = {
    "Grand Final": 1,  // FINALS
    "Semifinals": 2,
    "Quarterfinals": 3,
    "Partial Octofinals": 4,
    "Octofinals": 5,
    "Novice Finals": 6,
    "Novice Semifinals": 7
  };

  // Map round names to badge images
  const BADGE_IMAGES = {
    "Grand Final": champions,
    "Semifinals": semifinalists,
    "Quarterfinals": quarterfinalists,
    "Partial Octofinals": partialoctofinalists,
    "Octofinals": octofinalists,
    "Novice Finals": noviceChampions,
    "Novice Semifinals": noviceSemifinalists
  };

  // Find the best round reached
  let bestRound = null;
  let bestPriority = Infinity;

  for (const round of furthestRounds) {
    const priority = OUTROUND_PRIORITY[round.roundName];
    if (priority !== undefined && priority < bestPriority) {
      bestPriority = priority;
      bestRound = round;
    }
  }

  // Count championships won (Grand Final wins)
  const championshipsWon = furthestRounds.filter(
    round => round.roundName === "Grand Final" && round.won === true
  ).length;
  
  // Count total finals reached (both won and lost)
  const finalsReached = furthestRounds.filter(
    round => round.roundName === "Grand Final"
  ).length;

  if (championshipsWon > 0) {
    const text = championshipsWon === 1 ? "CHAMPION" : `${championshipsWon}X CHAMPION`;
    const subtext = "tournament champion this season";
    return { text, subtext, badge: champions };
  } else if (finalsReached > 0) {
    const text = finalsReached === 1 ? "FINALIST" : `${finalsReached}X FINALIST`;
    const subtext = "tournament finalist this season";
    return { text, subtext, badge: finalists };
  } else if (bestRound) {
    // Badge for best outround reached
    const roundName = bestRound.roundName;
    const count = furthestRounds.filter(r => r.roundName === roundName).length;
    const text = count === 1 ? roundName : `${count}X ${roundName}`;
    const subtext = `reached ${roundName} this season`;
    const badgeImage = BADGE_IMAGES[roundName] || null;
    return { text, subtext, badge: badgeImage };
  } else {
    // Default badge for debaters
    return {
      text: "DEBATER",
      subtext: `${tournamentsDebated} tournament${tournamentsDebated !== 1 ? 's' : ''} this season`,
      badge: null
    };
  }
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

  // Share handler
  const handleShare = async () => {
    const url = window.location.href;
    const shareData = {
      title: `${name}'s DC Wrapped 2025`,
      text: `Check out ${name}'s DC Wrapped 2025!`,
      url: url
    };

    try {
      // First, copy to clipboard
      await navigator.clipboard.writeText(url);
      
      // Check if Web Share API is supported
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        // Use native share sheet
        await navigator.share(shareData);
      } else {
        // Fallback: just show a notification that URL was copied
        alert('Link copied to clipboard!');
      }
    } catch (err) {
      // If clipboard fails or user cancels share
      console.error('Share failed:', err);
      // Try to copy anyway if it failed
      try {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard!');
      } catch (clipErr) {
        console.error('Clipboard failed:', clipErr);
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
              <div className="final-summary-title-line final-summary-title-year">2025</div>
              <div className="final-summary-title-line final-summary-title-wrapped">DC WRAPPED</div>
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
            <div className="final-summary-title-line final-summary-title-year">2025</div>
            <div className="final-summary-title-line final-summary-title-wrapped">DC WRAPPED</div>
          </div>

          {/* Stats and Top 3 Row */}
          <div className="final-summary-stats-top3-row">
            {/* Stats Section */}
            <div className="final-summary-stats">
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">overall win rate</span>
                <span className="final-summary-stat-value">{overallWinRate}%</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">overall average speaker score</span>
                <span className="final-summary-stat-value">{overallAvgScore}</span>
              </div>
              <div className="final-summary-stat-row">
                <span className="final-summary-stat-label">number of prelims debated</span>
                <span className="final-summary-stat-value">{prelimsDebated}/71</span>
              </div>
            </div>

            {/* Top 3 Performances */}
            <div className="final-summary-top3">
              <h3 className="final-summary-top3-heading">top 3 individual tournament performances</h3>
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

          {/* Share Button */}
          <button 
            className="final-summary-share-button primary-button"
            onClick={handleShare}
          >
            Share
          </button>
        </div>

        {/* Right Column - Badge Placeholder Desktop */}
        <div className="final-summary-right">
          <div className="final-summary-badge-desktop">
            <div className="final-summary-badge-placeholder-large">
              {badgeImage ? (
                <img src={badgeImage} alt={badgeText} className="final-summary-badge-image-large" width="100" height="100" />
              ) : (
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
              )}
              <div className="final-summary-badge-text-large">{badgeText}</div>
              <div className="final-summary-badge-subtext">{badgeSubtext}</div>
            </div>
          </div>
        </div>
      </div>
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
