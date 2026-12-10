// The 2026 additions: what your Content, Style and Strategy marks say about you.
import { MeterBar } from '../ui/Charts';
import { fmt1, fmtMark, ordinal, roundLabel, signed, topShare, tournamentShort } from '../utils/format';

const pctNote = (r) =>
  r.percentile != null
    ? `Better than ${Math.round(r.percentile)}% of debaters`
    : r.fieldMean != null
      ? `${signed(r.value - r.fieldMean)} vs the circuit`
      : '';

export function ScoresheetSlide({ slide }) {
  const { rows } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">Judges mark every speech on three things</p>
      <h2 className="headline rise d1" style={{ marginTop: 8 }}>Your scoresheet</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 26, marginTop: 30 }}>
        {rows.map((r, i) => (
          <div key={r.key} className={`cat-row rise d${i + 2}`}>
            <span className="name">{r.label} <span className="small" style={{ fontFamily: 'var(--font-body)', fontWeight: 400 }}>· {r.blurb}</span></span>
            <span className="score">{fmt1(r.value)}<small>/{r.scale}</small></span>
            <div className="bar">
              <MeterBar
                value={r.value}
                max={r.scale}
                mark={r.fieldMean}
                delay={0.5 + i * 0.25}
                label={`${r.label} ${fmt1(r.value)} out of ${r.scale}${r.fieldMean != null ? `, circuit average ${fmt1(r.fieldMean)}` : ''}`}
              />
            </div>
            <span className="note">{pctNote(r)}</span>
          </div>
        ))}
      </div>
      <p className="small s-foot">
        Bars are your prelim average. The white tick is the circuit average. Replies are left out.
      </p>
    </div>
  );
}

export function EdgeSlide({ slide }) {
  const { strongest, weakest, best } = slide.data;
  const sameAsWeakest = strongest.key === weakest.key;
  return (
    <div className="s">
      <p className="eyebrow rise">Your edge is</p>
      <h2 className="headline rise d1" style={{ marginTop: 8, fontSize: 'clamp(48px, 16vw, 64px)' }}>
        <span className="red">{strongest.label}</span>
      </h2>
      <p className="body rise d2" style={{ marginTop: 10 }}>
        {strongest.percentile != null
          ? <>Top <b className="red-ink">{topShare(strongest.percentile)}%</b> of the circuit for {strongest.blurb}.</>
          : <>Your strongest mark against the circuit: {strongest.blurb}.</>}
      </p>
      {best && (
        <div className="tile hot rise d3" style={{ marginTop: 28 }}>
          <span className="t-lab">Your best {strongest.label.toLowerCase()} mark</span>
          <span className="t-num">{fmtMark(best.mark)}<span className="dim" style={{ fontSize: '0.5em' }}>/{best.scale}</span></span>
          <span className="t-lab">{tournamentShort(best.tournament)} · {roundLabel(best.round)}</span>
        </div>
      )}
      {!sameAsWeakest && (
        <div className="s-foot rise d5" style={{ borderTop: '1px solid var(--line)', paddingTop: 16 }}>
          <p className="small" style={{ margin: 0 }}>Next to sharpen</p>
          <p className="body" style={{ marginTop: 4 }}>
            <b style={{ color: 'var(--white)' }}>{weakest.label}</b>, {weakest.blurb}
            {weakest.percentile != null ? <> · {ordinal(weakest.percentile)} percentile</> : null}.
          </p>
        </div>
      )}
    </div>
  );
}

export function WinsSlide({ slide }) {
  const { rows, top, wonSpeeches, lostSpeeches } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">When you win, it’s your</p>
      <h2 className="headline rise d1" style={{ marginTop: 8 }}><span className="red">{top.label}</span> that jumps</h2>
      <p className="body rise d2" style={{ marginTop: 10 }}>
        {fmt1(top.won)} in wins against {fmt1(top.lost)} in losses, out of {top.scale}.
      </p>
      <div className="rise d3" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rows.map((r) => (
          <div key={r.key}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>{r.label}</span>
              <span className="muted">{signed(r.won - r.lost)}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <MeterBar value={r.won} max={r.scale} color={r.key === top.key ? 'var(--red)' : 'var(--white)'} height={10} label={`${r.label} in wins: ${fmt1(r.won)}`} />
              <MeterBar value={r.lost} max={r.scale} color="var(--edge)" height={10} label={`${r.label} in losses: ${fmt1(r.lost)}`} />
            </div>
          </div>
        ))}
      </div>
      <div className="legend s-foot">
        <span><span className="sw" style={{ background: 'var(--red)' }} />Wins ({wonSpeeches})</span>
        <span><span className="sw" style={{ background: 'var(--edge)' }} />Losses ({lostSpeeches})</span>
      </div>
    </div>
  );
}

