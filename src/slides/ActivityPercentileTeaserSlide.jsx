import React from "react";

export function ActivityPercentileTeaserSlide({ slide }) {
    return (
        <div className="slide-inner slide-center">

            {/* Container for the zipper/merge animation */}
            <div className="merge-text-container">

                {/* Line 1: Left */}
                <h1 className="merge-line left delay-1">
                    BUT WAIT,
                </h1>

                {/* Line 2: Right */}
                <h1 className="merge-line right delay-2">
                    HOW DO YOU
                </h1>

                {/* Line 3: Left */}
                <h1 className="merge-line left delay-3">
                    MEASURE AGAINST
                </h1>

                {/* Line 4: Right */}
                <h1 className="merge-line right delay-4">
                    EVERYONE ELSE?
                </h1>

            </div>

        </div>
    );
}

export function ActivityPercentileTeaserSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.3 }} />
        </div>
    );
}