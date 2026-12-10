// Turns GET /api/v1/wrapped/debater into the slide list. A slide is dropped when its data
// is missing, so every Wrapped only shows what it can back up.
import {
  CATEGORIES, DENSE_SLIDE_DURATION, REPLY_MINUTES, SUBSTANTIVE_MINUTES,
} from './constants';
import { bestFinish, tournamentShort } from './utils/format';

const share = (v, scale) => (v == null ? null : v / scale);

function minutesSpoken(speeches) {
  let prelim = 0;
  let elim = 0;
  for (const s of speeches) {
    const m = s.position === 4 ? REPLY_MINUTES : SUBSTANTIVE_MINUTES;
    if (s.round?.is_elimination) elim += m;
    else prelim += m;
  }
  return { prelim, elim, total: prelim + elim, speeches: speeches.length };
}

function categoryFacts(categories) {
  const avgs = categories?.averages;
  if (!avgs || CATEGORIES.some((c) => avgs[c.key]?.value == null)) return null;
  const rows = CATEGORIES.map((c) => {
    const m = avgs[c.key];
    return {
      ...c,
      value: m.value,
      fieldMean: m.field_mean,
      delta: m.delta,
      percentile: m.percentile,
      // how far above the field, as a share of the scale: comparable across /40 and /20
      edge: m.field_mean != null ? (m.value - m.field_mean) / c.scale : share(m.value, c.scale),
    };
  });
  const rank = (r) => (r.percentile != null ? r.percentile : r.edge * 1000);
  const sorted = [...rows].sort((a, b) => rank(b) - rank(a));
  return { rows, strongest: sorted[0], weakest: sorted[sorted.length - 1] };
}

function winLossFacts(byResult) {
  if (!byResult || !byResult.won?.speeches || !byResult.lost?.speeches) return null;
  const rows = CATEGORIES.map((c) => {
    const won = byResult.won.average[c.key];
    const lost = byResult.lost.average[c.key];
    return { ...c, won, lost, jump: won != null && lost != null ? (won - lost) / c.scale : null };
  });
  if (rows.some((r) => r.jump == null)) return null;
  const top = [...rows].sort((a, b) => b.jump - a.jump)[0];
  return { rows, top, wonSpeeches: byResult.won.speeches, lostSpeeches: byResult.lost.speeches };
}

function seatFacts(byPosition) {
  const rows = (byPosition || [])
    .filter((p) => p.speeches > 0 && p.position >= 1 && p.position <= 3)
    .map((p) => {
      const total = CATEGORIES.reduce((s, c) => s + (p.average[c.key] ?? 0), 0);
      const field = CATEGORIES.reduce((s, c) => s + (p.field?.[c.key] ?? 0), 0);
      return { position: p.position, speeches: p.speeches, total, field, delta: total - field };
    });
  if (rows.length < 2) return null;
  const best = [...rows].sort((a, b) => b.delta - a.delta)[0];
  return { rows, best };
}

function growthFacts(byTournament) {
  const rows = (byTournament || []).filter((t) => t.speeches > 0 && CATEGORIES.every((c) => t.average[c.key] != null));
  if (rows.length < 2) return null;
  const first = rows[0];
  const last = rows[rows.length - 1];
  const series = CATEGORIES.map((c) => ({
    ...c,
    points: rows.map((t) => ({ label: tournamentShort(t.tournament), value: t.average[c.key] })),
    first: first.average[c.key],
    last: last.average[c.key],
    rise: (last.average[c.key] - first.average[c.key]) / c.scale,
  }));
  const top = [...series].sort((a, b) => b.rise - a.rise)[0];
  return { series, top, from: tournamentShort(first.tournament), to: tournamentShort(last.tournament) };
}