const SEAT = { 1: '1st speaker', 2: '2nd speaker', 3: '3rd speaker' };

export function SeatSlide({ slide }) {
  const { rows, best } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">You’re at your best as</p>
      <h2 className="headline rise d1" style={{ marginTop: 8, fontSize: 'clamp(44px, 14vw, 56px)' }}>
        <span className="red">{SEAT[best.position]}</span>
      </h2>
      <p className="body rise d2" style={{ marginTop: 10 }}>
        {best.delta >= 0
          ? <>{signed(best.delta)} above other {SEAT[best.position]}s on the circuit.</>
          : <>Closest to the circuit’s {SEAT[best.position]}s.</>}
      </p>
      <div className="stat-rows rise d3" style={{ marginTop: 28 }}>
        {rows.map((r) => (
          <div key={r.position} className="stat-row">
            <span className="k">{SEAT[r.position]} <span className="dim">· {r.speeches}</span></span>
            <span className={`v${r.position === best.position ? ' red' : ''}`}>{fmt1(r.total)}</span>
          </div>
        ))}
      </div>
      <p className="small s-foot">Average of content, style and strategy per seat, prelims only. Grey numbers are speeches.</p>
    </div>
  );
}

function Spark({ points, color }) {
  const W = 120;
  const H = 32;
  const vals = points.map((p) => p.value);
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const x = (i) => 3 + (i * (W - 6)) / Math.max(points.length - 1, 1);
  const y = (v) => 3 + (1 - (v - lo) / (hi - lo || 1)) * (H - 6);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden="true" shapeRendering="crispEdges">
      {points.map((p, i) => (
        <rect key={i} x={x(i) - 3} y={y(p.value) - 3} width="6" height="6" fill={i === points.length - 1 ? color : 'var(--muted)'} />
      ))}
    </svg>
  );
}

export function GrowthSlide({ slide }) {
  const { series, top, from, to } = slide.data;
  const grew = top.rise > 0;
  return (
    <div className="s">
      <p className="eyebrow rise">From {from} to {to}</p>
      <h2 className="headline rise d1" style={{ marginTop: 8 }}>
        {grew ? <>Your <span className="red">{top.label}</span> grew the most</> : 'You held your level'}
      </h2>
      <div className="stat-rows rise d2" style={{ marginTop: 28 }}>
        {series.map((s) => (
          <div key={s.key} className="stat-row" style={{ alignItems: 'center' }}>
            <span className="k" style={{ minWidth: 80 }}>{s.label}</span>
            <Spark points={s.points} color={s.key === top.key ? 'var(--red)' : 'var(--white)'} />
            <span className="v" style={{ fontSize: 18 }}>
              {fmt1(s.first)} → <span className={s.key === top.key ? 'red' : undefined}>{fmt1(s.last)}</span>
            </span>
          </div>
        ))}
      </div>
      <p className="small s-foot">Each square is a tournament, oldest on the left. Content and style are out of 40, strategy out of 20.</p>
    </div>
  );
}

export function LeagueSlide({ slide }) {
  const { season, school, points, schoolTotal, schoolRank, schools, entries } = slide.data;
  const share = schoolTotal > 0 ? Math.round((100 * points) / schoolTotal) : null;
  return (
    <div className="s">
      <p className="eyebrow rise">For {school} you earned</p>
      <div className="hero-num rise d1">
        <span className="big-num">{fmtMark(points)}</span>
        <span className="unit">league pts</span>
      </div>
      <p className="body rise d2" style={{ marginTop: 8 }}>
        {share != null && <>That’s <b className="red-ink">{share}%</b> of the school’s {fmtMark(schoolTotal)}. </>}
        {school} finished {ordinal(schoolRank)} of {schools} in the {season} Schools League.
      </p>
      <div className="stat-rows rise d3" style={{ marginTop: 24 }}>
        {entries.map((e) => (
          <div key={`${e.label}-${e.team_name}`} className="stat-row">
            <span className="k">{e.tournament ? tournamentShort(e.tournament) : e.label}</span>
            <span className="v">+{fmtMark(e.points)}</span>
          </div>
        ))}
      </div>
      <p className="small s-foot">Knockout points from the out-rounds your team reached. Hosting points belong to the school.</p>
    </div>
  );
}
