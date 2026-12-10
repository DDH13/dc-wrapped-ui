import champions from '../assets/badges/champions.png';
import finalists from '../assets/badges/finalists.png';
import semifinalists from '../assets/badges/semi-finalists.png';
import quarterfinalists from '../assets/badges/quarter-finalists.png';
import octofinalists from '../assets/badges/octo-finalists.png';

// Badge art for a debater's furthest finish (finish values from the v2 API).
const BADGES = {
  champion: champions,
  finalist: finalists,
  semi: semifinalists,
  quarter: quarterfinalists,
  octo: octofinalists,
};

export const finishBadge = (finish) => BADGES[finish] ?? null;
