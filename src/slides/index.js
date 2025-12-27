// Central export file for all slide components
export { IntroSlide, IntroSlideBackground } from "./IntroSlide";
export { default as LandingHome } from './LandingHome';
export { StatSlide, StatSlideBackground } from "./StatSlide";
export { ThemesSlide, ThemesSlideBackground } from "./ThemesSlide";
export { PersonalitySlide, PersonalitySlideBackground } from "./PersonalitySlide";
export { ClosingSlide, ClosingSlideBackground } from "./ClosingSlide";
export { WelcomeSlide, WelcomeSlideBackground } from "./WelcomeSlide";
export { MinutesSlideIntro, MinutesSlideIntroBackground} from "./MinutesSlideIntro";
export { MinutesSlide, MinutesSlideBackground } from "./MinutesSlide";
export { ActivityPercentileTeaserSlide, ActivityPercentileTeaserSlideBackground } from "./ActivityPercentileTeaserSlide";
export { ActivityRevealSlide, ActivityRevealSlideBackground } from "./ActivityRevealSlide";
export { TournamentSlide, TournamentSlideBackground } from "./TournamentSlide";
export { RoundPercentageSlide, RoundPercentageSlideBackground } from "./RoundPercentageSlide";
export { FurthestRoundSlide, FurthestRoundSlideBackground} from "./FurthestRoundSlide";
export { SpeaksTeaserSlide, SpeaksTeaserSlideBackground } from "./SpeaksTeaserSlide";
export { SpeakerScoreRankingReveal, SpeakerScoreRankingRevealBackground } from "./SpeakerScoreRankingReveal";
export { AverageSpeakerScoreTeaserSlide, AverageSpeakerScoreTeaserSlideBackground } from "./AverageSpeakerScoreTeaserSlide";
export { OverallSpeaksRankedSlide, OverallSpeaksRankedSlideBackground} from "./OverallSpeaksRankedSlide.jsx";
export { SpeakerScoreProgressTeaserSlide, SpeakerScoreProgressTeaserSlideBackground } from "./SpeakerScoreProgressTeaserSlide";
export { SpeakerScoreProgressSlide, SpeakerScoreProgressSlideBackground } from "./SpeakerScoreProgressSlide";
export { NotEligibleSlide} from "./NotEligibleSlide";
export { FurthestOutroundTeaser, FurthestOutroundTeaserBackground} from "./FurthestOutroundTeaser";
export { RoundsCountSlide, RoundsCountSlideBackground } from "./RoundsCountSlide";
// Slide type to component mapping
export const slideComponents = {
  intro: "IntroSlide",
  stat: "StatSlide",
  themes: "ThemesSlide",
  personality: "PersonalitySlide",
  closing: "ClosingSlide",
  welcome: "WelcomeSlide"
};
