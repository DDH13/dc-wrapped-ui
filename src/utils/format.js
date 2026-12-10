export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function ordinal(n) {
  const v = Math.round(n);
  const s = ['th', 'st', 'nd', 'rd'];
  const m = v % 100;
  return `${v}${s[(m - 20) % 10] || s[m] || s[0]}`;
}

/** "Top 8%" from a percentile (share of the field at or below you). */
export function topShare(percentile) {
  return Math.max(1, Math.round(100 - percentile));
}

export const fmt1 = (v) => (v == null ? '–' : Number(v).toFixed(1));
export const fmtMark = (v) => (v == null ? '–' : Number.isInteger(v) ? String(v) : Number(v).toFixed(1));
export const signed = (v, digits = 1) => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(digits)}`;

export const FINISH_ORDER = ['champion', 'finalist', 'semi', 'quarter', 'octo', 'broke'];
export const FINISH_LABEL = {
  champion: 'Champion',
  finalist: 'Grand Final',
  semi: 'Semifinal',
  quarter: 'Quarterfinal',
  octo: 'Octofinal',
  broke: 'Broke',
};

export function bestFinish(finishes) {
  let best = null;
  for (const f of finishes) {
    if (f && (best === null || FINISH_ORDER.indexOf(f) < FINISH_ORDER.indexOf(best))) best = f;
  }
  return best;
}

export const tournamentShort = (t) => t?.abbr || t?.name || '';
export const roundLabel = (r) => r?.name || (r ? `Round ${r.seq}` : '');
