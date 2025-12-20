import React, { useState } from "react";
import { fetchWrappedDataForEmail } from './api';
import { mapDebaterToWrapped } from './mapper';

// ---- Dummy API + data ------------------------------------

const mockWrappedResponse = {
  userName: "Alex",
  email: "example@debate.org",
  slides: [
    {
      id: "intro",
      type: "intro",
      title: "Your Debate Year in Review",
      subtitle: "Alex, this was your year on the mic.",
      highlight: "You were in the top 3% of debaters 🎤",
      footnote: "Among 12,341 tracked debaters, you ranked 388.",
    },
    {
      id: "volume",
      type: "stat",
      title: "You really like to talk...",
      subtitle: "And we mean that in the nicest way.",
      stats: [
        { label: "Total speeches", value: 132 },
        { label: "Average speech length", value: "7m 42s" },
        { label: "Tournaments attended", value: 18 },
      ],
      footnote: "That’s more speaking time than 96% of users.",
    },
    {
      id: "themes",
      type: "themes",
      title: "Your Top Themes",
      subtitle: "The topics where you shine the brightest.",
      themes: [
        { name: "International Relations", score: 88 },
        { name: "Tech & Innovation", score: 84 },
        { name: "Human Rights", score: 82 },
      ],
      footnote: "You’re strongest when the stakes are global.",
    },
    {
      id: "personality",
      type: "personality",
      title: "Your Debate Persona",
      subtitle: "If your debating style had a tagline...",
      personalityLine:
        "You argue like a friendly lawyer: sharp logic, but you’d still say please and thank you.",
      extraLine:
        "When ‘Tech & Innovation’ pops up, your speaker score jumps by 12%. It’s basically your villain origin story.",
    },
    {
      id: "closing",
      type: "closing",
      title: "Ready for Your Next Season?",
      subtitle: "New motions, new judges, same chaotic energy.",
      ctaText: "Start a new debate season",
    },
  ],
};

// ---- Components ------------------------------------------

function App() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [wrappedData, setWrappedData] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [error, setError] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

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
      const rawUser = Array.isArray(json) ? json[0] : json;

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
      setError("Something went wrong loading your data.");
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

  return (
    <div className="app-root app-gradient">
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

        {/* Slide + nav */}
        <div className="slideshow-main">
          <button
            className="nav-arrow left"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            ◀
          </button>

          <div 
            key={currentSlide.id} 
            className="slide-card slide-animate"
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            <SlideContent slide={currentSlide} />
          </div>

          <button
            className="nav-arrow right"
            onClick={handleNext}
            disabled={currentIndex === slides.length - 1}
          >
            ▶
          </button>
        </div>

        {/* Progress dots + mobile nav text */}
        <div className="slideshow-footer">
          <div className="dots">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                className={
                  "dot" + (idx === currentIndex ? " dot-active" : "")
                }
                onClick={() => setCurrentIndex(idx)}
              />
            ))}
          </div>
          <p className="hint-text">
            Tap{" "}
            <span className="key-pill">
              {currentIndex === slides.length - 1 ? "◀" : "◀ / ▶"}
            </span>{" "}
            or swipe to move between screens.
          </p>
        </div>
      </div>
    </div>
  );
}

function SlideContent({ slide }) {
  switch (slide.type) {
    case "intro":
      return (
        <div className="slide-inner">
          <p className="pill">Overview</p>
          <h2 className="slide-title">{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <p className="slide-highlight">{slide.highlight}</p>
          <p className="slide-footnote">{slide.footnote}</p>
        </div>
      );
    case "stat":
      return (
        <div className="slide-inner">
          <p className="pill">Volume</p>
          <h2 className="slide-title">{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <div className="stat-grid">
            {slide.stats.map((s) => (
              <div key={s.label} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="slide-footnote">{slide.footnote}</p>
        </div>
      );
    case "themes":
      return (
        <div className="slide-inner">
          <p className="pill">Themes</p>
          <h2 className="slide-title">{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <div className="theme-list">
            {slide.themes.map((t, idx) => (
              <div key={t.name} className="theme-row">
                <div className="theme-rank">#{idx + 1}</div>
                <div className="theme-main">
                  <div className="theme-name">{t.name}</div>
                  <div className="theme-bar">
                    <div
                      className="theme-bar-fill"
                      style={{ width: `${t.score}%` }}
                    />
                  </div>
                </div>
                <div className="theme-score">{t.score}</div>
              </div>
            ))}
          </div>
          <p className="slide-footnote">{slide.footnote}</p>
        </div>
      );
    case "personality":
      return (
        <div className="slide-inner">
          <p className="pill">Personality</p>
          <h2 className="slide-title">{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <p className="personality-line">{slide.personalityLine}</p>
          <p className="personality-extra">{slide.extraLine}</p>
        </div>
      );
    case "closing":
      return (
        <div className="slide-inner slide-center">
          <p className="pill">That&apos;s a wrap</p>
          <h2 className="slide-title">{slide.title}</h2>
          <p className="slide-subtitle">{slide.subtitle}</p>
          <button className="primary-button large">
            {slide.ctaText}
          </button>
        </div>
      );
    default:
      return (
        <div className="slide-inner">
          <h2 className="slide-title">Unknown slide type</h2>
        </div>
      );
  }
}

export default App;
