import { ClosingSlide, DebaterCardSlide, JudgeCardSlide } from './cards';
import {
  FurthestSlide, MinutesSlide, ProgressSlide, RankSlide, RoundsSlide, WelcomeSlide, WinRateSlide,
} from './debater';
import {
  EdgeSlide, GrowthSlide, LeagueSlide, ScoresheetSlide, SeatSlide, WinsSlide,
} from './insights';
import {
  JudgeActivitySlide, JudgeCategoriesSlide, JudgeDecidesSlide, JudgeFavouriteSlide, JudgeHarshnessSlide,
  JudgePanelSlide, JudgePositionsSlide, JudgeRoundsSlide, JudgeWelcomeSlide,
} from './judge';

// Slide type (from the mappers) -> component. `grid` puts the faint grid behind the slide.
export const SLIDES = {
  welcome: { Component: WelcomeSlide, grid: true },
  rounds: { Component: RoundsSlide },
  minutes: { Component: MinutesSlide },
  'win-rate': { Component: WinRateSlide },
  furthest: { Component: FurthestSlide },
  rank: { Component: RankSlide },
  progress: { Component: ProgressSlide },
  scoresheet: { Component: ScoresheetSlide },
  edge: { Component: EdgeSlide, grid: true },
  wins: { Component: WinsSlide },
  seat: { Component: SeatSlide },
  growth: { Component: GrowthSlide },
  league: { Component: LeagueSlide },
  'debater-card': { Component: DebaterCardSlide },
  closing: { Component: ClosingSlide, grid: true },
  'judge-welcome': { Component: JudgeWelcomeSlide, grid: true },
  'judge-rounds': { Component: JudgeRoundsSlide },
  'judge-activity': { Component: JudgeActivitySlide },
  'judge-favourite': { Component: JudgeFavouriteSlide },
  'judge-positions': { Component: JudgePositionsSlide },
  'judge-harshness': { Component: JudgeHarshnessSlide },
  'judge-categories': { Component: JudgeCategoriesSlide },
  'judge-decides': { Component: JudgeDecidesSlide, grid: true },
  'judge-panel': { Component: JudgePanelSlide },
  'judge-card': { Component: JudgeCardSlide },
};
