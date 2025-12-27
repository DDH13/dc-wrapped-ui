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
        </div>
    );
}