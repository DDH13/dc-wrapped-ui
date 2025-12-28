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
            
            {/* Ruler/scale icon - narrow, long, angled */}
            <svg className="decoration-ruler" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="10" width="110" height="10" rx="2" fill="#991b1b" opacity="0.25"/>
                <line x1="15" y1="10" x2="15" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="25" y1="10" x2="25" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="35" y1="10" x2="35" y2="18" stroke="#fca5a5" strokeWidth="2" opacity="0.5"/>
                <line x1="45" y1="10" x2="45" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="55" y1="10" x2="55" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="65" y1="10" x2="65" y2="18" stroke="#fca5a5" strokeWidth="2" opacity="0.5"/>
                <line x1="75" y1="10" x2="75" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="85" y1="10" x2="85" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
                <line x1="95" y1="10" x2="95" y2="18" stroke="#fca5a5" strokeWidth="2" opacity="0.5"/>
                <line x1="105" y1="10" x2="105" y2="15" stroke="#fca5a5" strokeWidth="1.5" opacity="0.4"/>
            </svg>

            {/* Comparison arrows - side by side */}
            {/* <svg className="decoration-compare-arrows" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg"> */}
                {/* Up arrow (left side, slightly above) */}
                {/* <path d="M 30 15 L 40 25 L 37 25 L 37 38 L 23 38 L 23 25 L 20 25 Z" fill="#dc2626" opacity="0.3"/> */}
                {/* Down arrow (right side, slightly below) */}
                {/* <path d="M 70 45 L 60 35 L 63 35 L 63 22 L 77 22 L 77 35 L 80 35 Z" fill="#991b1b" opacity="0.25"/> */}
            {/* </svg> */}

            {/* Gauge/speedometer arc - much bigger and more transparent */}
            <svg className="decoration-gauge" viewBox="0 0 140 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 15 85 Q 15 25 70 25 Q 125 25 125 85" stroke="#7f1d1d" strokeWidth="10" fill="none" opacity="0.06"/>
                <path d="M 25 83 Q 25 35 70 35 Q 115 35 115 83" stroke="#dc2626" strokeWidth="6" fill="none" opacity="0.09"/>
                <circle cx="70" cy="85" r="6" fill="#fca5a5" opacity="0.12"/>
                <g className="gauge-pointer" style={{ transformOrigin: '70px 85px' }}>
                    <line x1="70" y1="85" x2="100" y2="55" stroke="#fca5a5" strokeWidth="4" opacity="0.2"/>
                </g>
            </svg>
        </div>
    );
}