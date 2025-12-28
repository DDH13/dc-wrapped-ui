import React from "react";

export function StatSlide({ slide }) {
    // Safe access to data
    const { tournaments, prelims, avgScore, winRate } = slide.data || {};

    // Construct the stats list for the grid
    const statsList = [
        { label: "Tournaments", value: tournaments || 0 },
        { label: "Prelims Debated", value: prelims || 0 },
        { label: "Avg Score", value: avgScore || "0.00" },
    ];

    return (
        <div className="slide-inner">
            {/* <p className="pill">Volume</p> */}

            {/* Hardcoded Title & Subtitle */}
            <h2 className="slide-title">You really like to talk...</h2>
            <p className="slide-subtitle">And we mean that in the nicest way.</p>

            <div className="stat-grid">
                {statsList.map((s) => (
                    <div key={s.label} className="stat-card">
                        <div className="stat-value">{s.value}</div>
                        <div className="stat-label">{s.label}</div>
                    </div>
                ))}
            </div>

            {/* Construct the footnote using the winRate data */}
            <p className="slide-footnote">
                You win {winRate}% of your prelim rounds.
            </p>
        </div>
    );
}

// Background component remains exactly the same
export function StatSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Speech bubble 1 */}
            <svg className="decoration-speech-1" viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="35" rx="40" ry="30" fill="#991b1b" opacity="0.2"/>
                <path d="M 30 60 L 25 75 L 40 65 Z" fill="#991b1b" opacity="0.2"/>
            </svg>

            {/* Speech bubble 2 */}
            <svg className="decoration-speech-2" viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="40" cy="25" rx="30" ry="20" fill="#7f1d1d" opacity="0.15"/>
                <path d="M 50 40 L 55 52 L 45 45 Z" fill="#7f1d1d" opacity="0.15"/>
            </svg>

            {/* Bar chart icon */}
            <svg className="decoration-chart" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="60" width="15" height="30" fill="#dc2626" opacity="0.25"/>
                <rect x="40" y="40" width="15" height="50" fill="#dc2626" opacity="0.3"/>
                <rect x="65" y="25" width="15" height="65" fill="#dc2626" opacity="0.25"/>
                <path d="M 20 55 L 47 35 L 72 20" stroke="#fca5a5" strokeWidth="2" opacity="0.4"/>
            </svg>
        </div>
    );
}