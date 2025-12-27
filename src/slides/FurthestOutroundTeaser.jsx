import React from "react";

export function FurthestOutroundTeaser({ slide }) {
    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* BIG TEXT: THE BREAKS */}
            <div className="roll-mask" style={{ marginBottom: '1rem' }}>
                <h1 className="activity-circuit-text roll-text delay-1" style={{ lineHeight: 0.9 }}>
                    DID YOU BREAK?
                </h1>
            </div>

            {/* SUBTITLE */}
            <div className="roll-mask" style={{ marginBottom: '2rem' }}>
                <p className="slide-subtitle roll-text delay-2" style={{ opacity: 0.8 }}>
                    The tabs are out. Let's see if you survived the cut.
                </p>
            </div>

        </div>
    );
}

export function FurthestOutroundTeaserBackground() {
    return (
        <div className="slide-bg-decorations">
            {/* Subtle white/blue glow for the "Cold/Deep" vibe */}
            <div className="welcome-bg-glow" style={{ opacity: 0.2, background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%)' }} />
        </div>
    );
}