import React, { useState, useEffect } from "react";
import { fetchWrappedDataForEmail } from './api';
import { mapDebaterToWrapped } from './mapper';
import {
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
} from "./slides";

// ---- Components ------------------------------------------

function App() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [wrappedData, setWrappedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const SLIDE_DURATION = 5000; // 5 seconds per slide

  // 2. THE AUTO-ADVANCE ENGINE
  useEffect(() => {
    // If no data, or if we are on the last slide, do nothing.
    if (!wrappedData || currentIndex === wrappedData.slides.length - 1 || isPaused) return;

    // Start the timer
    const timer = setTimeout(() => {
      handleNext();
    }, SLIDE_DURATION);

    // CLEANUP: If the user taps "Next" manually before the 5s is up,
    // this clears the old timer so we don't get double-skips.
    return () => clearTimeout(timer);
  }, [currentIndex, wrappedData, isPaused]);


  // Minimum swipe distance (in px)
  const minSwipeDistance = 50;

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter an email.");
      return;
    }

    setIsLoading(true);
    try {
      // 1. Fetch raw data from API
      const json = await fetchWrappedDataForEmail(email.trim());
      
      // 2. Handle if backend returns an array
      const rawUser = Array.isArray(json) 
        ? json.find(user => user.email.toLowerCase() === email.trim().toLowerCase()) 
        : json;

      if (!rawUser) {
         setError("No data found for this email.");
         setIsLoading(false);
         return;
      }

      // 3. Map to your slide format
      const mappedData = mapDebaterToWrapped(rawUser);
      
      // 4. Set state
      setWrappedData(mappedData);
      setCurrentIndex(0);
    } catch (err) {
      console.error(err);
      setError("No data found for this email. Please check the email used for registration.");
    } finally {
      setIsLoading(false);
    }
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
    setError("");
  };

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

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  if (!wrappedData) {
    // Landing / email capture screen
    return (
      <div className="app-root app-gradient">
        <div className="landing-card">
          <h1 className="app-title">Debate Wrapped</h1>
          <p className="app-subtitle">
            Drop your email to see your year in debates, wrapped up like a
            highlight reel.
          </p>

          <form className="email-form" onSubmit={onSubmit}>
            <label className="email-label" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className="email-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isLoading}
            />
            <button
              className="primary-button"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Loading your year..." : "Show my Wrapped"}
            </button>
          </form>

          {error && <p className="error-text">{error}</p>}

          <p className="tiny-text">
            We’ll fetch your debate stats from the API. This is a demo, so
            nothing is actually sent… yet. 😉
          </p>
        </div>
      </div>
    );
  }

  const slides = wrappedData.slides;
  const currentSlide = slides[currentIndex];

  // Background decorations based on slide type
  const renderBackgroundDecorations = () => {
    switch (currentSlide.type) {
      case "intro":
        return <IntroSlideBackground key={`bg-${currentSlide.id}`} />;
      case "stat":
        return <StatSlideBackground key={`bg-${currentSlide.id}`} />;
      case "themes":
        return <ThemesSlideBackground key={`bg-${currentSlide.id}`} />;
      case "personality":
        return <PersonalitySlideBackground key={`bg-${currentSlide.id}`} />;
      case "closing":
        return <ClosingSlideBackground key={`bg-${currentSlide.id}`} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-root app-gradient">
      {/* Background decorations */}
      {renderBackgroundDecorations()}

      {/* Full-screen navigation overlays */}
      <button
        className="nav-arrow left"
        onClick={handlePrev}
        disabled={currentIndex === 0}
      >
        ◀
      </button>

      <button
        className="nav-arrow right"
        onClick={handleNext}
        disabled={currentIndex === slides.length - 1}
      >
        ▶
      </button>

      <div className="slideshow-shell">
        {/* Progress bars */}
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

        {/* Top bar */}
        <header className="slideshow-header">
          <div>
            <h1 className="logo-text">Debate Wrapped</h1>
            <p className="logo-subtext">
              {wrappedData.userName}&apos;s year • {wrappedData.email}
            </p>
          </div>
          <button className="secondary-button" onClick={handleRestart}>
            Start over
          </button>
        </header>

        {/* Slide */}
        <div className="slideshow-main">
          <div 
            key={currentSlide.id} 
            className="slide-card slide-animate"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <SlideContent slide={currentSlide} />
          </div>
        </div>
      </div>
    </div>
  );
}

function SlideContent({ slide }) {
  switch (slide.type) {
    case "intro":
      return <IntroSlide slide={slide} />;
    case "stat":
      return <StatSlide slide={slide} />;
    case "themes":
      return <ThemesSlide slide={slide} />;
    case "personality":
      return <PersonalitySlide slide={slide} />;
    case "closing":
      return <ClosingSlide slide={slide} />;
    default:
      return (
        <div className="slide-inner">
          <h2 className="slide-title">Unknown slide type</h2>
        </div>
      );
  }
}

export default App;
