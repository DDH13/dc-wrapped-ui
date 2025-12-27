import React, { useState, useEffect } from "react";

export function RoundsCountSlide({ slide }) {
    // 1. Get Data
    const prelims = slide.data?.num_prelims || 0;
    const breaks = slide.data?.num_breaks || 0;
    const hasBreaks = breaks > 0;

    // (Removed the minutes calculation here as requested)

    // 2. Define Snarky Footers
    const snarkyFooter = hasBreaks
        ? "We get it, you like to hear yourself talk. Impressive stamina, though."
        : "That’s a whole lot of effort for a very relaxing Sunday afternoon.";

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* Intro Text */}
            <div style={{ marginBottom: '1.5rem', width: '100%', textAlign: 'center' }}>
                <div className="roll-mask">
                    <p className="slide-subtitle roll-text delay-1" style={{ margin: 0, opacity: 0.8, fontSize: '1.1rem' }}>
                        This year, you argued through
                    </p>
                </div>
            </div>

            {/* --- BLOCK 1: PRELIMS --- */}
            {/* REDUCED MARGIN-BOTTOM HERE from 2rem to 0.5rem for tighter spacing */}
            <div style={{ marginBottom: hasBreaks ? '0.5rem' : '1rem' }}>
                {/* Slot Machine Number */}
                <div className="roll-mask" style={{ display: 'flex', justifyContent: 'center' }}>
                    {/* We pass a smaller font size so two numbers fit on screen */}
                    <div style={{ fontSize: '0.8em' }}>
                        <SlotMachineDigits value={prelims} />
                    </div>
                </div>

                {/* Label */}
                <div className="roll-mask tourney-label-mask" style={{ marginTop: '-0.5rem' }}>
                    <h2 className="activity-circuit-text roll-text delay-2" style={{ fontSize: '2rem' }}>
                        PRELIM ROUNDS
                    </h2>
                </div>
            </div>

            {/* --- BLOCK 2: BREAKS (Conditional) --- */}
            {hasBreaks && (
                /* Also reduced margin here slightly before the footer */
                <div style={{ marginBottom: '1rem' }}>
                    {/* Slot Machine Number */}
                    <div className="roll-mask" style={{ display: 'flex', justifyContent: 'center' }}>
                        <div style={{ fontSize: '0.8em' }}>
                            <SlotMachineDigits value={breaks} />
                        </div>
                    </div>

                    {/* Label */}
                    <div className="roll-mask tourney-label-mask" style={{ marginTop: '-0.5rem' }}>
                        <h2 className="activity-circuit-text roll-text delay-3" style={{ fontSize: '2rem' }}>
                            BREAK ROUNDS
                        </h2>
                    </div>
                </div>
            )}

            {/* Footer with new snarky comments */}
            <div>
                <div className="roll-mask">
                    <p className="slide-footnote roll-text delay-4" style={{ maxWidth: '450px', margin: '0 auto', lineHeight: 1.4, fontSize: '0.9rem' }}>
                        {snarkyFooter}
                    </p>
                </div>
            </div>

        </div>
    );
}

// --- SLOT MACHINE HELPERS (Reused - No Changes) ---

function SlotMachineDigits({ value }) {
    const digits = String(value).split("");
    return (
        <div className="slot-machine-wrapper" style={{ justifyContent: 'center' }}>
            {digits.map((digit, idx) => (
                <SlotDigit key={idx} targetDigit={parseInt(digit)} delay={idx * 0.2} />
            ))}
        </div>
    );
}

function SlotDigit({ targetDigit, delay }) {
    const [hasMounted, setHasMounted] = useState(false);
    useEffect(() => { setTimeout(() => { setHasMounted(true); }, 100); }, []);

    const style = {
        transform: hasMounted ? `translateY(-${targetDigit}em)` : `translateY(0em)`,
        transitionDelay: `${delay}s`
    };

    return (
        <div className="slot-digit-window">
            <div className="slot-reel" style={style}>
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <div key={num} className="slot-number">{num}</div>
                ))}
            </div>
        </div>
    );
}

export function RoundsCountSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Subtle Blue/White glow to differentiate from the Red Tournament slide */}
            <div className="welcome-bg-glow" style={{ opacity: 0.2, background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%)' }} />
        </div>
    );
}