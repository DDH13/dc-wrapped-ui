import React from "react";

export function PersonalitySlide({ slide }) {
    // 👇 Pull the specific archetype from data (or use a fallback)
    const archetype = slide.data?.archetype || "The Wild Card";
    const description = slide.data?.description || "You keep judges guessing and opponents stressing.";

    return (
        <div className="slide-inner">
            {/* <p className="pill">Personality</p> */}

            {/* Hardcoded Title & Subtitle */}
            <h2 className="slide-title">Your Debate Persona</h2>
            <p className="slide-subtitle">We analyzed your style, and...</p>

            {/* Dynamic Result */}
            <p className="personality-line">{archetype}</p>
            <p className="personality-extra">{description}</p>
        </div>
    );
}

// Background component remains exactly the same
export function PersonalitySlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Large quote mark left */}
            <svg className="decoration-quote-left" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 10 45 Q 10 25 25 20 L 25 30 Q 18 33 18 45 Z" fill="#991b1b" opacity="0.25"/>
                <path d="M 30 45 Q 30 25 45 20 L 45 30 Q 38 33 38 45 Z" fill="#991b1b" opacity="0.25"/>
            </svg>

            {/* Thought bubble */}
            <svg className="decoration-thought" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="70" cy="40" rx="35" ry="30" fill="#7f1d1d" opacity="0.15"/>
                <circle cx="40" cy="70" r="12" fill="#7f1d1d" opacity="0.15"/>
                <circle cx="25" cy="82" r="6" fill="#7f1d1d" opacity="0.15"/>
            </svg>

            {/* Theater mask silhouette */}
            <svg className="decoration-mask" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 40 15 Q 20 15 15 35 Q 15 50 25 58 Q 32 63 40 63 Q 48 63 55 58 Q 65 50 65 35 Q 60 15 40 15 Z" fill="#dc2626" opacity="0.2"/>
                <ellipse cx="30" cy="35" rx="5" ry="8" fill="#991b1b" opacity="0.3"/>
                <ellipse cx="50" cy="35" rx="5" ry="8" fill="#991b1b" opacity="0.3"/>
                <path d="M 25 48 Q 40 55 55 48" stroke="#991b1b" strokeWidth="2" fill="none" opacity="0.3"/>
            </svg>
        </div>
    );
}