import React from "react";

export function AverageSpeakerScoreTeaserSlide() {
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. Subtitle Section */}
            {/* Using 'rise-up' class from your existing CSS for animation */}
            <div className="rise-up delay-1" style={{ marginBottom: '1.5rem' }}>
                <p style={{
                    fontSize: '1rem',
                    color: '#9ca3af', // Muted grey
                    margin: 0,
                    lineHeight: 1.4,
                    fontWeight: 500
                }}>
                    Moving on to what you <span style={{ color: '#d1d5db', fontStyle: 'italic', fontWeight: 700 }}>actually</span> want<br />
                    from this wrapped:
                </p>
            </div>

            {/* 2. Main Title Section */}
            <div className="rise-up delay-2">
                <h1 style={{
                    fontFamily: "'Arial Black', sans-serif",
                    // Clamp ensures it looks good on mobile (2.5rem) and desktop (4.5rem)
                    fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
                    fontWeight: 900,
                    lineHeight: 0.95,
                    textTransform: 'uppercase',
                    color: '#ffffff',
                    margin: 0,
                    textAlign: 'center',
                    letterSpacing: '-0.02em',
                    textShadow: '0 4px 10px rgba(0,0,0,0.5)' // Adds depth/pop
                }}>
                    LET’S SEE YOUR<br />
                    AVERAGE<br />
                    SPEAKER SCORE<br />
                    OVER THE YEAR.
                </h1>
            </div>

        </div>
    );
}

export function AverageSpeakerScoreTeaserSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Inline styles for the specific background glow */}
            <div className="welcome-bg-glow" style={{
                opacity: 0.1,
                background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%)',
                top: '60%' // Pushes the glow down slightly
            }} />
        </div>
    );
}