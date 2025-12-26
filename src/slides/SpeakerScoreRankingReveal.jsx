import React from "react";

export function SpeakerScoreRankingReveal({ slide }) {
    // 1. Get Data safely
    const performances = slide.data?.speaker_performances || [];

    // ==========================================
    // CASE 1: NO DATA (GHOST VIEW)
    // ==========================================
    if (performances.length === 0) {
        return (
            <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>
                <div className="roll-mask" style={{ marginBottom: '1rem' }}>
                    <h2 className="activity-circuit-text roll-text delay-1" style={{ fontSize: '2.5rem', color: '#9ca3af' }}>
                        NO SCORES.
                    </h2>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <div className="roll-text delay-2" style={{ fontSize: '6rem', lineHeight: 1 }}>
                        🤐
                    </div>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <p className="slide-subtitle roll-text delay-3" style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto' }}>
                        Silence is golden, but points would have been nice.
                    </p>
                </div>
            </div>
        );
    }

    // ==========================================
    // CASE 2: HAS SCORES (LIST VIEW)
    // ==========================================

    // 1. Sort by Average Score (Descending)
    const sortedPerformances = [...performances].sort((a, b) => {
        // Higher average is better
        const diff = (b.average || 0) - (a.average || 0);

        // If averages are identical, break tie by Rank (Lower rank is better)
        if (diff === 0) {
            return (a.rank || 100) - (b.rank || 100);
        }

        return diff;
    });

    // 2. Take Top 3 (Handles 1 or 2 items automatically)
    const topScores = sortedPerformances.slice(0, 3);

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. HEADER TEXT */}
            <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                <p className="slide-subtitle roll-text delay-1" style={{ opacity: 0.8, fontSize: '1.1rem', lineHeight: 1.5 }}>
                    Here are your top speaker scores!
                </p>
            </div>

            {/* 2. THE LIST (Uses the CSS classes from FurthestRoundSlide) */}
            <div className="rounds-list-container">
                {topScores.map((perf, index) => (
                    <div
                        key={index}
                        // "stat-card" gives the red gradient/border
                        // "list-mode" forces it into a horizontal bar layout
                        className="stat-card list-mode roll-mask"
                    >
                        {/* BIG TEXT: Rank + Score */}
                        {/* .toFixed(2) ensures "77" becomes "77.00" for consistency */}
                        <div className={`stat-value list-value roll-text delay-${index + 2}`}>
                            #{index + 1} {perf.average ? perf.average.toFixed(2) : "0.00"}
                        </div>

                        {/* SMALL LABEL: Tournament Name */}
                        <div className={`stat-label roll-text delay-${index + 2}`}>
                            @ {perf.tournamentName.toUpperCase()}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}

// Background Component (Reusing the subtle glow)
export function SpeakerScoreRankingRevealBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.15, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.2) 0%, transparent 60%)' }} />
        </div>
    );
}