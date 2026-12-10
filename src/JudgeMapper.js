// Turns GET /api/v1/wrapped/judge into the slide list. Slides without data are dropped.
import { CATEGORIES, DENSE_SLIDE_DURATION } from './constants';

function favouriteRound(prefs) {
  const entries = Object.entries(prefs || {}).filter(([, n]) => n > 0);
  if (!entries.length) return null;
  entries.sort((a, b) => b[1] - a[1]);
  const [round, count] = entries[0];
  const tied = entries.filter(([, n]) => n === count).length > 1;
  return { round, count, tied, all: entries };
}

function judgeCategories(categories) {
  if (!categories?.categories?.length) return null;
  const byKey = Object.fromEntries(categories.categories.map((c) => [c.category, c]));
  if (CATEGORIES.some((c) => byKey[c.key]?.average?.value == null)) return null;
  const rows = CATEGORIES.map((c) => {
    const f = byKey[c.key];
    return {
      ...c,
      average: f.average.value,
      fieldAverage: f.average.field_mean,
      spread: f.spread.value,
      fieldSpread: f.spread.field_mean,
      decides: f.decides.value,
      fieldDecides: f.decides.field_mean,
    };
  });
  const decider = rows.filter((r) => r.decides != null).sort((a, b) => b.decides - a.decides)[0] ?? null;
  const wider = rows.filter((r) => r.spread != null && r.fieldSpread != null && r.spread > r.fieldSpread);
  return { rows, decider, wider, ballots: categories.ballots };
}

export function mapJudgeToWrapped(payload) {
  const { page, stats } = payload;
  const firstName = payload.first_name || page.judge.name.split(' ')[0];
  const summary = page.summary;
  const considered = stats.speeches_considered;
  const sentiment = considered > 0
    ? {
        harsh: stats.harshness_count,
        even: stats.neutral_count,
        lenient: stats.leniency_count,
        total: considered,
      }
    : null;
  const cats = judgeCategories(page.categories);
  const fav = favouriteRound(stats.round_preferences);
  const dissent = summary.dissent_rate?.value;

  const card = {
    name: page.judge.name,
    firstName,
    rounds: stats.total_judged,
    tournaments: stats.tournaments_judged,
    chaired: summary.chaired,
    average: stats.average_substantive ?? summary.average.value,
    activityRank: stats.activity_rank,
    judges: stats.judges_total,
    percentile: stats.activity_percentile,
    sentiment,
    decider: cats?.decider ?? null,
    dissentRate: dissent ?? null,
  };

  const slides = [];
  const add = (type, label, data, extra = {}) => slides.push({ id: `${type}-${slides.length}`, type, label, data, ...extra });

  add('judge-welcome', 'Welcome', { firstName, rounds: stats.total_judged, tournaments: stats.tournaments_judged });
  add('judge-rounds', 'Rounds judged', {
    prelims: stats.prelims_judged,
    elims: stats.elims_judged,
    total: stats.total_judged,
    tournaments: stats.tournaments_judged,
    chaired: summary.chaired,
  });
  if (stats.activity_rank) {
    add('judge-activity', 'Activity', { rank: stats.activity_rank, judges: stats.judges_total, percentile: stats.activity_percentile });
  }
  if (fav) add('judge-favourite', 'Favourite round', fav);
  if (stats.average_first != null && stats.average_second != null && stats.average_third != null) {
    const field = Object.fromEntries((page.positions || []).map((p) => [p.position, p.field_mean]));
    add('judge-positions', 'How you score', {
      rows: [
        { label: '1st speaker', value: stats.average_first, field: field[1] ?? null },
        { label: '2nd speaker', value: stats.average_second, field: field[2] ?? null },
        { label: '3rd speaker', value: stats.average_third, field: field[3] ?? null },
      ],
      average: card.average,
      fieldAverage: summary.average.field_mean,
    });
  }
  if (sentiment) add('judge-harshness', 'Tough or kind', sentiment, { duration: DENSE_SLIDE_DURATION });
  if (cats) {
    add('judge-categories', 'Your marks', cats, { duration: DENSE_SLIDE_DURATION });
    if (cats.decider) add('judge-decides', 'What decides your ballot', cats, { duration: DENSE_SLIDE_DURATION });
  }
  if (summary.ballots_cast > 0 && dissent != null) {
    add('judge-panel', 'On the panel', {
      ballots: summary.ballots_cast,
      chaired: summary.chaired,
      dissentRate: dissent,
      fieldDissent: summary.dissent_rate.field_mean,
      decisions: page.decisions,
    });
  }
  add('judge-card', 'Your card', card, { hold: true });
  add('closing', 'That’s a wrap', { firstName, judge: true }, { hold: true });

  return { role: 'judge', userName: firstName, card, slides };
}
