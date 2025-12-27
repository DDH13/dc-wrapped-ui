import React from "react";
// Import the logo
// import dcLogo from "../assets/dclogo.png";
import dcLogo from "../assets/dc-logo.svg";

export function WelcomeSlide({ slide, onNext }) {
    const firstName = slide.data?.firstName || "Debater";

    return (
        <div className="slide-inner welcome-layout" onClick={onNext}>

            <div className="welcome-content">
                {/* 1. Typewriter Effect */}
                <div>
                    <h1 className="welcome-title welcome-typewriter">
                        Dear {firstName},
                    </h1>
                </div>

                {/* 2. Body Text */}
                <p className="welcome-text animate-up delay-1">
                    From all of us here at <strong>The Debater’s Council</strong>, our heartiest
                    congratulations to you for surviving 2025.
                </p>

                <p className="welcome-text animate-up delay-2">
                    It was a questionable year, with some questionable competition,
                    but hey! You’re alive (for the most part) and ready to see how
                    good/bad you did :D
                </p>

                <p className="welcome-text highlight animate-up delay-3">
                    We’ve crunched the numbers and done the math.
                </p>

                {/* 👇 Added centering style back so it looks good */}
                <p
                    className="welcome-text animate-up delay-4"
                    style={{ textAlign: "center", marginTop: "1rem", width: "100%" }}
                >
                    Here is
                </p>
            </div>

            {/* 3. Hero Section */}
            <div className="welcome-hero animate-up delay-5">
                <div className="hero-word-your">YOUR</div>
                <div className="hero-word-year glitch-text-mask">2025</div>
                <div className="hero-word-wrapped">DC WRAPPED</div>
            </div>

        </div>
    );
}

export function WelcomeSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" />
        </div>
    );
}