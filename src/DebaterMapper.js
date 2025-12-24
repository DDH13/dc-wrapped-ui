// src/DebaterMapper.js

export const mapDebaterToWrapped = (backendData) => {
  // Helper for formatting numbers
  const formatPercent = (val) => val ? val.toFixed(1) : "0";
  const formatScore = (val) => val ? val.toFixed(2) : "0";

  return {
    userName: `${backendData.first_name} ${backendData.last_name}`,
    email: backendData.email,
    slides: [
      {
          id: "welcome-slide",
          type: "welcome", // This matches the case "welcome" in your App.jsx
          userName: backendData.first_name || "Debater" // Used for "Dear Dineth,"
      },
      // Slide 1: Intro
      {
        id: "intro",
        type: "intro", // Matches your Switch case
        title: "Your Debate Year in Review",
        subtitle: `${backendData.first_name}, this was your year on the mic.`,
        highlight: `You scored better than ${formatPercent(backendData.speaker_score_percentile)}% of speakers! 🎤`,
        footnote: `Among all tracked debaters, you ranked ${backendData.global_rank || "N/A"}.`,
      },
      // Slide 2: Stats (Volume)
      {
        id: "volume",
        type: "stat", // Matches your Switch case
        title: "You really like to talk...",
        subtitle: "And we mean that in the nicest way.",
        stats: [
          { label: "Tournaments", value: backendData.tournaments_debated },
          { label: "Prelims Debated", value: backendData.prelims_debated },
          { label: "Avg Score", value: formatScore(backendData.average_speaker_score) },
        ],
        footnote: `You win ${formatPercent(backendData.win_percentage_prelims)}% of your prelim rounds.`,
      },
      // Slide 3: Themes (Note: Your backend doesn't seem to have themes yet, using placeholders or derived data)
      {
        id: "themes",
        type: "themes",
        title: "Your Top Stats",
        subtitle: "Where you shined the brightest.",
        themes: [
          { name: "Activity", score: formatPercent(backendData.activity_percentile) },
          { name: "Win Rate", score: formatPercent(backendData.win_percentage_prelims_percentile) },
          { name: "Speaking", score: formatPercent(backendData.speaker_score_percentile) },
        ],
        footnote: "You perform consistently across the board.",
      },
      // Slide 4: Closing
      {
        id: "closing",
        type: "closing",
        title: "Ready for Next Season?",
        subtitle: "New motions, new judges, same chaotic energy.",
        ctaText: "Start a new debate season",
      },
    ],
  };
};