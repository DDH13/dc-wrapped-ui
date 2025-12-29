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
                data: { totalMinutes: ((backendData.prelims_debated || 0) + (backendData.breaks_debated || 0)) * 8 }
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
                    totalMinutes: ((backendData.prelims_debated || 0) + (backendData.breaks_debated || 0)) * 8,
                    percentile: backendData.activity_percentile || 0,
                    variant: variant // Just passes 'high' or 'low'
                }
            },

            {
                id: 'tournaments-reveal',
                type: 'tournaments',
                data: {
                    tournaments_debated: backendData.tournaments_debated || 0
                }
            },

            {
                id: "rounds-count",
                type: "rounds-count",
                data: {
                    // Map your backend JSON fields to the slide props
                    num_prelims: backendData.prelims_debated || 0,
                    num_breaks: backendData.breaks_debated || 0
                }
            },

            {
                id: "win-rates",
                type: "round-percentage", // Use this type string in App.jsx
                data: {
                    // Ensure these match your database field names exactly
                    win_percentage_prelims: backendData.win_percentage_prelims,
                    win_percentage_breaks: backendData.win_percentage_breaks // or whatever the field is named
                }
            },

            {
                id: "furthest-teaser",
                type: "furthest-teaser", // Matches the case in App.jsx
                data: {}
            },

            {
                id: "furthest-round",
                type: "furthest-round", // This 'type' string must match what we check in App.jsx
                data: {
                    // Pass the raw array of rounds
                    furthest_rounds: backendData.furthest_rounds || []
                }
            },

            {
                id: "speaks-teaser",
                type: "speaks-teaser", // Matches App.jsx
                data: {} // No data needed, just text
            },

            {
                id: "speaker-scores-reveal",
                type: "speaker-scores-reveal",
                data: {
                    // Pass the raw array here
                    speaker_performances: backendData.speaker_performances || []
                }
            },

            {
                id: "avg-score-teaser",
                type: "avg-score-teaser",
                data: {}
            },

            {
                id: "overall-rank",
                type: "overall-rank",
                data: {
                    average_speaker_score: backendData.average_speaker_score || 0,
                    speaker_rank: backendData.speaker_rank || 0
                }
            },

            {
                id: "score-progress-teaser",
                type: "score-progress-teaser",
                data: {}
            },

            {
                id: "score-progress",
                type: "score-progress",
                data: {
                    // Pass the full array of performances so the graph can sort/map them
                    speaker_performances: backendData.speaker_performances || []
                }
            },


            // Slide: Final Summary
            {
                id: "final-summary",
                type: "final-summary",
                data: {
                    firstName: backendData.first_name || "Debater",
                    lastName: backendData.last_name || "",
                    prelimsDebated: backendData.prelims_debated || 0,
                    breaksDebated: backendData.breaks_debated || 0,
                    winPercentagePrelims: backendData.win_percentage_prelims || 0,
                    winPercentageBreaks: backendData.win_percentage_breaks || 0,
                    averageSpeakerScore: backendData.average_speaker_score || 0,
                    speakerPerformances: backendData.speaker_performances || [],
                    furthestRounds: backendData.furthest_rounds || [],
                    tournamentsDebated: backendData.tournaments_debated || 0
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