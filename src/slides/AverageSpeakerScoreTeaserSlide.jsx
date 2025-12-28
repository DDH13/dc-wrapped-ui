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
            
            {/* Calculator/numbers pattern - moved to left */}
            <svg className="decoration-calculator" viewBox="0 0 80 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="50" height="70" rx="4" fill="#7f1d1d" opacity="0.15"/>
                <rect x="20" y="22" width="40" height="15" fill="#991b1b" opacity="0.2"/>
                <circle cx="28" cy="52" r="4" fill="#dc2626" opacity="0.25"/>
                <circle cx="40" cy="52" r="4" fill="#dc2626" opacity="0.25"/>
                <circle cx="52" cy="52" r="4" fill="#dc2626" opacity="0.25"/>
                <circle cx="28" cy="65" r="4" fill="#dc2626" opacity="0.25"/>
                <circle cx="40" cy="65" r="4" fill="#dc2626" opacity="0.25"/>
                <circle cx="52" cy="65" r="4" fill="#dc2626" opacity="0.25"/>
            </svg>

            {/* Trophy/Score display - on the right */}
            <svg className="decoration-trophy" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 40 30 L 40 50 L 35 55 L 35 70 L 45 75 L 45 85 L 40 85 L 40 95 L 60 95 L 60 85 L 55 85 L 55 75 L 65 70 L 65 55 L 60 50 L 60 30 Z" fill="#991b1b" opacity="0.25"/>
                <rect x="30" y="20" width="40" height="15" rx="3" fill="#dc2626" opacity="0.2"/>
                <ellipse cx="50" cy="27" rx="12" ry="8" fill="#7f1d1d" opacity="0.2"/>
                <path d="M 25 30 Q 20 35 22 42 L 30 42 L 30 30 Z" fill="#991b1b" opacity="0.2"/>
                <path d="M 75 30 Q 80 35 78 42 L 70 42 L 70 30 Z" fill="#991b1b" opacity="0.2"/>
                <rect x="38" y="92" width="24" height="8" rx="2" fill="#7f1d1d" opacity="0.25"/>
            </svg>

            {/* Target/bullseye circles with pulsing glow rings */}
            <svg className="decoration-target" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle className="target-pulse-ring" cx="50" cy="50" r="35" stroke="#7f1d1d" strokeWidth="2" fill="none" opacity="0.15"/>
                <circle className="target-pulse-ring" cx="50" cy="50" r="25" stroke="#991b1b" strokeWidth="2" fill="none" opacity="0.2"/>
                <circle className="target-pulse-ring" cx="50" cy="50" r="15" stroke="#dc2626" strokeWidth="2" fill="none" opacity="0.25"/>
                <circle cx="50" cy="50" r="5" fill="#fca5a5" opacity="0.3"/>
            </svg>
        </div>
    );
}