import { CellGrid, PercentileStrip, StepChart } from '../ui/Charts';
import { PixelCircle } from '../ui/Pixel';
import { finishBadge } from '../utils/badgeUtils';
import {
  FINISH_LABEL, fmt1, ordinal, plural, roundLabel, signed, topShare, tournamentShort,
} from '../utils/format';

export function WelcomeSlide({ slide }) {
  const { firstName, school, tournaments, rounds } = slide.data;
  return (
    <div className="s" style={{ position: 'relative' }}>
      <PixelCircle r={24} size={300} className="pop d3" style={{ position: 'absolute', right: -110, bottom: -40, opacity: 0.95 }} />
      <p className="eyebrow rise">Your 2026 season is in.</p>
      <h1 className="headline rise d1" style={{ fontSize: 'clamp(44px, 14vw, 56px)', marginTop: 10 }}>
        Ayubowan,<br /><span className="red">{firstName}.</span>
      </h1>
      {school && <p className="body rise d2" style={{ marginTop: 16 }}>{school}</p>}
      <div className="split rise d3" style={{ marginTop: 32, maxWidth: 260, position: 'relative' }}>
        <div><div className="px" style={{ fontSize: 40 }}>{tournaments}</div><div className="small">{tournaments === 1 ? 'tournament' : 'tournaments'}</div></div>
        <div><div className="px" style={{ fontSize: 40 }}>{rounds}</div><div className="small">rounds</div></div>
      </div>
      <p className="body s-foot rise d4" style={{ position: 'relative', maxWidth: 220 }}>
        Here’s what the tab room saw. Tap the right side to move on.
      </p>
    </div>
  );
}

