import React from "react";

export function SpeakerScoreProgressTeaserSlide() {
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. Subtitle (Rise Animation) */}
            <div className="rise-up delay-1" style={{ marginBottom: '1.5rem' }}>
                <p className="slide-subtitle" style={{
                    margin: 0,
                    opacity: 0.6,
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                }}>
                    You didn't think that was all, did you?
                </p>
            </div>

            {/* 2. Main Text (Merge Animation) */}
            <div className="merge-text-container">

                {/* LINE 1 */}
                <h1 className="merge-line left delay-2" style={{ color: '#fff' }}>
                    DON'T YOU WANT
                </h1>

                {/* LINE 2 */}
                <h1 className="merge-line right delay-3" style={{ color: '#fff' }}>
                    TO SEE YOUR
                </h1>

                {/* LINE 3 */}
                <h1 className="merge-line left delay-4" style={{ color: '#fff' }}>
                    SPEAKER SCORE
                </h1>

                {/* LINE 4 */}
                <h1 className="merge-line right delay-5" style={{ color: '#fff' }}>
                    PROGRESS MAPPED
                </h1>

                {/* LINE 5 */}
                <h1 className="merge-line left delay-6" style={{ color: '#fff' }}>
                    OUT?
                </h1>

            </div>

        </div>
    );
}

export function SpeakerScoreProgressTeaserSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Subtle red background glow */}
            <div className="welcome-bg-glow" style={{ opacity: 0.15, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.25) 0%, transparent 70%)' }} />
        </div>
    );
}