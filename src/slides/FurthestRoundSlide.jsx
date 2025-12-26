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
    // Note: Ensure these file paths match exactly what is in your public/badges folder
    if (name.includes("Final") && !name.includes("Novice") && !name.includes("Octo") && !name.includes("Quarter")) return "/badges/finalist.png";
    if (name.includes("Semi") && !name.includes("Novice")) return "/badges/semifinalist.png";
    if (name.includes("Quarter")) return "/badges/quarterfinalist.png";
    if (name.includes("Octo")) return "/badges/octofinalist.png";
    if (name.includes("Novice") && name.includes("Final")) return "/badges/novice-finalist.png";
    if (name.includes("Novice") && name.includes("Semi")) return "/badges/novice-semifinalist.png";
    if (name.includes("Novice")) return "/badges/novice.png";
    return "/badges/default-badge.png";
};

export function FurthestRoundSlide({ slide }) {
    const rounds = slide.data?.furthest_rounds || [];

    // --- CASE 1: NO BREAK ROUNDS (GHOST VIEW) ---
    if (rounds.length === 0) {
        return (
            <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>
                <div className="roll-mask" style={{ marginBottom: '1rem' }}>
                    <h2 className="activity-circuit-text roll-text delay-1" style={{ fontSize: '2.5rem', color: '#9ca3af' }}>
                        NO BREAKS.
                    </h2>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <div className="roll-text delay-2" style={{ fontSize: '6rem', lineHeight: 1 }}>
                        👻
                    </div>
                </div>
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <p className="slide-subtitle roll-text delay-3" style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto' }}>
                        We checked the archives. We checked the bin. We found absolutely nothing.
                    </p>
                </div>
            </div>
        );
    }

    // --- CASE 2: HAS BREAK ROUNDS (LIST VIEW) ---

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

            {/* --- LIST SECTION (Uses CSS classes instead of inline styles) --- */}
            <div className="rounds-list-container">
                {topRounds.map((round, index) => (
                    <div
                        key={index}
                        className="stat-card list-mode roll-mask"
                    >
                        {/* BIG TEXT: Rank + Round Name */}
                        <div className={`stat-value list-value roll-text delay-${index + 3}`}>
                            #{index + 1} {round.roundName.toUpperCase()}
                        </div>

                        {/* SMALL LABEL: Tournament Name */}
                        <div className={`stat-label roll-text delay-${index + 3}`}>
                            @ {round.tournamentName.toUpperCase()}
                        </div>
                    </div>
                ))}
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