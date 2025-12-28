import React from "react";

export function ThemesSlide({ slide }) {
    // Safe access to the themes array from the new data structure
    const themes = slide.data?.themes || [];

    return (
        <div className="slide-inner">
            {/* <p className="pill">Themes</p> */}

            {/* Text is now hardcoded here */}
            <h2 className="slide-title">Your Top Stats</h2>
            <p className="slide-subtitle">Where you shined the brightest.</p>

            <div className="theme-list">
                {themes.map((t, idx) => (
                    <div key={t.name} className="theme-row">
                        <div className="theme-rank">#{idx + 1}</div>
                        <div className="theme-main">
                            <div className="theme-name">{t.name}</div>
                            <div className="theme-bar">
                                <div
                                    className="theme-bar-fill"
                                    style={{
                                        width: `${t.score}%`,
                                        animationDelay: `${0.5 + idx * 0.15}s`
                                    }}
                                />
                            </div>
                        </div>
                        <div className="theme-score">{t.score}</div>
                    </div>
                ))}
            </div>

            <p className="slide-footnote">
                These are your strongest performance areas compared to everyone else.
            </p>
        </div>
    );
}

// Background component remains exactly the same
export function ThemesSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Medal SVG */}
            <svg className="decoration-medal" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="60" cy="70" r="30" fill="#dc2626" opacity="0.2"/>
                <circle cx="60" cy="70" r="25" fill="#991b1b" opacity="0.3"/>
                <path d="M50 40 L60 20 L70 40 L60 70 Z" fill="#dc2626" opacity="0.25"/>
                <circle cx="60" cy="70" r="20" stroke="#fca5a5" strokeWidth="2" fill="none" opacity="0.4"/>
                <text x="60" y="77" textAnchor="middle" fill="#fca5a5" fontSize="20" fontWeight="bold" opacity="0.5">1</text>
            </svg>

            {/* Podium SVG */}
            <svg className="decoration-podium" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="35" y="30" width="30" height="50" fill="#991b1b" opacity="0.2"/>
                <rect x="10" y="50" width="25" height="30" fill="#7f1d1d" opacity="0.15"/>
                <rect x="65" y="55" width="25" height="25" fill="#7f1d1d" opacity="0.15"/>
                <text x="50" y="60" textAnchor="middle" fill="#fca5a5" fontSize="16" fontWeight="bold" opacity="0.4">1</text>
                <text x="22" y="72" textAnchor="middle" fill="#fca5a5" fontSize="12" opacity="0.3">2</text>
                <text x="77" y="75" textAnchor="middle" fill="#fca5a5" fontSize="12" opacity="0.3">3</text>
            </svg>
        </div>
    );
}