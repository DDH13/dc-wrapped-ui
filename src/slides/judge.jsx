import { CellGrid, MeterBar, PercentileStrip } from '../ui/Charts';
import { PixelCircle } from '../ui/Pixel';
import { fmt1, ordinal, plural, signed, topShare } from '../utils/format';

export function JudgeWelcomeSlide({ slide }) {
  const { firstName, rounds, tournaments } = slide.data;
  return (
    <div className="s" style={{ position: 'relative' }}>
      <PixelCircle r={24} size={300} className="pop d3" style={{ position: 'absolute', right: -110, bottom: -40 }} />
      <p className="eyebrow rise">Adjudicator · 2026 season</p>
      <h1 className="headline rise d1" style={{ fontSize: 'clamp(44px, 14vw, 56px)', marginTop: 10 }}>
        Ayubowan,<br /><span className="red">{firstName}.</span>
      </h1>
      <p className="body rise d2" style={{ marginTop: 16, maxWidth: 260 }}>
        {plural(rounds, 'round')} across {plural(tournaments, 'tournament')}. Here’s how you judged them.
      </p>
    </div>
  );
}

export function JudgeRoundsSlide({ slide }) {
  const { prelims, elims, total, tournaments, chaired } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">This season you judged</p>
      <div className="hero-num rise d1">
        <span className="big-num">{total}</span>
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
      </div>
      <div className="stat-rows s-foot rise d4">
        <div className="stat-row"><span className="k">Tournaments</span><span className="v">{tournaments}</span></div>
        {chaired > 0 && <div className="stat-row"><span className="k">Rounds you chaired</span><span className="v red">{chaired}</span></div>}
      </div>
    </div>
  );
}

export function JudgeActivitySlide({ slide }) {
  const { rank, judges, percentile } = slide.data;
  const pct = percentile ?? 100 * (1 - (rank - 1) / judges);
  return (
    <div className="s">
      <p className="eyebrow rise">Of {judges} adjudicators, you were the</p>
      <div className="hero-num rise d1"><span className="big-num">{ordinal(rank)}</span></div>
      <p className="body rise d2" style={{ marginTop: 8 }}>most active this season · <b className="red-ink">top {topShare(pct)}%</b></p>
      <div className="rise d3" style={{ marginTop: 28 }}>
        <PercentileStrip value={pct} label={`More active than ${Math.round(pct)}% of adjudicators`} />
      </div>
      <p className="body s-foot rise d4">
        {pct >= 90 ? 'Tournaments run on judges like you. Thank you.' : pct >= 60 ? 'A regular on the circuit. Thank you for showing up.' : 'Every round needs a panel. Thanks for being on it.'}
      </p>
    </div>
  );
}

export function JudgeFavouriteSlide({ slide }) {
  const { round, count, tied, all } = slide.data;
  const top = all.slice(0, 5);
  const max = top[0][1];
  return (
    <div className="s">
      <p className="eyebrow rise">{tied ? 'One of your most judged rounds' : 'Your most judged round'}</p>
      <h2 className="headline rise d1" style={{ marginTop: 8, fontSize: 'clamp(44px, 14vw, 56px)' }}><span className="red">{round}</span></h2>
      <p className="body rise d2" style={{ marginTop: 8 }}>You judged it {count === 1 ? 'once' : `${count} times`}.</p>
      <div className="rise d3" style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 12 }}>
        {top.map(([name, n], i) => (
          <div key={name}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
              <span>{name}</span><span className="muted">{n}</span>
            </div>
            <MeterBar value={n} max={max} height={10} color={i === 0 ? 'var(--red)' : 'var(--white)'} label={`${name}: ${n}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function JudgePositionsSlide({ slide }) {
  const { rows, average, fieldAverage } = slide.data;
  const lo = 70;
  const hi = 80;
  return (
    <div className="s">
      <p className="eyebrow rise">Your average speaker score</p>
      <div className="hero-num rise d1"><span className="big-num">{fmt1(average)}</span></div>
      {fieldAverage != null && (
        <p className="body rise d2" style={{ marginTop: 8 }}>
          {Math.abs(average - fieldAverage) < 0.15 ? 'Right on the circuit average.' : <>{signed(average - fieldAverage)} against the circuit average of {fmt1(fieldAverage)}.</>}
        </p>
      )}
      <div className="rise d3" style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
        {rows.map((r) => (
          <div key={r.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 15 }}>{r.label}</span>
              <span className="px" style={{ fontSize: 20 }}>{fmt1(r.value)}</span>
            </div>
            <MeterBar
              value={r.value - lo}
              max={hi - lo}
              mark={r.field != null ? r.field - lo : null}
              height={10}
              label={`${r.label}: ${fmt1(r.value)}${r.field != null ? `, circuit ${fmt1(r.field)}` : ''}`}
            />
          </div>
        ))}
      </div>
      <p className="small s-foot">Bars run from 70 to 80. The white tick is what other judges give that seat.</p>
    </div>
  );
}

export function JudgeHarshnessSlide({ slide }) {
  const { harsh, even, lenient, total } = slide.data;
  const pct = (n) => Math.round((100 * n) / total);
  const lead = harsh >= lenient * 1.5 && harsh > even * 0.5 ? 'Tough but fair' : lenient >= harsh * 1.5 && lenient > even * 0.5 ? 'Generous with marks' : 'Right down the middle';
  const rows = [
    { key: 'harsh', label: 'Harsh', n: harsh, color: 'var(--red)', def: 'At least half a point below what other judges give that speaker' },
    { key: 'even', label: 'On par', n: even, color: 'var(--white)', def: 'Within half a point either way' },
    { key: 'lenient', label: 'Lenient', n: lenient, color: 'var(--edge)', def: 'At least half a point above' },
  ];
  return (
    <div className="s">
      <p className="eyebrow rise">Compared with every other judge who saw the same speakers</p>
      <h2 className="headline rise d1" style={{ marginTop: 10 }}>{lead}</h2>
      <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {rows.map((r, i) => (
          <div key={r.key} className={`rise d${i + 2}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 6 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>{r.label}</span>
              <span className="px" style={{ fontSize: 22 }}>{pct(r.n)}%</span>
            </div>
            <MeterBar value={r.n} max={total} color={r.color} height={12} label={`${r.label}: ${r.n} of ${total} speeches`} />
            <p className="small" style={{ margin: '6px 0 0' }}>{r.def}</p>
          </div>
        ))}
      </div>
      <p className="small s-foot">Based on {total} substantive speeches where the speaker had at least five marks from other judges.</p>
    </div>
  );
}

