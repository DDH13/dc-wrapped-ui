import React from "react";

export function RoundPercentageSlide({ slide }) {
    // 1. Round to whole numbers
    const prelimRate = Math.round(slide.data?.win_percentage_prelims || 0);
    const rawBreakRate = slide.data?.win_percentage_breaks || 0;
    const breakRate = Math.round(rawBreakRate);

    // Check if they have actual break data (> 0)
    const hasBreakStats = rawBreakRate > 0;

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Subtitle */}
            <div style={{ marginBottom: '2rem', width: '100%', textAlign: 'center' }}>
                <p className="slide-subtitle clarify-text delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                    Speaking of tournaments, you have win rates of
                </p>
            </div>

            {/* --- BLOCK 1: PRELIM ROUNDS --- */}
            <div style={{ marginBottom: '3rem', width: '100%', textAlign: 'center' }}>
                {/* Number */}
                <div className="clarify-text delay-2" style={{ lineHeight: 0.9, width: '100%', textAlign: 'center' }}>
                    <span className="activity-circuit-text round-stat-number">
                        {prelimRate}%
                    </span>
                </div>

                {/* Label - ADDED FLEX CENTERING TO WRAPPER */}
                <div className="clarify-text delay-3" style={{
                    marginTop: '0.5rem',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <h2 className="activity-circuit-text round-stat-label" style={{ margin: 0, textAlign: 'center' }}>
                        FOR PRELIMS
                    </h2>
                </div>
            </div>

            {/* --- BLOCK 2: BREAK ROUNDS --- */}
            <div style={{ marginBottom: '2rem', width: '100%', textAlign: 'center' }}>
                {/* Number */}
                <div className="clarify-text delay-4" style={{ lineHeight: 0.9, width: '100%', textAlign: 'center' }}>
                    <span className="activity-circuit-text round-stat-number">
                        {hasBreakStats ? `${breakRate}%` : "SOON"}
                    </span>
                </div>

                {/* Label - ADDED FLEX CENTERING TO WRAPPER */}
                <div className="clarify-text delay-5" style={{
                    marginTop: '0.5rem',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center'
                }}>
                    <h2 className="activity-circuit-text round-stat-label" style={{ margin: 0, textAlign: 'center' }}>
                        {hasBreakStats ? "FOR BREAKS" : "SAVING IT FOR NEXT YEAR"}
                    </h2>
                </div>
            </div>

            {/* Footnote */}
            <div style={{ width: '100%', textAlign: 'center' }}>
                <p className="slide-footnote clarify-text delay-6" style={{ margin: '0 auto', fontSize: '0.9rem' }}>
                    {hasBreakStats ? "Great job, really." : "Trust the process."}
                </p>
            </div>

        </div>
    );
}

export function RoundPercentageSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.2, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.15) 0%, transparent 60%)' }} />
        </div>
    );
}