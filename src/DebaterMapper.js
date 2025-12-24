export const mapDebaterToWrapped = (backendData) => {
    // Helper for formatting numbers
    const formatPercent = (val) => val ? val.toFixed(1) : "0";
    const formatScore = (val) => val ? val.toFixed(2) : "0";
    const rawPercentile = (backendData.activity_percentile || 0).toFixed(2);

// Simple Logic: If > 80%, they are 'high'. Otherwise 'low'.
    const variant = rawPercentile > 80 ? 'high' : 'low';
    return {
        userName: `${backendData.first_name} ${backendData.last_name}`,
        email: backendData.email,
        slides: [
            // Slide 0: Welcome
            {
                id: "welcome-slide",
                type: "welcome",
                // Only passing the name, the "Dear..." text moves to JSX
                data: {
                    firstName: backendData.first_name || "Debater"
                }
            },

            {
                id: "minutes-intro",
                type: "minutes",
                data: {}
            },

            {
                id: "minutes-reveal",
                type: "minutes-reveal", // Matches App.jsx case
                data: { totalMinutes: (backendData.prelims_debated || 0) * 8 }
            },

            {
                id: "percentile-teaser",
                type: "activity-percentile-teaser", // Matches App.jsx
                data: {}
            },

            {
                id: "activity-reveal",
                type: "activity-reveal",
                data: {
                    minutes: (backendData.prelims_debated || 0) * 8,
                    percentile: rawPercentile,
                    variant: variant // Just passes 'high' or 'low'
                }
            },

            // Slide 1: Intro (The "Year in Review" slide)
            {
                id: "intro",
                type: "intro",
                data: {
                    firstName: backendData.first_name,
                    percentile: formatPercent(backendData.speaker_score_percentile),
                    globalRank: backendData.global_rank || "N/A"
                }
            },

            // Slide 2: Stats (The "Volume" slide)
            {
                id: "volume",
                type: "stat",
                data: {
                    tournaments: backendData.tournaments_debated,
                    prelims: backendData.prelims_debated,
                    avgScore: formatScore(backendData.average_speaker_score),
                    winRate: formatPercent(backendData.win_percentage_prelims)
                }
            },

            // Slide 3: Themes (Top Stats)
            {
                id: "themes",
                type: "themes",
                data: {
                    // We just pass the list of stats. The JSX decides how to title them.
                    themes: [
                        { name: "Activity", score: formatPercent(backendData.activity_percentile) },
                        { name: "Win Rate", score: formatPercent(backendData.win_percentage_prelims_percentile) },
                        { name: "Speaking", score: formatPercent(backendData.speaker_score_percentile) }
                    ]
                }
            },

            // Slide 4: Closing
            {
                id: "closing",
                type: "closing",
                // No data needed here, the JSX handles all the text
                data: {}
            },
        ],
    };
};