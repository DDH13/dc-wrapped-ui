export const mapJudgeToWrapped = (backendData) => {
    // Format percentile to whole number
    const formatPercentile = (val) => val ? Math.round(val) : 0;
    
    // Find favorite round from round_preferences
    const getFavoriteRound = (roundPrefs) => {
        if (!roundPrefs || typeof roundPrefs !== 'object') {
            return { round: 'Round 1', count: 0 };
        }
        
        let maxCount = 0;
        let favoriteRound = 'Round 1';
        
        for (const [round, count] of Object.entries(roundPrefs)) {
            if (count > maxCount) {
                maxCount = count;
                favoriteRound = round;
            }
        }
        
        return { round: favoriteRound, count: maxCount };
    };
    
    const { round: favoriteRound, count: favoriteRoundCount } = getFavoriteRound(backendData.round_preferences);
    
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

            // Slide 4: Favorite Round
            {
                id: "judge-favorite-round",
                type: "judge-favorite-round",
                data: {
                    favoriteRound: favoriteRound,
                    judgedCount: favoriteRoundCount
                }
            },
            
            // Slide 5: Activity Percentile
            {
                id: "judge-activity-percentile",
                type: "judge-activity-percentile",
                data: {
                    prelims: backendData.prelims_judged || 0,
                    breaks: backendData.breaks_judged || 0,
                    percentile: formatPercentile(backendData.activity_percentile)
                }
            },
            
            // Slide 6: Activity Rank
            {
                id: "judge-activity-rank",
                type: "judge-activity-rank",
                data: {
                    prelimsRank: backendData.prelims_activity_rank || 0,
                    breaksRank: backendData.breaks_activity_rank || 0,
                    overallRank: backendData.overall_activity_rank || 0
                }
            },
            
            // Slide 7: Scoring Pattern Intro
            {
                id: "judge-scoring-intro",
                type: "judge-scoring-intro",
                data: {
                    firstName: backendData.first_name || "Judge",
                    firstSpeaker: backendData.average_first || 0,
                    secondSpeaker: backendData.average_second || 0,
                    thirdSpeaker: backendData.average_third || 0
                }
            },
            
            // Slide 8: Scoring Breakdown
            {
                id: "judge-scoring-breakdown",
                type: "judge-scoring-breakdown",
                data: {
                    firstSpeaker: backendData.average_first || 0,
                    secondSpeaker: backendData.average_second || 0,
                    thirdSpeaker: backendData.average_third || 0
                }
            },
            
            // Slide 9: Average Speech Score
            {
                id: "judge-average-score",
                type: "judge-average-score",
                data: {
                    averageScore: backendData.average_substantive || 0
                }
            },
            
            // Slide 10: Interesting Stats Intro
            {
                id: "judge-interesting-intro",
                type: "judge-interesting-intro",
                data: {}
            },
            
            // Slide 11: Harshness/Leniency Explainer
            {
                id: "judge-harshness-leniency",
                type: "judge-harshness-leniency",
                data: {}
            },
            
            // Slide 12: Harshness/Leniency Quiz
            {
                id: "judge-harshness-leniency-quiz",
                type: "judge-harshness-leniency-quiz",
                data: {}
            },
            
            // Slide 13: Harshness Stats
            {
                id: "judge-harshness-stats",
                type: "judge-harshness-stats",
                data: {
                    harshnessCount: backendData.harshness_count || 0,
                    totalSpeeches: backendData.speech_count_for_metrics || 0,
                    harshnessPoints: backendData.harshness || 0
                }
            },
            
            // Slide 14: Leniency Stats
            {
                id: "judge-leniency-stats",
                type: "judge-leniency-stats",
                data: {
                    leniencyCount: backendData.leniency_count || 0,
                    totalSpeeches: backendData.speech_count_for_metrics || 0,
                    leniencyPoints: backendData.leniency || 0
                }
            },
            
            // Slide 15: Overall Sentiment
            {
                id: "judge-overall-sentiment",
                type: "judge-overall-sentiment",
                data: {
                    neutralCount: backendData.neutral_count || 0,
                    totalSpeeches: backendData.speech_count_for_metrics || 0,
                    overallSentiment: backendData.overall_sentiment || 0
                }
            },
            
            // Slide 16: Final Summary
            {
                id: "judge-final-summary",
                type: "judge-final-summary",
                data: {
                    firstName: backendData.first_name || "Judge",
                    lastName: backendData.last_name || "",
                    prelimsJudged: backendData.prelims_judged || 0,
                    breaksJudged: backendData.breaks_judged || 0,
                    activityPercentile: backendData.activity_percentile || 0,
                    averageSubstantive: backendData.average_substantive || 0,
                    overallSentiment: backendData.overall_sentiment || 0,
                    tournamentsJudged: backendData.tournaments_judged || 0,
                    totalSpeeches: backendData.speech_count_for_metrics || 0,
                    harshnessCount: backendData.harshness_count || 0,
                    leniencyCount: backendData.leniency_count || 0,
                }
            },
            
            // Slide 17: Closing
            {
                id: "judge-closing",
                type: "judge-closing",
                data: {}
            }
            
            // TODO: Add more slides as they're defined
        ],
    };
};