export function RoundsSlide({ slide }) {
  const { prelims, elims, tournaments, percentile, field } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">This season you debated</p>
      <div className="hero-num rise d1">
        <span className="big-num">{prelims + elims}</span>
        <span className="unit">rounds</span>
      </div>
      <div style={{ marginTop: 28 }}>
        <CellGrid
          groups={[{ count: prelims, color: 'var(--white)' }, { count: elims, color: 'var(--red)' }]}
          label={`${prelims} prelims in white and ${elims} out-rounds in red`}
        />
      </div>
      <div className="legend" style={{ marginTop: 12 }}>
        <span><span className="sw" style={{ background: 'var(--white)' }} />{prelims} prelims</span>
        <span><span className="sw" style={{ background: 'var(--red)' }} />{plural(elims, 'out-round')}</span>
        <span style={{ marginLeft: 'auto' }}>{plural(tournaments, 'tournament')}</span>
      </div>
      {percentile != null && (
        <div className="s-foot rise d4" style={{ borderTop: '1px solid var(--line)', paddingTop: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span className="body">More rounds than</span>
            <span className="px red" style={{ fontSize: 32 }}>{Math.round(percentile)}%</span>
          </div>
          <PercentileStrip value={percentile} label={`More active than ${Math.round(percentile)}% of debaters`} />
          <span className="small">of {field} debaters on the 2026 circuit</span>
        </div>
      )}
    </div>
  );
}

export function MinutesSlide({ slide }) {
  const { prelim, elim, total, speeches } = slide.data;
  const hours = Math.floor(total / 60);
  const mins = total % 60;
  return (
    <div className="s">
      <p className="eyebrow rise">At the podium you spoke for</p>
      <div className="hero-num rise d1">
        <span className="big-num">{total}</span>
        <span className="unit">min</span>
      </div>
      <p className="body rise d2" style={{ marginTop: 8 }}>
        That’s {hours > 0 ? `${plural(hours, 'hour')} ${mins ? `${mins} min` : ''}` : `${mins} min`} across {plural(speeches, 'speech', 'speeches')}.
      </p>
      <div style={{ marginTop: 24 }}>
        <CellGrid
          columns={14}
          gap={3}
          groups={[{ count: prelim, color: 'var(--white)' }, { count: elim, color: 'var(--red)' }]}
          label={`${prelim} minutes in prelims, ${elim} in out-rounds`}
        />
      </div>
      <div className="legend s-foot">
        <span><span className="sw" style={{ background: 'var(--white)' }} />{prelim} min in prelims</span>
        {elim > 0 && <span><span className="sw" style={{ background: 'var(--red)' }} />{elim} in out-rounds</span>}
      </div>
      <p className="small" style={{ marginTop: 8 }}>One square is one minute. Substantives count as 7, replies as 4.</p>
    </div>
  );
}

export function WinRateSlide({ slide }) {
  const { prelim, elim, sides, percentile } = slide.data;
  const prop = sides.prop;
  const opp = sides.opp;
  const better = prop.rate != null && opp.rate != null && prop.rate !== opp.rate ? (prop.rate > opp.rate ? 'Proposition' : 'Opposition') : null;
  return (
    <div className="s">
      <p className="eyebrow rise">In prelims you won</p>
      <div className="hero-num rise d1">
        <span className="big-num">{Math.round(prelim.rate)}<span style={{ fontSize: '0.5em' }}>%</span></span>
      </div>
      <p className="body rise d2" style={{ marginTop: 8 }}>
        {prelim.wins} of {prelim.wins + prelim.losses} prelims
        {percentile != null && <>, a better record than <b className="red-ink">{Math.round(percentile)}%</b> of the circuit</>}.
      </p>
      <div className="split rise d3" style={{ marginTop: 28 }}>
        <div className={`tile${prop.rate >= (opp.rate ?? 0) ? ' hot' : ''}`}>
          <span className="t-lab">Proposition</span>
          <span className="t-num">{prop.wins}–{prop.losses}</span>
        </div>
        <div className={`tile${(opp.rate ?? 0) > (prop.rate ?? 0) ? ' hot' : ''}`}>
          <span className="t-lab">Opposition</span>
          <span className="t-num">{opp.wins}–{opp.losses}</span>
        </div>
      </div>
      {better && <p className="small rise d4" style={{ marginTop: 10 }}>You’re stronger on {better}.</p>}
      {elim.wins + elim.losses > 0 && (
        <div className="stat-row s-foot rise d5">
          <span className="k">Out-rounds</span>
          <span className="v">{elim.wins}–{elim.losses}</span>
        </div>
      )}
    </div>
  );
}

const LADDER = ['octo', 'quarter', 'semi', 'finalist', 'champion'];
const LADDER_LABEL = { octo: 'Octo', quarter: 'Quarter', semi: 'Semi', finalist: 'Final', champion: 'Win' };

export function FurthestSlide({ slide }) {
  const { finishes, furthest } = slide.data;
  if (!furthest || furthest === 'broke') {
    const broke = finishes.length;
    return (
      <div className="s">
        <p className="eyebrow rise">Out-rounds</p>
        <h2 className="headline rise d1" style={{ marginTop: 10 }}>
          {broke ? `You broke ${broke === 1 ? 'once' : `${broke} times`}.` : 'No breaks. Yet.'}
        </h2>
        <p className="body rise d2" style={{ marginTop: 16 }}>
          {broke
            ? 'Every break is a seat at the table most teams never get.'
            : 'Breaking is the hardest step on the circuit. Every prelim this year counts towards the next one.'}
        </p>
      </div>
    );
  }
  const reached = LADDER.indexOf(furthest);
  const badge = finishBadge(furthest);
  const at = finishes.filter((f) => f.finish === furthest).map((f) => tournamentShort(f.tournament));
  return (
    <div className="s">
      <p className="eyebrow rise">You went as far as the</p>
      <h2 className="headline rise d1" style={{ marginTop: 8, fontSize: 'clamp(40px, 13vw, 52px)' }}>
        {FINISH_LABEL[furthest]}
      </h2>
      <p className="body rise d2" style={{ marginTop: 8 }}>at {at.join(', ')}</p>
      <div className="stairs" style={{ marginTop: 28, height: 170 }} role="img" aria-label={`Out-round ladder up to the ${FINISH_LABEL[furthest]}`}>
        {LADDER.map((step, i) => (
          <div key={step} className="step">
            <div
              className={`block pop ${i < reached ? 'reached' : i === reached ? 'best' : 'ahead'}`}
              style={{ height: 30 + i * 26, animationDelay: `${0.4 + i * 0.12}s` }}
            />
            <span className="lab">{LADDER_LABEL[step]}</span>
          </div>
        ))}
      </div>
      <div className="s-foot rise d4" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
        {badge && <div className="badge-tile"><img src={badge} alt="" /></div>}
        <div className="stat-rows" style={{ flex: 1 }}>
          {finishes.slice(0, 3).map((f) => (
            <div key={f.tournament.id} className="stat-row" style={{ padding: '6px 0' }}>
              <span className="k" style={{ fontSize: 14 }}>{tournamentShort(f.tournament)}</span>
              <span className="v" style={{ fontSize: 16 }}>{FINISH_LABEL[f.finish]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RankSlide({ slide }) {
  const { rank, ranked, average, fieldMean, percentile } = slide.data;
  const pct = percentile ?? (ranked ? 100 * (1 - (rank - 1) / ranked) : null);
  return (
    <div className="s">
      <p className="eyebrow rise">Across the whole circuit you are the</p>
      <div className="hero-num rise d1">
        <span className="big-num">{ordinal(rank)}</span>
      </div>
      <p className="body rise d2" style={{ marginTop: 8 }}>
        best speaker of {ranked}{pct != null && <> · <b className="red-ink">top {topShare(pct)}%</b></>}
      </p>
      {pct != null && (
        <div className="rise d3" style={{ marginTop: 28 }}>
          <PercentileStrip value={pct} label={`Ranked ${ordinal(rank)} of ${ranked}`} />
          <div className="legend" style={{ marginTop: 8, justifyContent: 'space-between' }}><span>{ordinal(ranked)}</span><span>1st</span></div>
        </div>
      )}
      <div className="stat-rows s-foot rise d4">
        <div className="stat-row"><span className="k">Your average speaker score</span><span className="v">{fmt1(average)}</span></div>
        {fieldMean != null && <div className="stat-row"><span className="k">Circuit average</span><span className="v dim">{fmt1(fieldMean)}</span></div>}
      </div>
    </div>
  );
}

export function ProgressSlide({ slide }) {
  const { points, bestSpeech } = slide.data;
  const change = points[points.length - 1].value - points[0].value;
  return (
    <div className="s">
      <p className="eyebrow rise">From your first tournament to your last</p>
      <div className="hero-num rise d1">
        <span className="big-num" style={{ color: change >= 0 ? 'var(--white)' : 'var(--muted)' }}>{signed(change)}</span>
      </div>
      <p className="body rise d2" style={{ marginTop: 6 }}>
        {change > 0.4 ? 'Your speaker scores climbed all season.' : change < -0.4 ? 'A tougher back half. The scores will follow the work.' : 'Steady all season.'}
      </p>
      <div className="rise d3" style={{ marginTop: 18 }}>
        <StepChart points={points} label={`Average speaker score per tournament: ${points.map((p) => `${p.label} ${p.value}`).join(', ')}`} />
      </div>
      {bestSpeech && (
        <div className="stat-row s-foot rise d4">
          <span className="k">Best speech · {tournamentShort(bestSpeech.tournament)} {roundLabel(bestSpeech.round)}</span>
          <span className="v red">{fmt1(bestSpeech.score)}</span>
        </div>
      )}
    </div>
  );
}