export function JudgeCategoriesSlide({ slide }) {
  const { rows, wider } = slide.data;
  return (
    <div className="s">
      <p className="eyebrow rise">How you mark each part of a speech</p>
      <h2 className="headline rise d1" style={{ marginTop: 8 }}>Your marks</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 28 }}>
        {rows.map((r, i) => (
          <div key={r.key} className={`cat-row rise d${i + 2}`}>
            <span className="name">{r.label}</span>
            <span className="score">{fmt1(r.average)}<small>/{r.scale}</small></span>
            <div className="bar">
              <MeterBar value={r.average} max={r.scale} mark={r.fieldAverage} delay={0.5 + i * 0.25} label={`${r.label}: you give ${fmt1(r.average)}, judges give ${fmt1(r.fieldAverage)}`} />
            </div>
            {r.fieldAverage != null && <span className="note">{signed(r.average - r.fieldAverage)} vs other judges</span>}
          </div>
        ))}
      </div>
      {wider.length > 0 && (
        <p className="body s-foot rise d5">
          You use more of the scale than most judges in <b style={{ color: 'var(--white)' }}>{wider.map((w) => w.label.toLowerCase()).join(' and ')}</b>: your marks spread further apart.
        </p>
      )}
    </div>
  );
}

export function JudgeDecidesSlide({ slide }) {
  const { rows, decider } = slide.data;
  const max = Math.max(...rows.map((r) => Math.max(r.decides ?? 0, r.fieldDecides ?? 0))) * 1.15 || 1;
  return (
    <div className="s">
      <p className="eyebrow rise">On your ballots, the winning team pulls ahead on</p>
      <h2 className="headline rise d1" style={{ marginTop: 8, fontSize: 'clamp(48px, 16vw, 64px)' }}><span className="red">{decider.label}</span></h2>
      <p className="body rise d2" style={{ marginTop: 10 }}>
        Winners beat losers by {fmt1(decider.decides)}% of the {decider.label.toLowerCase()} scale
        {decider.fieldDecides != null && <>, against {fmt1(decider.fieldDecides)}% for other judges</>}.
      </p>
      <div className="rise d3" style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {rows.map((r) => (
          <div key={r.key}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6 }}>
              <span style={{ fontWeight: 600 }}>{r.label}</span><span className="muted">{fmt1(r.decides)}%</span>
            </div>
            <MeterBar value={r.decides ?? 0} max={max} mark={r.fieldDecides} height={10} color={r.key === decider.key ? 'var(--red)' : 'var(--white)'} label={`${r.label} gap ${fmt1(r.decides)}%`} />
          </div>
        ))}
      </div>
      <p className="small s-foot">Gap between the winning and losing team’s marks, as a share of each scale. White ticks are other judges.</p>
    </div>
  );
}

export function JudgePanelSlide({ slide }) {
  const { ballots, chaired, dissentRate, fieldDissent, decisions } = slide.data;
  const lead = dissentRate === 0 ? 'Always with the majority' : fieldDissent != null && dissentRate < fieldDissent ? 'In step with the panel' : 'Not afraid to dissent';
  return (
    <div className="s">
      <p className="eyebrow rise">On the panel</p>
      <h2 className="headline rise d1" style={{ marginTop: 8 }}>{lead}</h2>
      <div className="split rise d2" style={{ marginTop: 28 }}>
        <div className="tile"><span className="t-num">{ballots}</span><span className="t-lab">ballots cast</span></div>
        <div className="tile hot"><span className="t-num">{Math.round(dissentRate)}%</span><span className="t-lab">in the minority</span></div>
      </div>
      <div className="stat-rows rise d3" style={{ marginTop: 20 }}>
        {fieldDissent != null && <div className="stat-row"><span className="k">Circuit dissent rate</span><span className="v dim">{Math.round(fieldDissent)}%</span></div>}
        {chaired > 0 && <div className="stat-row"><span className="k">Rounds chaired</span><span className="v">{chaired}</span></div>}
        {decisions && <div className="stat-row"><span className="k">Your votes, Prop – Opp</span><span className="v">{decisions.prop_votes}–{decisions.opp_votes}</span></div>}
      </div>
    </div>
  );
}
