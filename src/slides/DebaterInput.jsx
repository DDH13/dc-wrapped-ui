import React, { useState } from "react";
import { LandingScreen } from "./screens/LandingScreen"; // <--- Import the new file
import {
  IntroSlide, IntroSlideBackground,
  StatSlide, StatSlideBackground,
  ThemesSlide, ThemesSlideBackground,
  PersonalitySlide, PersonalitySlideBackground,
  ClosingSlide, ClosingSlideBackground,
} from "./slides";

function App() {

  const [wrappedData, setWrappedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Swipe State
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const minSwipeDistance = 50;

  // --- Navigation Logic -----------------------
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
    setWrappedData(null); // This sends us back to LandingScreen
    setCurrentIndex(0);
  };

  // --- Swipe Logic ----------------------------
  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) handleNext();
    else if (isRightSwipe) handlePrev();
  };

  // --- RENDER ---------------------------------

  // 1. If no data, show Landing Screen
  if (!wrappedData) {
    return <LandingScreen onDataLoaded={setWrappedData} />;
  }

  // 2. If we have data, show the Slideshow
  const slides = wrappedData.slides;
  const currentSlide = slides[currentIndex];

  const renderBackgroundDecorations = () => {
    switch (currentSlide.type) {
      case "intro": return <IntroSlideBackground key={`bg-${currentSlide.id}`} />;
      case "stat": return <StatSlideBackground key={`bg-${currentSlide.id}`} />;
      case "themes": return <ThemesSlideBackground key={`bg-${currentSlide.id}`} />;
      case "personality": return <PersonalitySlideBackground key={`bg-${currentSlide.id}`} />;
      case "closing": return <ClosingSlideBackground key={`bg-${currentSlide.id}`} />;
      default: return null;
    }
  };

  return (
    <div className="app-root app-gradient">
      {renderBackgroundDecorations()}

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
        <div className="progress-bars">
          {slides.map((slide, idx) => (
            <div 
              key={slide.id} 
              className="progress-bar-container"
              onClick={() => setCurrentIndex(idx)}
            >
              <div 
                className={`progress-bar ${idx < currentIndex ? 'complete' : ''} ${idx === currentIndex ? 'active' : ''}`}
              />
            </div>
          ))}
        </div>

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
    case "intro": return <IntroSlide slide={slide} />;
    case "stat": return <StatSlide slide={slide} />;
    case "themes": return <ThemesSlide slide={slide} />;
    case "personality": return <PersonalitySlide slide={slide} />;
    case "closing": return <ClosingSlide slide={slide} />;
    default: return (
       <div className="slide-inner">
         <h2 className="slide-title">Unknown slide type</h2>
       </div>
    );
  }
}

export default App;