import React from "react";

// --- HELPER: GET RANK COLORS (Reused from FurthestRoundSlide) ---
const getRankStyles = (index) => {
    // 0 = Gold, 1 = Silver, 2 = Bronze/Red
    switch (index) {
        case 0: // GOLD
            return {
                borderColor: 'rgba(255, 215, 0, 0.6)',
                background: 'linear-gradient(90deg, rgba(255, 215, 0, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#FFD700'
            };
        case 1: // SILVER
            return {
                borderColor: 'rgba(192, 192, 192, 0.6)',
                background: 'linear-gradient(90deg, rgba(192, 192, 192, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#C0C0C0'
            };
        case 2: // BRONZE / RED
            return {
                borderColor: 'rgba(220, 38, 38, 0.6)',
                background: 'linear-gradient(90deg, rgba(220, 38, 38, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#FCA5A5'
            };
        default:
            // Fallback for potentially more than 3 items if logic changes later
            return {
                borderColor: 'rgba(220, 38, 38, 0.6)',
                background: 'linear-gradient(90deg, rgba(220, 38, 38, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#FCA5A5'
            };
    }
};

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
    // CASE 2: HAS SCORES (RANKED LIST VIEW)
    // ==========================================

    // 1. Sort by Average Score (Descending), break ties with rank
    const sortedPerformances = [...performances].sort((a, b) => {
        const diff = (b.average || 0) - (a.average || 0);
        if (diff === 0) {
            return (a.rank || 100) - (b.rank || 100);
        }
        return diff;
    });

    // 2. Take Top 3
    const topScores = sortedPerformances.slice(0, 3);

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. HEADER TEXT */}
            <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                <p className="slide-subtitle roll-text delay-1" style={{ opacity: 0.8, fontSize: '1.1rem', lineHeight: 1.5 }}>
                    Here are your top speaker scores!
                </p>
            </div>

            {/* 2. THE LIST (Uses dynamic colors and centering) */}
            <div className="rounds-list-container" style={{ width: '100%', maxWidth: '500px' }}>
                {topScores.map((perf, index) => {
                    // Get specific color styles based on index (0=Gold, 1=Silver, etc.)
                    const styles = getRankStyles(index);

                    return (
                        <div
                            key={index}
                            // Keep base classes for structural styles
                            className="stat-card list-mode roll-mask"
                            style={{
                                // Override default colors with Rank colors
                                border: `1px solid ${styles.borderColor}`,
                                background: styles.background,
                                // Force centering layout
                                marginBottom: '1rem',
                                padding: '1rem',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                textAlign: 'center'
                            }}
                        >
                            <div className={`roll-text delay-${index + 2}`} style={{ width: '100%' }}>

                                {/* BIG SCORE TEXT (Colored & Centered) */}
                                <div style={{
                                    fontSize: '2.5rem', // Make score big
                                    fontWeight: 800,
                                    color: styles.textColor,
                                    lineHeight: 1,
                                    marginBottom: '0.25rem'
                                }}>
                                    {perf.average ? perf.average.toFixed(2) : "0.00"}
                                </div>

                                {/* SMALL LABEL: Tournament Name */}
                                <div style={{
                                    fontSize: '0.9rem',
                                    opacity: 0.8,
                                    color: '#ccc',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                    {perf.tournamentName.toUpperCase()}
                                </div>

                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}

// Background Component
export function SpeakerScoreRankingRevealBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Using a slightly more neutral gold/red mix for the background glow */}
            <div className="welcome-bg-glow" style={{ opacity: 0.15, background: 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 60%)' }} />
        </div>
    );
}