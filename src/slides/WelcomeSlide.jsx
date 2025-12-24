import React from "react";
// Import the logo
import dcLogo from "../assets/dclogo.png";

export function WelcomeSlide({ slide, onNext }) {
    // Fallback to "Debater" if the name is missing
    const firstName = slide.userName || "Debater";

    return (
        <div className="slide-inner welcome-layout" onClick={onNext}>

            <div className="welcome-content">
                {/* 1. Typewriter Effect */}
                {/* We use a wrapper to ensure the cursor stays tight to the text */}
                <div>
                    <h1 className="welcome-title welcome-typewriter">
                        Dear {firstName},
                    </h1>
                </div>

                {/* 2. Body Text (Fades Up) */}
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
                <p
                    className="welcome-text animate-up delay-4"
                >
                    Here is
                </p>
            </div>

            {/* 3. Hero Section (Fades Up + Internal Glitch) */}
            {/* Added 'animate-up delay-4' to the container,
          so the whole block rises up together */}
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