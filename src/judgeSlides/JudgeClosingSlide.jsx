import React from "react";

export function JudgeClosingSlide({ slide }) {
    return (
        <div className="slide-inner slide-center">
            <h2 className="slide-title">Thanks for Another Season</h2>

            <p className="slide-subtitle">
                Your decisions shaped countless rounds. See you at the next tournament.
            </p>

            <button
                className="primary-button large"
                onClick={() => window.location.reload()}
            >
                Return to Home
            </button>
        </div>
    );
}

// Background component with similar confetti decorations
export function JudgeClosingSlideBackground() {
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

            {/* Gavel decoration instead of arrow */}
            <svg className="decoration-arrow-forward" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="70" y="20" width="15" height="25" fill="#dc2626" opacity="0.3" rx="2"/>
                <rect x="65" y="42" width="25" height="8" fill="#991b1b" opacity="0.25" rx="2"/>
            </svg>
        </div>
    );
}
