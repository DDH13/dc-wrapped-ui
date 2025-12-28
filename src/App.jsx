import React, { useState, useEffect } from "react";
// 👇 IMPORTING THE NEW COMPONENT
import { fetchWrappedDataForEmail, fetchWrappedDataForJudge } from './api';
import { mapDebaterToWrapped } from './DebaterMapper.js';
import { mapJudgeToWrapped } from './JudgeMapper.js';
import { QuizContainer } from './quiz';
import {
  LandingHome,
  IntroSlide,
  IntroSlideBackground,
  StatSlide,
  StatSlideBackground,
  ThemesSlide,
  ThemesSlideBackground,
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
  RoundsCountSlideBackground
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
  ScoringPatternIntroSlide,
  ScoringPatternIntroSlideBackground,
  ScoringBreakdownSlide,
  ScoringBreakdownSlideBackground,
  AverageSpeechScoreSlide,
  AverageSpeechScoreSlideBackground,
  InterestingStatsIntroSlide,
  InterestingStatsIntroSlideBackground,
  HarshnessLeniencyExplainerSlide,
  HarshnessLeniencyExplainerSlideBackground
} from "./judgeSlides";

// ---- Main Controller -------------------------------------

function App() {
  // Navigation State
  const [viewMode, setViewMode] = useState("home"); // "home" | "email" | "slideshow" | "quiz"
  const [userType, setUserType] = useState(null); // "debater" | "judge"
  
  // Data State
  const [email, setEmail] = useState("");
  const [wrappedData, setWrappedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Interaction State
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const SLIDE_DURATION = 8000;
  const minSwipeDistance = 50;

  //Track why they aren't eligible
  const [ineligibilityReason, setIneligibilityReason] = useState(null);


  // --- Auto-Advance Engine ---
  useEffect(() => {
    // Only run timer if we are in slideshow mode, have data, aren't finished, and aren't paused
    if (viewMode !== "slideshow" || !wrappedData || currentIndex === wrappedData.slides.length - 1 || isPaused) return;

    // const timer = setTimeout(() => {
    //   handleNext();
    // }, SLIDE_DURATION);

    // return () => clearTimeout(timer);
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
    setViewMode("home"); // Go back to the very start (LandingHome)
  };

  const handleQuizStart = () => {
    setViewMode("quiz");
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


  // --- Swipe Handlers ---
  const onTouchStart = (e) => {
    setIsPaused(true);
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    setIsPaused(false);
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) handleNext();
    else if (isRightSwipe) handlePrev();
  };

  // --- RENDER SWITCHER ---

  //if data is insufficient
  if (viewMode === "not-eligible") {
    return <NotEligibleSlide reason={ineligibilityReason} />;
  }

  // 1. Show Home (Role Selection) - Uses the imported component
  if (viewMode === "home") {
    return <LandingHome onSelectRole={handleRoleSelect} onStartQuiz={handleQuizStart} />;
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
      />
    );
  }

  // 3. Show Quiz
  if (viewMode === "quiz") {
    return (
      <QuizContainer 
        email={email}
        userType={userType}
        existingQuizData={wrappedData?.quizResults || null}
        onReturnToWrapped={wrappedData ? handleQuizReturn : null}
        onReturnToHome={handleRestart}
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
            <header className="slideshow-header">
                <div>
                    <h1 className="logo-text">Debate Wrapped</h1>
                    <p className="logo-subtext">{wrappedData.userName}'s year</p>
                </div>

                {/* Only show Replay button on the last slide */}
                {currentIndex === slides.length - 1 && (
                    <button
                        className="icon-button"
                        onClick={handleRestart}
                        title="Replay Wrapped"
                    >
                        {/* SVG for a Replay / Rotate Arrow */}
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12" />
                            <path d="M3 5v7h7" />
                        </svg>
                    </button>
                )}
            </header>

          {/* Main Slide Card */}
          <div className="slideshow-main">
            <div 
              key={currentSlide.id} 
              className="slide-card slide-animate"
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

function EmailInputScreen({ email, setEmail, onDataLoaded, userType, onNotEligible }) {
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

            // 1. Safety Check: If API returns null/undefined immediately
            if (!json) {
                onNotEligible("not-found");
                setIsLoading(false);
                return;
            }

            const rawUser = Array.isArray(json)
                ? (isJudge ? json[0] : json.find(user => user.email.toLowerCase() === email.trim().toLowerCase()))
                : json;

            // --- CHECK 1: NOT FOUND (Normal Case) ---
            if (!rawUser) {
                onNotEligible("not-found");
                setIsLoading(false);
                return;
            }

            // --- DEBATER SPECIFIC CHECKS ---
            if (!isJudge) {
                // --- CHECK 2: LESS THAN 2 TOURNAMENTS ---
                if ((rawUser.tournaments_debated || 0) < 2) {
                    onNotEligible("not-enough-tournaments");
                    setIsLoading(false);
                    return;
                }

                // --- CHECK 3: LESS THAN 5 ROUNDS ---
                if ((rawUser.prelims_debated || 0) < 5) {
                    onNotEligible("not-enough-rounds");
                    setIsLoading(false);
                    return;
                }
            }

            // If eligible, map the data
            const mappedData = isJudge
                ? mapJudgeToWrapped(rawUser)
                : mapDebaterToWrapped(rawUser);
            onDataLoaded(mappedData);

        } catch (err) {
            console.error(err);

            // 👇 THIS IS THE FIX 👇
            // Instead of showing a text error, we assume the API failed because
            // the user wasn't found (e.g. 404), so we redirect to the slide.
            onNotEligible("not-found");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="app-root app-gradient">
            <div className="landing-card">
                <h1 className="app-title">Debate Wrapped</h1>
                <p className="app-subtitle">
                    {isJudge
                        ? "Enter your judge code to see your year in judging."
                        : "Drop your email to see your year in debates, wrapped up like a highlight reel."}
                </p>

                <form className="email-form" onSubmit={onSubmit}>
                    <label className="email-label" htmlFor="email">
                        {isJudge ? "Judge Code" : "Email"}
                    </label>
                    <input
                        id="email"
                        className="email-input"
                        type={isJudge ? "text" : "email"}
                        placeholder={isJudge ? "0755071f-e1cb-43dd-ba13-614b47ce73d0" : "you@example.com"}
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
                <p className="tiny-text">This is a demo. No data is actually sent.</p>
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
    case "stat": return <StatSlideBackground key={`bg-${slideId}`} />;
    case "themes": return <ThemesSlideBackground key={`bg-${slideId}`} />;
    case "personality": return <PersonalitySlideBackground key={`bg-${slideId}`} />;
    case "closing": return <ClosingSlideBackground key={`bg-${slideId}`} />;
    // Judge slides
    case "judge-intro": return <JudgeIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-rounds-intro": return <RoundsIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-rounds-reveal": return <RoundsRevealSlideBackground key={`bg-${slideId}`} />;
    case "judge-activity-percentile": return <ActivityPercentileSlideBackground key={`bg-${slideId}`} />;
    case "judge-scoring-intro": return <ScoringPatternIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-scoring-breakdown": return <ScoringBreakdownSlideBackground key={`bg-${slideId}`} />;
    case "judge-average-score": return <AverageSpeechScoreSlideBackground key={`bg-${slideId}`} />;
    case "judge-interesting-intro": return <InterestingStatsIntroSlideBackground key={`bg-${slideId}`} />;
    case "judge-harshness-leniency": return <HarshnessLeniencyExplainerSlideBackground key={`bg-${slideId}`} />;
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
    case "judge-scoring-intro": return <ScoringPatternIntroSlide slide={slide} />;
    case "judge-scoring-breakdown": return <ScoringBreakdownSlide slide={slide} />;
    case "judge-average-score": return <AverageSpeechScoreSlide slide={slide} />;
    case "judge-interesting-intro": return <InterestingStatsIntroSlide slide={slide} />;
    case "judge-harshness-leniency": return <HarshnessLeniencyExplainerSlide slide={slide} />;
    case "judge-placeholder": return <PlaceholderSlide slide={slide} />;
    default: return <div className="slide-inner"><h2>Unknown slide</h2></div>;
  }
}

export default App;