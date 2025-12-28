import React from "react";

export function ClosingSlide({ slide }) {
    return (
        <div className="slide-inner slide-center">
            {/* <p className="pill">That&apos;s a wrap</p> */}

            {/* Text is now hardcoded here instead of coming from the mapper */}
            <h2 className="slide-title">Ready for Next Season?</h2>

            <p className="slide-subtitle">
                New motions, new judges, same chaotic energy.
            </p>

            <button
                className="primary-button large"
                onClick={() => window.location.reload()} // Optional: Refreshes app to start over
            >
                Start a new debate season
            </button>
        </div>
    );
}

// Background component remains exactly the same
export function ClosingSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Confetti pieces */}
            <svg className="decoration-confetti-1" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="5" width="10" height="10" fill="#dc2626" opacity="0.4" transform="rotate(20 10 10)"/>
            </svg>

            <svg className="decoration-confetti-2" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="6" fill="#fca5a5" opacity="0.5"/>
            </svg>

            <svg className="decoration-confetti-3" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="10,2 14,18 10,14 6,18" fill="#991b1b" opacity="0.4"/>
            </svg>

            <svg className="decoration-confetti-4" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="5" width="10" height="10" fill="#7f1d1d" opacity="0.3" transform="rotate(45 10 10)"/>
            </svg>

            <svg className="decoration-confetti-5" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="10" cy="10" r="5" fill="#dc2626" opacity="0.35"/>
            </svg>

            {/* Forward arrow */}
            <svg className="decoration-arrow-forward" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M 10 30 L 70 30 L 60 20 M 70 30 L 60 40" stroke="#dc2626" strokeWidth="4" opacity="0.3"/>
                <circle cx="85" cy="30" r="8" fill="#991b1b" opacity="0.25"/>
            </svg>
        </div>
    );
}