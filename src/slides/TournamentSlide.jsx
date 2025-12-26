import React, { useEffect, useState } from "react";

export function TournamentSlide({ slide }) {
    // 1. Get tournament count
    const tournamentCount = slide.data?.tournaments_debated || 0;

    // 2. Determine which layout/text to show
    const isLowActivity = tournamentCount < 3;

    // --- OPTION A: LOW ACTIVITY (< 3 Tournaments) ---
    // We keep the pluralization logic here because "1" needs to be singular.
    if (isLowActivity) {
        const tournamentLabel = tournamentCount === 1 ? "TOURNAMENT" : "TOURNAMENTS";
        const weekendLabel = tournamentCount === 1 ? "weekend" : "weekends";

        return (
            <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>
                {/* Top Text */}
                <div style={{ marginBottom: '0.5rem' }}>
                    <div className="roll-mask">
                        <p className="slide-subtitle roll-text roll-delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                            This year you’ve debated in
                        </p>
                    </div>
                </div>

                {/* The Number */}
                <div className="roll-mask">
                    <SlotMachineDigits value={tournamentCount} />
                </div>

                {/* Dynamic Label (Singular if 1, Plural if 0 or 2) */}
                <div className="roll-mask" style={{ marginTop: '-1rem', marginBottom: '2rem' }}>
                    <h2 className="activity-circuit-text roll-text roll-delay-2">
                        {tournamentLabel}
                    </h2>
                </div>

                {/* Dynamic Footnote */}
                <div>
                    <div className="roll-mask">
                        <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4, fontSize: '0.9rem' }}>
                            That’s {tournamentCount} {weekendLabel} you could’ve spent doing literally anything else, but alas, here you are.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // --- OPTION B: HIGH ACTIVITY (>= 3 Tournaments) ---
    // No variables needed here. We know it's always plural.
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Top Text */}
            <div style={{ marginBottom: '0.5rem' }}>
                <div className="roll-mask">
                    <p className="slide-subtitle roll-text roll-delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                        This year you’ve debated in
                    </p>
                </div>
            </div>

            {/* The Number */}
            <div className="roll-mask">
                <SlotMachineDigits value={tournamentCount} />
            </div>

            {/* Hardcoded Plural Label */}
            <div className="roll-mask" style={{ marginTop: '-1rem', marginBottom: '2rem' }}>
                <h2 className="activity-circuit-text roll-text roll-delay-2">
                    TOURNAMENTS
                </h2>
            </div>

            {/* Hardcoded Plural Footnote */}
            <div>
                <div className="roll-mask">
                    <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4, fontSize: '0.9rem' }}>
                        That’s {tournamentCount} weekends you could’ve spent doing literally anything else, but alas, here you are.
                    </p>
                </div>
            </div>

        </div>
    );
}

// --- HELPER 1: The Wrapper (Digits Only, No Label) ---
function SlotMachineDigits({ value }) {
    const digits = String(value).split("");

    return (
        <div className="slot-machine-wrapper" style={{ justifyContent: 'center' }}>
            {digits.map((digit, idx) => (
                <SlotDigit
                    key={idx}
                    targetDigit={parseInt(digit)}
                    delay={idx * 0.2}
                />
            ))}
        </div>
    );
}

// --- HELPER 2: The Individual Spinning Reel ---
function SlotDigit({ targetDigit, delay }) {
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            setHasMounted(true);
        }, 100);
    }, []);

    const style = {
        transform: hasMounted ? `translateY(-${targetDigit}em)` : `translateY(0em)`,
        transitionDelay: `${delay}s`
    };

    return (
        <div className="slot-digit-window">
            <div className="slot-reel" style={style}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div key={num} className="slot-number">
                        {num}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function TournamentSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.3, background: 'radial-gradient(circle, rgba(220, 38, 38, 0.2) 0%, transparent 70%)' }} />
        </div>
    );
}