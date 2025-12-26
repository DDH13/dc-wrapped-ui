import React from "react";

export function MinutesSlideIntro({ slide }) {
    return (
        <div className="slide-inner slide-center">

            {/* Top subtitle */}
            <p className="slide-subtitle" style={{ marginBottom: "2rem", opacity: 0.9 }}>
                To start off,
            </p>

            {/* Main animated text block */}
            <div className="merge-text-container">
                <h1 className="merge-line left delay-1">DO YOU WANT</h1>
                <h1 className="merge-line right delay-2">TO SEE HOW</h1>
                <h1 className="merge-line left delay-3">MANY MINUTES</h1>
                <h1 className="merge-line right delay-4">YOU’VE SPOKEN</h1>
                <h1 className="merge-line left delay-5">THIS YEAR?</h1>
            </div>

        </div>
    );
}

export function MinutesSlideIntroBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Optional: subtle background glow */}
            <div className="welcome-bg-glow" style={{ opacity: 0.3 }} />
        </div>
    );
}