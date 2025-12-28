export const mapJudgeToWrapped = (backendData) => {
    // Format percentile to whole number
    const formatPercentile = (val) => val ? Math.round(val) : 0;
    
    return {
        userName: `${backendData.first_name} ${backendData.last_name}`,
        email: backendData.email || backendData.code,
        userType: 'judge',
        slides: [
            // Slide 1: Judge Intro
            {
                id: "judge-intro",
                type: "judge-intro",
                data: {
                    firstName: backendData.first_name || "Judge"
                }
            },
            
            // Slide 2: Rounds Intro
            {
                id: "judge-rounds-intro",
                type: "judge-rounds-intro",
                data: {}
            },
            
            // Slide 3: Rounds Reveal
            {
                id: "judge-rounds-reveal",
                type: "judge-rounds-reveal",
                data: {
                    prelims: backendData.prelims_judged || 0,
                    breaks: backendData.breaks_judged || 0
                }
            },
            
            // Slide 4: Activity Percentile
            {
                id: "judge-activity-percentile",
                type: "judge-activity-percentile",
                data: {
                    prelims: backendData.prelims_judged || 0,
                    breaks: backendData.breaks_judged || 0,
                    percentile: formatPercentile(backendData.activity_percentile)
                }
            },
            
            // Slide 5: Scoring Pattern Intro
            {
                id: "judge-scoring-intro",
                type: "judge-scoring-intro",
                data: {
                    firstName: backendData.first_name || "Judge"
                }
            },
            
            // Slide 6: Scoring Breakdown
            {
                id: "judge-scoring-breakdown",
                type: "judge-scoring-breakdown",
                data: {
                    firstSpeaker: backendData.average_first || 0,
                    secondSpeaker: backendData.average_second || 0,
                    thirdSpeaker: backendData.average_third || 0
                }
            },
            
            // Slide 7: Average Speech Score
            {
                id: "judge-average-score",
                type: "judge-average-score",
                data: {
                    averageScore: backendData.average_substantive || 0
                }
            },
            
            // Slide 8: Interesting Stats Intro
            {
                id: "judge-interesting-intro",
                type: "judge-interesting-intro",
                data: {}
            },
            
            // Slide 9: Harshness/Leniency Explainer
            {
                id: "judge-harshness-leniency",
                type: "judge-harshness-leniency",
                data: {}
            },
            
            // Slide 10: Closing
            {
                id: "judge-closing",
                type: "judge-closing",
                data: {}
            }
            
            // TODO: Add more slides as they're defined
        ],
    };
};