export function mapDebaterToWrapped(payload) {
  const { page, stats } = payload;
  const firstName = payload.first_name || page.debater.name.split(' ')[0];
  const summary = page.summary;
  const tournamentsOldest = [...page.tournaments].reverse();
  const substantive = page.speeches.filter((s) => s.position >= 1 && s.position <= 3);
  const bestSpeech = substantive.reduce((best, s) => (best == null || s.score > best.score ? s : best), null);
  const finishes = page.tournaments.filter((t) => t.finish).map((t) => ({ tournament: t.tournament, finish: t.finish, bracket: t.bracket }));
  const furthest = bestFinish(finishes.map((f) => f.finish));
  const cats = categoryFacts(page.categories);
  const league = page.league_seasons?.[0];

  const card = {
    name: page.debater.name,
    firstName,
    school: page.institution?.name ?? null,
    rounds: stats.total_rounds,
    tournaments: stats.tournaments_debated,
    average: summary.average.value,
    rank: summary.speaker_rank,
    rankedSpeakers: stats.ranked_speakers,
    furthest,
    breaks: finishes.length,
    winRate: summary.prelim.rate,
    categories: cats?.rows ?? null,
    strongest: cats?.strongest ?? null,
  };

  const slides = [];
  const add = (type, label, data, extra = {}) => slides.push({ id: `${type}-${slides.length}`, type, label, data, ...extra });

  add('welcome', 'Welcome', { firstName, school: card.school, tournaments: stats.tournaments_debated, rounds: stats.total_rounds });
  add('rounds', 'Activity', {
    prelims: stats.prelims_debated,
    elims: stats.elims_debated,
    tournaments: stats.tournaments_debated,
    percentile: stats.activity_percentile,
    field: stats.debaters_total,
  });
  if (page.speeches.length) add('minutes', 'Time on the floor', minutesSpoken(page.speeches));
  if (summary.prelim.wins + summary.prelim.losses > 0) {
    add('win-rate', 'Results', {
      prelim: summary.prelim,
      elim: summary.elim,
      sides: summary.sides,
      percentile: summary.prelim_win_rate?.percentile ?? null,
    });
  }
  add('furthest', 'Out-rounds', { finishes, furthest, tournaments: stats.tournaments_debated }, { duration: DENSE_SLIDE_DURATION });
  if (summary.speaker_rank) {
    add('rank', 'Speaker rank', {
      rank: summary.speaker_rank,
      ranked: stats.ranked_speakers,
      average: summary.average.value,
      fieldMean: summary.average.field_mean,
      percentile: summary.average.percentile,
    });
  }
  const progress = tournamentsOldest.filter((t) => t.average != null);
  if (progress.length >= 2) {
    add('progress', 'Speaker scores', {
      points: progress.map((t) => ({ label: tournamentShort(t.tournament), value: t.average })),
      bestSpeech,
    }, { duration: DENSE_SLIDE_DURATION });
  }
  if (cats) {
    add('scoresheet', 'Your scoresheet', { rows: cats.rows, speeches: page.categories.speeches }, { duration: DENSE_SLIDE_DURATION });
    const best = page.categories.bests?.find((b) => b.category === cats.strongest.key) ?? null;
    add('edge', 'Your edge', { strongest: cats.strongest, weakest: cats.weakest, best });
  }
  const wins = winLossFacts(page.categories?.by_result);
  if (wins) add('wins', 'What wins your rounds', wins, { duration: DENSE_SLIDE_DURATION });
  const seat = seatFacts(page.categories?.by_position);
  if (seat) add('seat', 'Your seat', seat);
  const growth = growthFacts(page.categories?.by_tournament);
  if (growth) add('growth', 'Growth', growth, { duration: DENSE_SLIDE_DURATION });
  if (league && league.points > 0) {
    add('league', 'Schools League', {
      season: league.season,
      school: league.institution.name,
      points: league.points,
      schoolTotal: league.school_total,
      schoolRank: league.school_rank,
      schools: league.schools,
      entries: (page.league || []).filter((e) => e.season === league.season && e.points > 0),
    });
  }
  add('debater-card', 'Your card', card, { hold: true });
  add('closing', 'That’s a wrap', { firstName }, { hold: true });

  return { role: 'debater', userName: firstName, card, slides };
}
