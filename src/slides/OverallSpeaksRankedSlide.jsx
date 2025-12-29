import React, { useEffect, useState } from "react";

// --- HELPER: SLOT MACHINE TICKER ---
const SlotCounter = ({ value, duration = 2000, decimals = 0 }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let startTime;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / duration, 1);
            const easeOut = (x) => (x === 1 ? 1 : 1 - Math.pow(2, -10 * x));
            const currentVal = easeOut(percentage) * value;

            setCount(currentVal);

            if (progress < duration) {
                animationFrame = requestAnimationFrame(animate);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [value, duration]);

    return count.toFixed(decimals);
};

export function OverallSpeaksRankedSlide({ slide }) {
    // 1. Get Data
    const atss = slide.data?.average_speaker_score || 0;
    const rawRank = slide.data?.speaker_rank;

    const rankForCheck = rawRank || 999;
    const isTop50 = rankForCheck <= 50;
    const isRankOne = rankForCheck === 1;

// Determine the text:
// If Rank 1: "You Already Won."
// If Top 50: "Congratulations."
// If Not: "The Results." (This flows well into "WITH 76.xxx...")
    const headerText = isRankOne ? "You Already Won." : isTop50 ? "Congratulations." : "The Results.";

    // Check if rank exists and is greater than 0
    const hasRank = rawRank && rawRank > 0;

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            {/* 1. TOP SUBTITLE */}
            <div className="rise-up delay-1" style={{ marginBottom: '1rem' }}>
                <h3 style={{
                    margin: 0,
                    color: '#9ca3af',
                    fontSize: '1.2rem',
                    fontWeight: 700
                }}>
                    {headerText}
                </h3>
            </div>

            {/* 2. ATSS SECTION (Always show score) */}
            <div className="merge-text-container" style={{ marginBottom: '1.5rem', marginTop: '0' }}>

                <h1 className="merge-line left delay-2" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)', color: '#d1d5db', marginBottom: '0.5rem' }}>
                    With
                </h1>

                {/* THE ATSS NUMBER */}
                <h1 className="merge-line right delay-3" style={{
                    fontSize: 'clamp(4rem, 15vw, 6rem)',
                    lineHeight: 0.9,
                    color: '#fff'
                }}>
                    <SlotCounter value={atss} decimals={3} />
                </h1>

                <h1 className="merge-line left delay-4" style={{ fontSize: 'clamp(1rem, 4vw, 1.5rem)', color: '#d1d5db', marginTop: '0.5rem' }}>
                    AS YOUR 2025 ATSS,
                </h1>
            </div>

            {/* 3. RANK INTRO */}
            <div className="rise-up delay-5" style={{ marginBottom: '1rem', maxWidth: '80%' }}>
                <p style={{ margin: 0, color: '#9ca3af', fontSize: '1rem', lineHeight: 1.4 }}>
                    {hasRank
                        ? "your overall rank in the Sri Lankan Debating Circuit is"
                        : "you are currently flying under the radar as" // Polite phrasing
                    }
                </p>
            </div>

            {/* 4. THE RANK (Conditional Display) */}
            <div className="rank-halo-wrapper rise-up delay-6">
                {/* The Shining Halo */}
                <div className="rank-halo" />

                {/* The Number OR Text */}
                <h1 className="rank-big-number" style={{
                    fontSize: hasRank ? 'clamp(4rem, 15vw, 6rem)' : 'clamp(3rem, 10vw, 4.5rem)'
                }}>
                    {hasRank ? (
                        <>#<SlotCounter value={rawRank} decimals={0} /></>
                    ) : (
                        "UNRANKED"
                    )}
                </h1>
            </div>

            {/* 5. FOOTER */}
            <div className="rise-up delay-6" style={{ marginTop: '3rem' }}>
                <p className="slide-footnote" style={{ opacity: 0.6 }}>
                    {isRankOne
                        ? "There's nowhere to go but down from here."
                        : hasRank && isTop50
                        ? "New Year's Resolution: bump up at least one place in 2026."
                        : hasRank
                        ? "New Year's Resolution: Break into the Top 50 in 2026!"
                        : "New Year's Resolution: Go to more tournaments. We want to see you on the board."
                    }
                </p>
            </div>

        </div>
    );
}

export function OverallSpeaksRankedSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.2, background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, transparent 60%)' }} />
        </div>
    );
}