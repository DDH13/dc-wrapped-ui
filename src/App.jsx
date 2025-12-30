import React, { useState, useEffect } from "react";
// 👇 IMPORTING THE NEW COMPONENT
import { fetchWrappedDataForEmail, fetchWrappedDataForJudge } from './api';
import { mapDebaterToWrapped } from './DebaterMapper.js';
import { mapJudgeToWrapped } from './JudgeMapper.js';
import { QuizContainer } from './quiz';
import { PersonalitiesGallery } from './PersonalitiesGallery';
import dcLogo from './assets/dc-logo.svg';
import {
  LandingHome,
  PersonalitySlide,
  PersonalitySlideBackground,
  ClosingSlide,
  ClosingSlideBackground,
  WelcomeSlide,
  WelcomeSlideBackground,
  MinutesSlideIntro,
  MinutesSlideIntroBackground,
  MinutesSlide,
  MinutesSlideBackground,
  ActivityPercentileTeaserSlide,
  ActivityPercentileTeaserSlideBackground,
  ActivityRevealSlide,
  ActivityRevealSlideBackground,
  TournamentSlide,
  TournamentSlideBackground,
  RoundPercentageSlide,
  RoundPercentageSlideBackground,
  FurthestRoundSlide,
  FurthestRoundSlideBackground,
  SpeaksTeaserSlide,
  SpeaksTeaserSlideBackground,
  SpeakerScoreRankingReveal,
  SpeakerScoreRankingRevealBackground,
  AverageSpeakerScoreTeaserSlide,
  AverageSpeakerScoreTeaserSlideBackground,
  OverallSpeaksRankedSlide,
  OverallSpeaksRankedSlideBackground,
  SpeakerScoreProgressTeaserSlide,
  SpeakerScoreProgressTeaserSlideBackground,
  SpeakerScoreProgressSlide,
  SpeakerScoreProgressSlideBackground,
  NotEligibleSlide,
  FurthestOutroundTeaser,
  FurthestOutroundTeaserBackground,
  RoundsCountSlide,
  RoundsCountSlideBackground,
  FinalSummarySlide,
  FinalSummarySlideBackground
} from "./slides";

import { 
  PlaceholderSlide, 
  PlaceholderSlideBackground,
  JudgeIntroSlide,
  JudgeIntroSlideBackground,
  RoundsIntroSlide,
  RoundsIntroSlideBackground,
  RoundsRevealSlide,
  RoundsRevealSlideBackground,
  ActivityPercentileSlide,
  ActivityPercentileSlideBackground,
  ActivityRankSlide,
  ActivityRankSlideBackground,
  ScoringPatternIntroSlide,
  ScoringPatternIntroSlideBackground,
  ScoringBreakdownSlide,
  ScoringBreakdownSlideBackground,
  AverageSpeechScoreSlide,
  AverageSpeechScoreSlideBackground,
  InterestingStatsIntroSlide,
  InterestingStatsIntroSlideBackground,
  HarshnessLeniencyExplainerSlide,
  HarshnessLeniencyExplainerSlideBackground,
  HarshnessLeniencyQuizSlide,
  HarshnessLeniencyQuizSlideBackground,
  HarshnessStatsSlide,
  HarshnessStatsSlideBackground,
  LeniencyStatsSlide,
  LeniencyStatsSlideBackground,
  OverallSentimentSlide,
  OverallSentimentSlideBackground,
  FavoriteRoundSlide,
  FavoriteRoundSlideBackground,
  JudgeClosingSlide,
  JudgeClosingSlideBackground,
  JudgeFinalSummarySlide,
  JudgeFinalSummarySlideBackground
} from "./judgeSlides";

// ---- Main Controller -------------------------------------

