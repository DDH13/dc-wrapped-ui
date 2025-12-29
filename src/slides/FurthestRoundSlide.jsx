import React from "react";
import { getBadgeInfo, OUTROUND_PRIORITY } from '../utils/badgeUtils';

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

    // --- CASE 1: NO BREAKS (HEARTBREAK VERSION) ---
    if (rounds.length === 0) {
        return (
            <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

                {/* 1. Title */}
                <div className="roll-mask" style={{ marginBottom: '1rem' }}>
                    <h2 className="activity-circuit-text roll-text delay-1" style={{ fontSize: '2.5rem', color: '#9ca3af' }}>
                        ROBBED.
                    </h2>
                </div>

                {/* 2. The Broken Heart Graphic (SVG) */}
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <div className="broken-heart-container">
                        <svg
                            width="140"
                            height="140"
                            viewBox="0 0 100 100"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            style={{ filter: 'drop-shadow(0 0 15px rgba(220, 38, 38, 0.5))' }}
                        >
                            {/* The Heart Shape (Red Fill) */}
                            <path
                                d="M50 90 C50 90 10 65 10 35 C10 18 25 10 40 18 C48 22 50 28 50 28 C50 28 52 22 60 18 C75 10 90 18 90 35 C90 65 50 90 50 90 Z"
                                fill="#dc2626"
                                stroke="#b91c1c"
                                strokeWidth="2"
                            />

                            {/* The Crack (Jagged Line) */}
                            <path
                                d="M50 25 L42 40 L58 55 L42 70 L50 88"
                                stroke="#111827" /* Dark gray/black crack */
                                strokeWidth="4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                </div>

                {/* 3. The Text */}
                <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                    <p className="slide-subtitle roll-text delay-3" style={{ opacity: 0.8, fontSize: '1.1rem', maxWidth: '400px', margin: '0 auto' }}>
                        Judges were blind. The debating gods are waiting. Your era begins next year.
                    </p>
                </div>
            </div>
        );
    }

    // --- CASE 2: HAS BREAK ROUNDS ---
    const badgeInfo = getBadgeInfo(rounds);
    const sortedRounds = [...rounds].sort((a, b) => {
        const pA = OUTROUND_PRIORITY[a.roundName] || 100;
        const pB = OUTROUND_PRIORITY[b.roundName] || 100;
        if (pA === pB) return (b.date || 0) - (a.date || 0);
        return pA - pB;
    });

    const topRounds = sortedRounds.slice(0, 3);

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'flex-start', overflowY: 'auto', paddingTop: '1rem', paddingBottom: '1rem', scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

            {/* --- BADGE SECTION --- */}
            <div className="roll-mask" style={{ marginBottom: '2rem', flexShrink: 0 }}>
                <div className="badge-container roll-text delay-1">
                    {badgeInfo.badge ? (
                        <img
                            src={badgeInfo.badge}
                            alt={badgeInfo.text}
                            className="achievement-badge"
                            style={{ width: '80px', height: '80px' }}
                        />
                    ) : (
                        <svg 
                            width="40" 
                            height="40" 
                            viewBox="0 0 60 60" 
                            fill="none" 
                            xmlns="http://www.w3.org/2000/svg"
                            className="achievement-badge"
                        >
                            <path 
                                d="M30 5L35.5 20.5L52 22L40 32.5L44 49L30 40L16 49L20 32.5L8 22L24.5 20.5L30 5Z" 
                                stroke="currentColor" 
                                strokeWidth="2" 
                                strokeLinecap="round" 
                                strokeLinejoin="round"
                                fill="none"
                            />
                            <circle 
                                cx="30" 
                                cy="28" 
                                r="8" 
                                stroke="currentColor" 
                                strokeWidth="2"
                                fill="none"
                            />
                        </svg>
                    )}
                    <div className="badge-glow" />
                </div>
                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#FFD700', marginTop: '1rem' }}>
                    {badgeInfo.text}
                </div>
            </div>

            {/* --- INTRO TEXT --- */}
            <div className="roll-mask" style={{ marginBottom: '1.5rem', flexShrink: 0 }}>
                <p className="slide-subtitle roll-text delay-2" style={{ opacity: 0.8, fontSize: '1rem', lineHeight: 1.5 }}>
                    In case you forgot (as if),<br />
                    here are your top break rounds!
                </p>
            </div>

            {/* --- LIST SECTION --- */}
            <div className="rounds-list-container" style={{ width: '100%', maxWidth: '500px', flexShrink: 0 }}>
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