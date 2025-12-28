import React from "react";

export function ActivityRevealSlide({ slide }) {
    // 👇 CHANGE 1: Destructure totalMinutes instead of minutes
    const {
        totalMinutes = 0,
        percentile = 0
    } = slide.data;

    // 1. Calculate Top X% logic
    let rawTopX = 100 - Math.round(percentile);

    // 2. HARDCODE CLAMP (0 & 100 Fix)
    const topX = Math.max(1, Math.min(99, rawTopX));

    // 3. Define Logic Tiers
    const isElite = topX <= 20;
    const isMid = topX <= 60;

    // 4. Dynamic Content Selection
    let footnote = "";

    if (isElite) {
        footnote = (
            <>
                Okay,<br />
                Guess people must like listening to you after all.
            </>
        );
    } else if (isMid) {
        footnote = (
            <>
                Solid work.<br />
                You're putting in the hours.
            </>
        );
    } else {
        footnote = (
            <>
                Quality over quantity.<br />
                You chose your words carefully.
            </>
        );
    }

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. Intro Line */}
            <div className="rise-up delay-1">
                <p className="activity-intro-text">
                    {/* 👇 CHANGE 2: Use totalMinutes here */}
                    <span style={{ color: '#fff', fontWeight: 'bold' }}>{totalMinutes} minutes.</span> That puts you in the
                </p>
            </div>

            {/* 2. The Big Title */}
            <div className="rise-up delay-2">
                <h1 className="activity-big-percent" style={{ fontSize: 'clamp(4rem, 15vw, 7rem)' }}>
                    TOP {topX}%
                </h1>
            </div>

            {/* 3. Subtitle */}
            <div className="rise-up delay-3">
                <h2 className="activity-circuit-text">
                    OF THE CIRCUIT
                </h2>
            </div>

            {/* 4. Footnote */}
            <div className="rise-up delay-4" style={{ marginTop: '2rem' }}>
                <p className="activity-footnote-text">
                    {footnote}
                </p>
            </div>

        </div>
    );
}

export function ActivityRevealSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.2 }} />
            
            {/* Ribbon/badge icon */}
            <svg className="decoration-badge" viewBox="0 0 100 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="40" r="25" fill="#dc2626" opacity="0.25"/>
                <circle cx="50" cy="40" r="18" fill="#991b1b" opacity="0.3"/>
                <path d="M 35 60 L 35 100 L 50 90 L 65 100 L 65 60 Z" fill="#7f1d1d" opacity="0.2"/>
                <circle cx="50" cy="40" r="12" stroke="#fca5a5" strokeWidth="2" fill="none" opacity="0.4"/>
            </svg>

            {/* Upward trending arrow/graph */}
            <svg className="decoration-trending" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 10 80 L 30 60 L 50 65 L 70 40 L 90 25" stroke="#dc2626" strokeWidth="3" fill="none" opacity="0.3"/>
                <path d="M 90 25 L 80 22 L 83 35 Z" fill="#dc2626" opacity="0.3"/>
                <circle cx="30" cy="60" r="4" fill="#fca5a5" opacity="0.4"/>
                <circle cx="50" cy="65" r="4" fill="#fca5a5" opacity="0.4"/>
                <circle cx="70" cy="40" r="4" fill="#fca5a5" opacity="0.4"/>
            </svg>

            {/* Crown/star burst */}
            <svg className="decoration-achievement" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 50 20 L 55 40 L 75 40 L 60 52 L 65 72 L 50 60 L 35 72 L 40 52 L 25 40 L 45 40 Z" fill="#dc2626" opacity="0.25"/>
                <circle cx="50" cy="50" r="8" fill="#fca5a5" opacity="0.3"/>
            </svg>
        </div>
    );
}