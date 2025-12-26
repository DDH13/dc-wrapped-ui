import React from "react";

export function SpeaksTeaserSlide() {
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. Subtitle: "Time for the big finale." */}
            <div style={{ marginBottom: '1rem' }}>
                <p className="slide-subtitle roll-text delay-1" style={{
                    margin: 0,
                    opacity: 0.6,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    color: '#9ca3af' // Matches the grey in your screenshot
                }}>
                    Time for the big finale.
                </p>
            </div>

            {/* 2. ZIPPER MERGE ANIMATION */}
            <div className="merge-text-container">

                {/* LINE 1: WHICH */}
                <h1 className="merge-line left delay-2" style={{ color: '#fff' }}>
                    WHICH
                </h1>

                {/* LINE 2: TOURNAMENTS */}
                <h1 className="merge-line right delay-3" style={{ color: '#fff' }}>
                    TOURNAMENTS
                </h1>

                {/* LINE 3: DID YOU SHINE */}
                <h1 className="merge-line left delay-4" style={{ color: '#fff' }}>
                    DID YOU SHINE
                </h1>

                {/* LINE 4: THE MOST AT? */}
                <h1 className="merge-line right delay-5" style={{ color: '#fff' }}>
                    THE MOST AT?
                </h1>

            </div>

        </div>
    );
}

export function SpeaksTeaserSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Subtle background glow */}
            <div className="welcome-bg-glow" style={{ opacity: 0.15, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.25) 0%, transparent 70%)' }} />
        </div>
    );
}