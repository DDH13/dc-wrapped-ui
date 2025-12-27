import React from "react";

export function RoundPercentageSlide({ slide }) {
    // 1. Get win rates & Round to whole numbers
    const prelimRate = Math.round(slide.data?.win_percentage_prelims || 0);
    const rawBreakRate = slide.data?.win_percentage_breaks || 0;
    const breakRate = Math.round(rawBreakRate);

    // Check if they have actual break data (> 0)
    const hasBreakStats = rawBreakRate > 0;

    // --- FOOTER TEXT LOGIC ---
    let footerText = "Trust the process."; // Default fallback

    const isHighPrelim = prelimRate >= 60;
    // If they have no break stats, we consider that "Low/None" for the message logic
    const isHighBreak = hasBreakStats && breakRate >= 60;

    if (isHighPrelim && isHighBreak) {
        // CASE 1: High Prelim + High Break (The "God Tier")
        footerText = "Absolute dominance. No notes.";
    } else if (isHighPrelim && !isHighBreak) {
        // CASE 2: High Prelim + Low/No Break (The "Unlucky / Choker")
        footerText = "You ruled the rooms. The brackets were just unkind.";
    } else if (!isHighPrelim && isHighBreak) {
        // CASE 3: Low Prelim + High Break (The "Clutch")
        footerText = "Rough start, but you turn up when it matters most.";
    } else {
        // CASE 4: Low Prelim + Low/No Break (The "Rookie / Growth")
        footerText = "Every champion starts here. Trust the process.";
    }

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Subtitle */}
            <div style={{ marginBottom: '2rem', width: '100%', textAlign: 'center' }}>
                <p className="slide-subtitle clarify-text delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                    Speaking of tournaments, you have a win rate of
                </p>
            </div>

            {/* --- BLOCK 1: PRELIM ROUNDS --- */}
            <div style={{ marginBottom: hasBreakStats ? '3rem' : '1rem', width: '100%', textAlign: 'center' }}>
                {/* Number */}
                <div className="clarify-text delay-2" style={{ lineHeight: 0.9, width: '100%', textAlign: 'center' }}>
                    <span className="activity-circuit-text round-stat-number">
                        {prelimRate}%
                    </span>
                </div>

                {/* Label */}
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

            {/* --- BLOCK 2: BREAK ROUNDS (Hidden if 0%) --- */}
            {hasBreakStats && (
                <div style={{ marginBottom: '2rem', width: '100%', textAlign: 'center' }}>
                    {/* Number */}
                    <div className="clarify-text delay-4" style={{ lineHeight: 0.9, width: '100%', textAlign: 'center' }}>
                        <span className="activity-circuit-text round-stat-number">
                            {breakRate}%
                        </span>
                    </div>

                    {/* Label */}
                    <div className="clarify-text delay-5" style={{
                        marginTop: '0.5rem',
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'center'
                    }}>
                        <h2 className="activity-circuit-text round-stat-label" style={{ margin: 0, textAlign: 'center' }}>
                            FOR BREAKS
                        </h2>
                    </div>
                </div>
            )}

            {/* Footnote (Dynamic based on cases) */}
            <div style={{ width: '100%', textAlign: 'center', marginTop: hasBreakStats ? '0' : '2rem' }}>
                <p className="slide-footnote clarify-text delay-6" style={{ margin: '0 auto', fontSize: '0.9rem' }}>
                    {footerText}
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