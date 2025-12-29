import React from "react";

export function SpeakerScoreProgressSlide({ slide }) {
    const performances = slide.data?.speaker_performances || [];

    // --- 1. PREPARE DATA ---
    if (!performances || performances.length === 0) {
        return (
            <div className="slide-inner slide-center">
                <h2 className="activity-circuit-text">No Data Available</h2>
            </div>
        );
    }

    // A. SORT BY DATE
    const sortedPerformances = [...performances].sort((a, b) => (a.date || 0) - (b.date || 0));

    // B. LIMIT TO LAST 8
    const graphData = sortedPerformances.length > 15 ? sortedPerformances.slice(-15) : sortedPerformances;

    // --- 2. CALCULATE SCALES ---
    const width = 300;
    const height = 200;
    // Padding bottom: 70px to fit vertical text
    const padding = { top: 20, bottom: 70, left: 30, right: 20 };

    // Calculate min and max from actual data
    const lowestScore = Math.min(...graphData.map(d => d.average || 69));
    const highestScore = Math.max(...graphData.map(d => d.average || 81));
    
    const MIN_SCORE = Math.floor((lowestScore - 1) * 2) / 2;
    const MAX_SCORE = Math.ceil((highestScore + 1) * 2) / 2;
    const SCORE_RANGE = MAX_SCORE - MIN_SCORE;

    const getY = (score) => {
        const safeScore = Math.max(MIN_SCORE, Math.min(MAX_SCORE, score));
        const fraction = (safeScore - MIN_SCORE) / SCORE_RANGE;
        const availableHeight = height - padding.top - padding.bottom;
        return (height - padding.bottom) - (fraction * availableHeight);
    };

    const getX = (index) => {
        const availableWidth = width - padding.left - padding.right;
        const step = availableWidth / (Math.max(graphData.length - 1, 1));
        return padding.left + (index * step);
    };

    // --- 3. ANIMATION TIMING ---
    const AXIS_DELAY = 0.2;
    const START_DELAY = 0.8;
    const DOT_INTERVAL = 0.15;

    // Timing calculation for lines
    const TOTAL_DOTS_TIME = START_DELAY + (graphData.length * DOT_INTERVAL);
    const LINE_START_TIME = TOTAL_DOTS_TIME + 0.3;
    const LINE_DRAW_SPEED = 0.2;

    // Generate benchmarks with 0.5 intervals
    const yBenchmarks = [];
    for (let i = MIN_SCORE; i <= MAX_SCORE; i += 0.5) {
        yBenchmarks.push(Math.round(i * 10) / 10);
    }

    return (
        <div className="slide-inner slide-center" style={{ justifyContent: 'center' }}>

            <div className="graph-container">
                <svg viewBox={`0 0 ${width} ${height}`} className="progress-graph-svg">

                    {/* A. Y-AXIS GRID */}
                    <g className="graph-axis rise-up" style={{ animationDelay: `${AXIS_DELAY}s` }}>
                        {yBenchmarks.map((score, i) => {
                            const yPos = getY(score);
                            return (
                                <g key={i}>
                                    <line
                                        x1={padding.left} y1={yPos} x2={width - padding.right} y2={yPos}
                                        stroke="rgba(255,255,255,0.1)" strokeWidth="1" strokeDasharray="4 4"
                                    />
                                    <text
                                        x={padding.left - 10} y={yPos + 3}
                                        textAnchor="end" fill="#9ca3af" fontSize="8" fontFamily="sans-serif"
                                    >
                                        {score}
                                    </text>
                                </g>
                            );
                        })}
                    </g>

                    {/* B. X-AXIS LABELS (ROTATED -90 DEG) */}
                    <g className="graph-axis rise-up" style={{ animationDelay: `${AXIS_DELAY + 0.2}s` }}>
                        {graphData.map((d, i) => {
                            const xPos = getX(i);
                            const yPos = height - padding.bottom + 10;
                            return (
                                <text
                                    key={i}
                                    x={xPos}
                                    y={yPos}
                                    fill="#9ca3af"
                                    fontSize="7"
                                    fontFamily="sans-serif"
                                    textAnchor="end" // End aligns text to the axis line
                                    // Rotate -90 (Bottom-to-Top reading)
                                    transform={`rotate(-90, ${xPos}, ${yPos})`}
                                    style={{ dominantBaseline: "middle" }}
                                >
                                    {d.tournamentName ? d.tournamentName.split(' ')[0].slice(0, 10).toUpperCase() : "UNK"}
                                </text>
                            );
                        })}
                    </g>

                    {/* C. DOTS AND LINES */}
                    {graphData.map((d, i) => {
                        const cx = getX(i);
                        const cy = getY(d.average || MIN_SCORE);
                        const nextD = graphData[i + 1];
                        let lineEl = null;

                        const dotDelay = START_DELAY + (i * DOT_INTERVAL);

                        if (nextD) {
                            const nextCx = getX(i + 1);
                            const nextCy = getY(nextD.average || MIN_SCORE);

                            // Calculate the actual length of this line segment
                            const lineLength = Math.sqrt(
                                Math.pow(nextCx - cx, 2) + Math.pow(nextCy - cy, 2)
                            );

                            const lineDelay = LINE_START_TIME + (i * LINE_DRAW_SPEED);

                            lineEl = (
                                <line
                                    x1={cx} y1={cy} x2={nextCx} y2={nextCy}
                                    stroke="#fff" strokeWidth="2.5" className="graph-line-segment"
                                    strokeDasharray={lineLength}
                                    strokeDashoffset={lineLength}
                                    style={{
                                        animationDelay: `${lineDelay}s`,
                                        animationDuration: `${LINE_DRAW_SPEED}s`
                                    }}
                                />
                            );
                        }

                        return (
                            <g key={i}>
                                {lineEl}
                                <circle
                                    cx={cx} cy={cy} r="4.5" fill="#fff" className="graph-dot"
                                    style={{ animationDelay: `${dotDelay}s` }}
                                >
                                    <title>
                                        {d.tournamentName || 'Unknown'}: {(d.average || MIN_SCORE).toFixed(2)}
                                    </title>
                                </circle>
                            </g>
                        );
                    })}
                </svg>
            </div>

            <div className="rise-up" style={{ marginTop: '2rem', animationDelay: `${LINE_START_TIME + (graphData.length * LINE_DRAW_SPEED)}s` }}>
                <p className="slide-subtitle" style={{ opacity: 0.6, fontSize: '0.9rem' }}>
                    What. A. Journey.
                </p>
            </div>
        </div>
    );
}

export function SpeakerScoreProgressSlideBackground() {
    return (
        <div className="slide-bg-decorations">
            <div className="welcome-bg-glow" style={{ opacity: 0.1, background: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 60%)' }} />
        </div>
    );
}