function App() {
  // Navigation State
  const [viewMode, setViewMode] = useState("home"); // "home" | "email" | "slideshow" | "quiz" | "personalities"
  const [userType, setUserType] = useState(null); // "debater" | "judge"
  
  // Data State
  const [email, setEmail] = useState("");
  const [wrappedData, setWrappedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [savedQuizData, setSavedQuizData] = useState(null); // For viewing saved quiz results
  
  // Interaction State
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const SLIDE_DURATION = 8000;
  const minSwipeDistance = 50;
  const tapThreshold = 10; // Maximum movement to be considered a tap

  //Track why they aren't eligible
  const [ineligibilityReason, setIneligibilityReason] = useState(null);

  // --- Hash-based Navigation (for back button support) ---
  useEffect(() => {
    // Update hash when viewMode changes
    if (viewMode === "home") {
      window.history.replaceState(null, '', window.location.pathname);
    } else if (viewMode === "email") {
      window.location.hash = "email";
    } else if (viewMode === "slideshow") {
      window.location.hash = "slideshow";
    } else if (viewMode === "quiz") {
      window.location.hash = "quiz";
    } else if (viewMode === "not-eligible") {
      window.location.hash = "not-eligible";
    } else if (viewMode === "personalities") {
      window.location.hash = "personalities";
    }
  }, [viewMode]);

  useEffect(() => {
    // Listen for back button (hashchange event)
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove the '#'
      
      if (!hash || hash === "") {
        // Back to home
        handleRestart();
      }
      // If hash exists but doesn't match current viewMode, user manually changed it
      // We don't need to handle other cases as viewMode drives the hash
    };

    window.addEventListener('hashchange', handleHashChange);
    
    // Check initial hash on mount
    const initialHash = window.location.hash.slice(1);
    if (!initialHash) {
      setViewMode("home");
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // --- Auto-Advance Engine ---
  useEffect(() => {
    // Only run timer if we are in slideshow mode, have data, aren't finished, and aren't paused
    if (viewMode !== "slideshow" || !wrappedData || currentIndex === wrappedData.slides.length - 1 || isPaused) return;

    const timer = setTimeout(() => {
      handleNext();
    }, SLIDE_DURATION);

    return () => clearTimeout(timer);
  }, [currentIndex, wrappedData, isPaused, viewMode]);

  // --- Actions ---

  const handleRoleSelect = (role) => {
    setUserType(role);
    setViewMode("email");
  };

  const handleDataLoaded = (data) => {
    setWrappedData(data);
    setCurrentIndex(0);
    setViewMode("slideshow");
  };

  const handleNext = () => {
    if (!wrappedData) return;
    setCurrentIndex((idx) =>
      idx === wrappedData.slides.length - 1 ? idx : idx + 1
    );
  };

  const handlePrev = () => {
    if (!wrappedData) return;
    setCurrentIndex((idx) => (idx === 0 ? idx : idx - 1));
  };

  const handleRestart = () => {
    setWrappedData(null);
    setEmail("");
    setCurrentIndex(0);
    setUserType(null);
    setSavedQuizData(null);
    setViewMode("home"); // Go back to the very start (LandingHome)
  };

  const handleQuizStart = () => {
    setViewMode("quiz");
  };

  const handleViewPersonalities = () => {
    setViewMode("personalities");
  };

  const handleViewSavedResults = () => {
    const savedResults = localStorage.getItem('quizResults');
    if (savedResults) {
      const parsed = JSON.parse(savedResults);
      setSavedQuizData(parsed);
      setViewMode("quiz");
    }
  };

  const handleQuizReturn = () => {
    if (wrappedData) {
      setViewMode("slideshow");
      setCurrentIndex(wrappedData.slides.length - 1); // Return to last slide
    } else {
      setViewMode("home");
    }
  };

  const handleNotEligible = (reason) => {
      setIneligibilityReason(reason);
      setViewMode("not-eligible");
  };


  // --- Touch Handlers ---
  const onTouchStart = (e) => {
    // Check if the touch target is an interactive element
    const target = e.target;
    const isInteractive = target.closest('button, a, input, select, textarea, [role="button"]');
    
    if (isInteractive) {
      // Don't interfere with interactive elements
      return;
    }
    
    setIsPaused(true);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  };

  const onTouchMove = (e) => {
    // Check if touch started on an interactive element
    if (!touchStart) return;
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY
    });
  };

  const onTouchEnd = () => {
    setIsPaused(false);
    if (!touchStart) return;
    
    // Use touchEnd if available, otherwise use touchStart (for taps)
    const endX = touchEnd?.x ?? touchStart.x;
    const endY = touchEnd?.y ?? touchStart.y;
    
    // Calculate distances
    const deltaX = endX - touchStart.x;
    const deltaY = endY - touchStart.y;
    const totalDistance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    // Case 1: Tap (minimal movement)
    if (totalDistance < tapThreshold) {
      // Navigate based on which side was tapped
      const screenWidth = window.innerWidth;
      const midpoint = screenWidth / 2;
      
      if (touchStart.x < midpoint) {
        handlePrev();
      } else {
        handleNext();
      }
    }
    // Case 2: Swipe (significant movement)
    else {
      const absX = Math.abs(deltaX);
      const absY = Math.abs(deltaY);
      
      // Only navigate if horizontal movement is greater than vertical (horizontal swipe)
      if (absX > absY && absX > minSwipeDistance) {
        if (deltaX > 0) {
          // Swiped right - go to previous
          handlePrev();
        } else {
          // Swiped left - go to next
          handleNext();
        }
      }
      // If absY > absX, it's a vertical scroll - do nothing
    }
    
    // Reset touch tracking
    setTouchStart(null);
    setTouchEnd(null);
  };

  // --- RENDER SWITCHER ---

  //if data is insufficient
  if (viewMode === "not-eligible") {
    return <NotEligibleSlide reason={ineligibilityReason} userType={userType} />;
  }

  // 1. Show Home (Role Selection) - Uses the imported component
  if (viewMode === "home") {
    return <LandingHome onSelectRole={handleRoleSelect} onStartQuiz={handleQuizStart} onViewSavedResults={handleViewSavedResults} />;
  }

  // 1.5 Show Personalities Gallery
  if (viewMode === "personalities") {
    return <PersonalitiesGallery onBack={handleRestart} />;
  }

  // 2. Show Email Input Form
  if (viewMode === "email") {
    return (
      <EmailInputScreen 
        email={email}
        setEmail={setEmail}
        onDataLoaded={handleDataLoaded}
        userType={userType}
        onNotEligible={handleNotEligible}
        onReturnHome={handleRestart}
      />
    );
  }

  // 3. Show Quiz
  if (viewMode === "quiz") {
    return (
      <QuizContainer 
        email={email}
        userType={userType}
        existingQuizData={savedQuizData || (wrappedData?.quizResults || null)}
        onReturnToWrapped={wrappedData ? handleQuizReturn : null}
        onReturnToHome={handleRestart}
        onViewPersonalities={handleViewPersonalities}
      />
    );
  }

  // 4. Show Slideshow (If we have data)
  if (viewMode === "slideshow" && wrappedData) {
    const slides = wrappedData.slides;
    const currentSlide = slides[currentIndex];

    return (
      <div className="app-root app-gradient">
        {/* Render Background */}
        <BackgroundSwitcher slideType={currentSlide.type} slideId={currentSlide.id} />

        {/* Navigation Controls */}
        <button className="nav-arrow left" onClick={handlePrev} disabled={currentIndex === 0}>◀</button>
        <button className="nav-arrow right" onClick={handleNext} disabled={currentIndex === slides.length - 1}>▶</button>

        <div className="slideshow-shell">
          {/* Progress Bars */}
          <div className="progress-bars">
            {slides.map((slide, idx) => (
              <div 
                key={slide.id} 
                className="progress-bar-container"
                onClick={() => setCurrentIndex(idx)}
              >
                <div 
                  className={`progress-bar ${idx < currentIndex ? 'complete' : ''} ${idx === currentIndex ? 'active' : ''}`}
                  style={{ 
                    animationPlayState: (idx === currentIndex && isPaused) ? 'paused' : 'running' 
                  }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
            {/* Header */}
            {currentSlide.type !== 'final-summary' && currentSlide.type !== 'judge-final-summary' && (
              <header className="slideshow-header">
                  <img 
                    src={dcLogo} 
                    alt="Debate Council Logo" 
                    className="header-logo" 
                    onClick={handleRestart}
                    title="Return to Home"
                  />
                  <div className="header-title-section">
                      <h1 className="logo-text">DC Wrapped</h1>
                      <p className="logo-subtext">{wrappedData.userName}'s year</p>
                  </div>

              </header>
            )}

          {/* Main Slide Card */}
          <div className="slideshow-main">
            <div 
              key={currentSlide.id} 
              className="slide-card slide-animate"
              style={{ userSelect: 'none'}}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <SlideContent slide={currentSlide} onNext={handleNext} onStartQuiz={handleQuizStart} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null; // Should not happen
}

// ---- Sub-Component: Email Input Screen (Internal Helper) -------
// We keep this here so you don't have to make too many files at once,
// but you can move this to "EmailInputScreen.jsx" later if you want.

// ---- Sub-Component: Email Input Screen (Internal Helper) -------

function EmailInputScreen({ email, setEmail, onDataLoaded, userType, onNotEligible, onReturnHome }) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const isJudge = userType === 'judge';

    const onSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email.trim()) {
            setError(isJudge ? "Please enter your judge code." : "Please enter an email.");
            return;
        }

        setIsLoading(true);
        try {
            const json = isJudge
                ? await fetchWrappedDataForJudge(email.trim())
                : await fetchWrappedDataForEmail(email.trim());

            if (!json) {
                onNotEligible("not-found");
                setIsLoading(false);
                return;
            }

            const rawUser = Array.isArray(json)
                ? (isJudge ? json[0] : json.find(user => user.email.toLowerCase() === email.trim().toLowerCase()))
                : json;

            if (!rawUser) {
                onNotEligible("not-found");
                setIsLoading(false);
                return;
            }

            if (!isJudge) {
                // if ((rawUser.tournaments_debated || 0) < 2) {
                //     onNotEligible("not-enough-tournaments");
                //     setIsLoading(false);
                //     return;
                // }
                if (((rawUser.prelims_debated+rawUser.breaks_debated) || 0) < 10) {
                    onNotEligible("not-enough-rounds");
                    setIsLoading(false);
                    return;
                }
            }

            const mappedData = isJudge
                ? mapJudgeToWrapped(rawUser)
                : mapDebaterToWrapped(rawUser);
            onDataLoaded(mappedData);

        } catch (err) {
            console.error(err);
            onNotEligible("not-found");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="app-root app-gradient">
            {/* Header with logo and year */}
            <header className="email-screen-header">
                <img 
                    src={dcLogo} 
                    alt="Debate Council Logo" 
                    className="email-screen-logo" 
                    onClick={onReturnHome}
                    title="Return to Home"
                />
                <div className="email-screen-year">
                    <div className="year-label">DC WRAPPED</div>
                    <div className="year-number">2025</div>
                </div>
            </header>

            <div className="landing-card">
                <h1 className="app-title">Debate Wrapped</h1>
                <p className="app-subtitle">
                    {isJudge
                        ? "Enter your judge code to see your year in judging."
                        : "The judges have been keeping score all year. Now it’s time to see where you stack up on the break."}
                </p>

                <form className="email-form" onSubmit={onSubmit} style={{ width: '100%' }}>
                    <label className="email-label" htmlFor="email">
                        {isJudge ? "Judge Code" : "Email"}
                    </label>
                    <input
                        id="email"
                        className="email-input"
                        type={isJudge ? "text" : "email"}
                        placeholder={isJudge ? "XXXXXXXX" : "you@example.com"}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        disabled={isLoading}
                    />
                    <button
                        className="primary-button"
                        type="submit"
                        disabled={isLoading}
                    >
                        {isLoading ? "Loading..." : "Show my Wrapped"}
                    </button>
                </form>

                {error && <p className="error-text">{error}</p>}

                <p className="tiny-text" style={{ opacity: 0.6, marginTop: '1.5rem', textAlign: 'center' }}>
                    {isJudge
                        ? "Please check your inbox for the code sent to you."
                        : "Please enter the email you used in the Debater Data Form."
                    }
                </p>
            </div>
        </div>
    );
}

// ---- Helpers ---------------------------------------------

function BackgroundSwitcher({ slideType, slideId }) {
  switch (slideType) {
    case "intro": return <IntroSlideBackground key={`bg-${slideId}`} />;
    case "welcome": return <WelcomeSlideBackground key={`bg-${slideId}`} />;
    case "minutes": return <MinutesSlideIntroBackground key={`bg-${slideId}`} />;
    case "minutes-reveal": return <MinutesSlideBackground key={`bg-${slideId}`} />;
    case "activity-percentile-teaser": return <ActivityPercentileTeaserSlideBackground key={`bg-${slideId}`} />;
    case "activity-reveal": return <ActivityRevealSlideBackground key={`bg-${slideId}`} />;
    case "tournaments": return <TournamentSlideBackground key={`bg-${slideId}`} />;
    case "round-percentage": return <RoundPercentageSlideBackground key={`bg-${slideId}`} />;
    case "furthest-teaser": return <FurthestOutroundTeaserBackground key={`bg-${slideId}`} />;
    case "furthest-round": return <FurthestRoundSlideBackground key={`bg-${slideId}`} />
    case "speaks-teaser": return <SpeaksTeaserSlideBackground key={`bg-${slideId}`} />
    case "speaker-scores-reveal" : return <SpeakerScoreRankingRevealBackground key={`bg-${slideId}`} />;
    case "avg-score-teaser": return <AverageSpeakerScoreTeaserSlideBackground key={`bg-${slideId}`} />;
    case "overall-rank": return <OverallSpeaksRankedSlideBackground key={`bg-${slideId}`} />;
    case "score-progress-teaser": return <SpeakerScoreProgressTeaserSlideBackground key={`bg-${slideId}`} />;
    case "score-progress": return <SpeakerScoreProgressSlideBackground key={`bg-${slideId}`} />;
    case "rounds-count": return <RoundsCountSlideBackground key={`bg-${slideId}`} />;
    case "final-summary": return <FinalSummarySlideBackground key={`bg-${slideId}`} />;
    case "stat": return <StatSlideBackground key={`bg-${slideId}`} />;
    case "themes": return <ThemesSlideBackground key={`bg-${slideId}`} />;
    case "personality": return <PersonalitySlideBackground key={`bg-${slideId}`} />;
    case "closing": return <ClosingSlideBackground key={`bg-${slideId}`} />;
    // Judge slides
    case "judge-intro": return <JudgeIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-rounds-intro": return <RoundsIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-rounds-reveal": return <RoundsRevealSlideBackground key={`bg-${slideId}`} />;
    case "judge-activity-percentile": return <ActivityPercentileSlideBackground key={`bg-${slideId}`} />;
    case "judge-activity-rank": return <ActivityRankSlideBackground key={`bg-${slideId}`} />;
    case "judge-scoring-intro": return <ScoringPatternIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-scoring-breakdown": return <ScoringBreakdownSlideBackground key={`bg-${slideId}`} />;
    case "judge-average-score": return <AverageSpeechScoreSlideBackground key={`bg-${slideId}`} />;
    case "judge-interesting-intro": return <InterestingStatsIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-harshness-leniency": return <HarshnessLeniencyExplainerSlideBackground key={`bg-${slideId}`} />;
    case "judge-harshness-leniency-quiz": return <HarshnessLeniencyQuizSlideBackground key={`bg-${slideId}`} />;
    case "judge-harshness-stats": return <HarshnessStatsSlideBackground key={`bg-${slideId}`} />;
    case "judge-leniency-stats": return <LeniencyStatsSlideBackground key={`bg-${slideId}`} />;
    case "judge-overall-sentiment": return <OverallSentimentSlideBackground key={`bg-${slideId}`} />;
    case "judge-favorite-round": return <FavoriteRoundSlideBackground key={`bg-${slideId}`} />;
    case "judge-closing": return <JudgeClosingSlideBackground key={`bg-${slideId}`} />;
    case "judge-final-summary": return <JudgeFinalSummarySlideBackground key={`bg-${slideId}`} />;
    case "judge-placeholder": return <PlaceholderSlideBackground key={`bg-${slideId}`} />;
    default: return null;
  }
}

function SlideContent({ slide, onNext, onStartQuiz }) {
  switch (slide.type) {
    case "welcome": return <WelcomeSlide slide={slide} onNext={onNext} />
    case "minutes": return <MinutesSlideIntro slide={slide} />;
    case "minutes-reveal": return <MinutesSlide slide={slide} />;
    case "activity-percentile-teaser": return <ActivityPercentileTeaserSlide slide={slide} />;
    case "activity-reveal": return <ActivityRevealSlide slide={slide} />;
    case "tournaments": return <TournamentSlide slide={slide} />;
    case "round-percentage": return <RoundPercentageSlide slide={slide} />;
    case "furthest-teaser": return <FurthestOutroundTeaser slide={slide} />;
    case "furthest-round": return <FurthestRoundSlide slide={slide} />;
    case "speaks-teaser": return <SpeaksTeaserSlide slide={slide} />;
    case "speaker-scores-reveal": return <SpeakerScoreRankingReveal slide={slide} />;
    case "avg-score-teaser": return <AverageSpeakerScoreTeaserSlide slide={slide} />;
    case "overall-rank": return <OverallSpeaksRankedSlide slide={slide} />;
    case "score-progress-teaser": return <SpeakerScoreProgressTeaserSlide slide={slide} />;
    case "score-progress": return <SpeakerScoreProgressSlide slide={slide} />;
    case "rounds-count": return <RoundsCountSlide slide={slide} />;
    case "final-summary": return <FinalSummarySlide slide={slide} />;
    case "intro": return <IntroSlide slide={slide} />;
    case "stat": return <StatSlide slide={slide} />;
    case "themes": return <ThemesSlide slide={slide} />;
    case "personality": return <PersonalitySlide slide={slide} />;
    case "closing": return <ClosingSlide slide={slide} onStartQuiz={onStartQuiz} />;
    // Judge slides
    case "judge-intro": return <JudgeIntroSlide slide={slide} onNext={onNext} />;
    case "judge-rounds-intro": return <RoundsIntroSlide slide={slide} />;
    case "judge-rounds-reveal": return <RoundsRevealSlide slide={slide} />;
    case "judge-activity-percentile": return <ActivityPercentileSlide slide={slide} />;
    case "judge-activity-rank": return <ActivityRankSlide slide={slide} />;
    case "judge-scoring-intro": return <ScoringPatternIntroSlide slide={slide} />;
    case "judge-scoring-breakdown": return <ScoringBreakdownSlide slide={slide} />;
    case "judge-average-score": return <AverageSpeechScoreSlide slide={slide} />;
    case "judge-interesting-intro": return <InterestingStatsIntroSlide slide={slide} />;
    case "judge-harshness-leniency": return <HarshnessLeniencyExplainerSlide slide={slide} />;
    case "judge-harshness-leniency-quiz": return <HarshnessLeniencyQuizSlide slide={slide} />;
    case "judge-harshness-stats": return <HarshnessStatsSlide slide={slide} />;
    case "judge-leniency-stats": return <LeniencyStatsSlide slide={slide} />;
    case "judge-overall-sentiment": return <OverallSentimentSlide slide={slide} />;
    case "judge-favorite-round": return <FavoriteRoundSlide slide={slide} />;
    case "judge-final-summary": return <JudgeFinalSummarySlide slide={slide} />;
    case "judge-closing": return <JudgeClosingSlide slide={slide} />;
    case "judge-placeholder": return <PlaceholderSlide slide={slide} />;
    default: return <div className="slide-inner"><h2>Unknown slide</h2></div>;
  }
}

export default App;