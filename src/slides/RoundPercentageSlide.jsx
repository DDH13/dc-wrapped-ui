import React from "react";

export function RoundPercentageSlide({ slide }) {
    // 1. Get win rates (Format as integers)
    // We use Math.round to ensure we don't get 99.9999%
    const prelimRate = (slide.data?.win_percentage_prelims || 0).toFixed(2);
    const breakRate = (slide.data?.win_percentage_breaks || 0).toFixed(2);
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Subtitle */}
            <div style={{ marginBottom: '2rem' }}>
                <p className="slide-subtitle clarify-text delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                    Speaking of tournaments, you have win rates of
                </p>
            </div>

            {/* --- BLOCK 1: PRELIM ROUNDS (Appears First) --- */}
            <div style={{ marginBottom: '3rem' }}>
                {/* Big Number with Clarify Effect */}
                <div className="clarify-text delay-2" style={{ lineHeight: 0.9 }}>
                    <span className="activity-circuit-text" style={{ fontSize: '5rem' }}>
                        {prelimRate}%
                    </span>
                </div>

                {/* Label */}
                <div className="clarify-text delay-3" style={{ marginTop: '0.5rem' }}>
                    <h2 className="activity-circuit-text" style={{ fontSize: '1.4rem', margin: 0 }}>
                        FOR PRELIM ROUNDS
                    </h2>
                </div>
            </div>

            {/* --- BLOCK 2: BREAK ROUNDS (Appears Second) --- */}
            <div style={{ marginBottom: '2rem' }}>
                {/* Big Number with Clarify Effect */}
                <div className="clarify-text delay-4" style={{ lineHeight: 0.9 }}>
                    <span className="activity-circuit-text" style={{ fontSize: '5rem' }}>
                        {breakRate}%
                    </span>
                </div>

                {/* Label */}
                <div className="clarify-text delay-5" style={{ marginTop: '0.5rem' }}>
                    <h2 className="activity-circuit-text" style={{ fontSize: '1.4rem', margin: 0 }}>
                        FOR BREAK ROUNDS
                    </h2>
                </div>
            </div>

            {/* Footnote */}
            <div>
                <p className="slide-footnote clarify-text delay-6" style={{ margin: '0 auto', fontSize: '0.9rem' }}>
                    Great job, really.
                </p>
            </div>

        </div>
    );
}

export function RoundPercentageSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Subtle red glow in the background */}
            <div className="welcome-bg-glow" style={{ opacity: 0.2, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 60%)' }} />
        </div>
    );
}