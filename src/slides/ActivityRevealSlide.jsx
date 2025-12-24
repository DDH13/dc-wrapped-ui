import React from "react";

export function ActivityRevealSlide({ slide }) {
    const {
        minutes = 0,
        percentile = 0,
        variant = 'low' // Default to 'low' if missing
    } = slide.data;

    // 👇 EDIT YOUR TEXT HERE
    const textContent = {
        high: {
            intro: "That’s better than",
            main: "OF THE CIRCUIT",
            footnote: (
                <>
                    Okay,<br />
                    Guess people must like listening to you after all.
                </>
            )
        },
        low: {
            intro: "That puts you in the top",
            main: "OF SPEAKERS",
            footnote: (
                <>
                    Quality over quantity.<br />
                    You chose your words carefully.
                </>
            )
        }
    };

    // Select the text based on the variant
    const content = variant === 'high' ? textContent.high : textContent.low;

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. Intro Line */}
            <div className="rise-up delay-1">
                <p className="activity-intro-text">
                    <span style={{ color: '#fff', fontWeight: 'bold' }}>{minutes} minutes.</span> {content.intro}
                </p>
            </div>

            {/* 2. The Big Percentage */}
            <div className="rise-up delay-2">
                <h1 className="activity-big-percent">
                    {percentile}%
                </h1>
            </div>

            {/* 3. Main Headline */}
            <div className="rise-up delay-3">
                <h2 className="activity-circuit-text">
                    {content.main}
                </h2>
            </div>

            {/* 4. The Footnote */}
            <div className="rise-up delay-4" style={{ marginTop: '2rem' }}>
                <p className="activity-footnote-text">
                    {content.footnote}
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