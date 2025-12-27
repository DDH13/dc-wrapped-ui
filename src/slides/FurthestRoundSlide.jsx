import React from "react";

// --- CONFIGURATION: PRIORITY MAP ---
const ROUND_PRIORITY = {
    "Grand Final": 1,
    "Finals": 1,
    "Semifinals": 2,
    "Quarterfinals": 3,
    "Partial Octofinals": 4,
    "Octofinals": 5,
    "Novice Final": 6,
    "Novice Semifinals": 7
};

// --- HELPER: GET BADGE IMAGE ---
const getBadgeImage = (roundName) => {
    const name = roundName || "";
    if (name.includes("Final") && !name.includes("Novice") && !name.includes("Octo") && !name.includes("Quarter")) return "/badges/finalist.png";
    if (name.includes("Semi") && !name.includes("Novice")) return "/badges/semifinalist.png";
    if (name.includes("Quarter")) return "/badges/quarterfinalist.png";
    if (name.includes("Octo")) return "/badges/octofinalist.png";
    if (name.includes("Novice") && name.includes("Final")) return "/badges/novice-finalist.png";
    if (name.includes("Novice") && name.includes("Semi")) return "/badges/novice-semifinalist.png";
    if (name.includes("Novice")) return "/badges/novice.png";
    return "/badges/default-badge.png";
};

// --- HELPER: GET RANK COLORS ---
const getRankStyles = (index) => {
    // 0 = Gold, 1 = Silver, 2 = Bronze/Red
    switch (index) {
        case 0: // GOLD
            return {
                borderColor: 'rgba(255, 215, 0, 0.6)', // Gold border
                background: 'linear-gradient(90deg, rgba(255, 215, 0, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#FFD700'
            };
        case 1: // SILVER
            return {
                borderColor: 'rgba(192, 192, 192, 0.6)', // Silver border
                background: 'linear-gradient(90deg, rgba(192, 192, 192, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#C0C0C0'
            };
        case 2: // BRONZE / RED
            return {
                borderColor: 'rgba(220, 38, 38, 0.6)', // Red/Bronze border
                background: 'linear-gradient(90deg, rgba(220, 38, 38, 0.1) 0%, rgba(0,0,0,0) 100%)',
                textColor: '#FCA5A5'
            };
        default:
            return {
                borderColor: 'rgba(255, 255, 255, 0.2)',
                background: 'transparent',
                textColor: '#fff'
            };
    }
};

export function FurthestRoundSlide({ slide }) {
    const rounds = slide.data?.furthest_rounds || [];

    // --- CASE 1: NO BREAKS ---
    if (rounds.length === 0) {
        return (
            <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>
                <div className="roll-mask" style={{ marginBottom: '1rem' }}>
                    <h2 className="activity-circuit-text roll-text delay-1" style={{ fontSize: '2.5rem', color: '#9ca3af' }}>
                        ROBBED.
                    </h2>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <div className="roll-text delay-2" style={{ fontSize: '6rem', lineHeight: 1 }}>
                        🔮
                    </div>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <p className="slide-subtitle roll-text delay-3" style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto' }}>
                        Judges were blind. The debating gods are waiting. Your era begins next year.
                    </p>
                </div>
            </div>
        );
    }

    // --- CASE 2: HAS BREAK ROUNDS ---
    const sortedRounds = [...rounds].sort((a, b) => {
        const pA = ROUND_PRIORITY[a.roundName] || 100;
        const pB = ROUND_PRIORITY[b.roundName] || 100;
        if (pA === pB) return (b.date || 0) - (a.date || 0);
        return pA - pB;
    });

    const bestRound = sortedRounds[0];
    const topRounds = sortedRounds.slice(0, 3);
    const badgeSrc = getBadgeImage(bestRound.roundName);

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* --- BADGE SECTION --- */}
            <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                <div className="badge-container roll-text delay-1">
                    <img
                        src={badgeSrc}
                        alt={bestRound.roundName}
                        className="achievement-badge"
                    />
                    <div className="badge-glow" />
                </div>
            </div>

            {/* --- INTRO TEXT --- */}
            <div className="roll-mask" style={{ marginBottom: '1.5rem' }}>
                <p className="slide-subtitle roll-text delay-2" style={{ opacity: 0.8, fontSize: '1rem', lineHeight: 1.5 }}>
                    In case you forgot (as if),<br />
                    here are your top break rounds!
                </p>
            </div>

            {/* --- LIST SECTION --- */}
            <div className="rounds-list-container" style={{ width: '100%', maxWidth: '500px' }}>
                {topRounds.map((round, index) => {
                    const styles = getRankStyles(index);

                    return (
                        <div
                            key={index}
                            className="stat-card list-mode roll-mask"
                            style={{
                                // Override default card styles with our custom Rank colors
                                border: `1px solid ${styles.borderColor}`,
                                background: styles.background,
                                marginBottom: '1rem',
                                padding: '1rem',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center', // Center content horizontally
                                justifyContent: 'center',
                                textAlign: 'center'
                            }}
                        >
                            <div className={`roll-text delay-${index + 3}`} style={{ width: '100%' }}>
                                {/* BIG TEXT: Round Name (Colored) */}
                                <div style={{
                                    fontSize: '1.4rem',
                                    fontWeight: 800,
                                    color: styles.textColor,
                                    lineHeight: 1.2,
                                    marginBottom: '0.25rem',
                                    textTransform: 'uppercase'
                                }}>
                                    {round.roundName}
                                </div>

                                {/* SMALL LABEL: Tournament Name */}
                                <div style={{
                                    fontSize: '0.9rem',
                                    opacity: 0.8,
                                    color: '#ccc',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px'
                                }}>
                                     {round.tournamentName}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

        </div>
    );
}

export function FurthestRoundSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.15, background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15) 0%, transparent 60%)' }} />
        </div>
    );
}