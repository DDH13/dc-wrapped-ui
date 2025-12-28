import React, { useEffect, useState } from "react";

export function MinutesSlide({ slide }) {
    // 1. Get total minutes (default to 0)
    const minutes = slide.data?.totalMinutes || 0;

    // 2. Determine Footer Text based on Minutes
    let footerContent;

    if (minutes > 350) {
        // --- HIGHEST TIER (> 350 mins) ---
        footerContent = (
            <>
                <div className="roll-mask">
                    <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4 }}>
                        Name one person in your life who’d genuinely like to listen to your voice for that long.
                    </p>
                </div>
                <div className="roll-mask">
                    <p className="slide-footnote roll-text roll-delay-3" style={{ marginTop: '0.5rem' }}>
                        We’ll wait.
                    </p>
                </div>
            </>
        );
    } else if (minutes > 200) {
        // --- HIGH TIER (> 200 mins) ---
        footerContent = (
            <div className="roll-mask">
                <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4 }}>
                    At this point, just start a podcast. At least then you might get sponsors.
                </p>
            </div>
        );
    } else if (minutes > 100) {
        // --- MID TIER (> 100 mins) ---
        footerContent = (
            <div className="roll-mask">
                <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4 }}>
                    Balanced. Calculated. You didn't just speak; you (hopefully) made sense.
                </p>
            </div>
        );
    } else {
        // --- LOWEST TIER (<= 100 mins) ---
        footerContent = (
            <div className="roll-mask">
                <p className="slide-footnote roll-text roll-delay-3" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4 }}>
                    A person of few words. The judges probably loved you for it.
                </p>
            </div>
        );
    }

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Top Text Block */}
            <div style={{ marginBottom: '1rem' }}>
                <div className="roll-mask">
                    <p className="slide-subtitle roll-text roll-delay-1" style={{ margin: 0, opacity: 0.8 }}>
                        Alright,
                    </p>
                </div>
                <div className="roll-mask">
                    <h2 className="slide-title roll-text roll-delay-2" style={{ fontSize: '1.8rem', margin: 0 }}>
                        You’ve spoken for a total time of
                    </h2>
                </div>
            </div>

            {/* 👇 THE SLOT MACHINE LOCK */}
            <SlotMachineNumber value={minutes} />

            {/* Bottom Footnote Block (Dynamic) */}
            <div style={{ marginTop: '1.5rem' }}>
                {footerContent}
            </div>

        </div>
    );
}

// --- HELPER 1: The Wrapper (Splits number into digits) ---
function SlotMachineNumber({ value }) {
    const digits = String(value).split("");

    return (
        <div className="slot-machine-wrapper">
            {digits.map((digit, idx) => (
                <SlotDigit
                    key={idx}
                    targetDigit={parseInt(digit)}
                    // Stagger the delay so they spin one after another
                    delay={idx * 0.2}
                />
            ))}
            <span className="slot-label">MINUTES.</span>
        </div>
    );
}

// --- HELPER 2: The Individual Spinning Reel ---
function SlotDigit({ targetDigit, delay }) {
    const [hasMounted, setHasMounted] = useState(false);

    useEffect(() => {
        // Small timeout to trigger the CSS transition after render
        setTimeout(() => {
            setHasMounted(true);
        }, 100);
    }, []);

    // We slide the strip up based on the number (e.g., -8em for the number 8)
    const style = {
        transform: hasMounted ? `translateY(-${targetDigit}em)` : `translateY(0em)`,
        transitionDelay: `${delay}s`
    };

    return (
        <div className="slot-digit-window">
            <div className="slot-reel" style={style}>
                {/* The strip contains numbers 0-9 stacked vertically */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div key={num} className="slot-number">
                        {num}
                    </div>
                ))}
            </div>
        </div>
    );
}

export function MinutesSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.25 }} />
        </div>
    );
}