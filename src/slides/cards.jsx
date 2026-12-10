import { useRef, useState } from 'react';
import { HASHTAG, ORG_NAME, SEASON } from '../constants';
import { PixelLogo } from '../ui/Pixel';
import { FINISH_LABEL, fmt1, ordinal } from '../utils/format';
import { shareCard } from '../utils/shareCard';

function useShare(filename, title, toast) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const run = async (mode) => {
    if (!ref.current || busy) return;
    setBusy(true);
    try {
      const msg = await shareCard(ref.current, { filename, title, mode });
      if (msg) toast(msg);
    } catch (err) {
      console.error(err);
      toast('Couldn’t make the image. Try a screenshot instead.');
    } finally {
      setBusy(false);
    }
  };
  return { ref, busy, run };
}

function CardShell({ cardRef, role, children }) {
  return (
    <div ref={cardRef} className="card">
      <div className="card-head">
        <span className="px">DC Wrapped {SEASON}</span>
        <PixelLogo size={30} circle="var(--white)" slash="var(--red)" />
      </div>
      {children}
      <div className="card-foot"><span>{ORG_NAME} · {role}</span><span>{HASHTAG}</span></div>
    </div>
  );
}

function Actions({ share, replayIndex, actions }) {
  return (
    <div className="s-foot" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card-actions">
        <button type="button" className="cta center" disabled={share.busy} onClick={() => share.run('share')}>Share card</button>
        <button type="button" className="ghost center" disabled={share.busy} onClick={() => share.run('save')}>Save image</button>
      </div>
      <div className="card-links">
        <button type="button" className="link-btn" onClick={() => actions.onJump(replayIndex)}>Replay</button>
        <button type="button" className="link-btn" onClick={actions.onStartQuiz}>Take the personality quiz</button>
      </div>
    </div>
  );
}

export function DebaterCardSlide({ slide, actions }) {
  const c = slide.data;
  const share = useShare(`dc-wrapped-${SEASON}-${c.firstName.toLowerCase()}.png`, `${c.firstName}'s DC Wrapped ${SEASON}`, actions.toast);
  const rows = [
    ['Rounds debated', c.rounds],
    ['Average speaker score', fmt1(c.average)],
    c.rank ? ['Speaker rank', `${ordinal(c.rank)} of ${c.rankedSpeakers}`, true] : null,
    ['Furthest round', c.furthest && c.furthest !== 'broke' ? FINISH_LABEL[c.furthest] : c.breaks ? 'Broke' : '–'],
  ].filter(Boolean);
  return (
    <div className="s" style={{ paddingTop: 12 }}>
      <CardShell cardRef={share.ref} role="Debater">
        <div className="card-body">
          <p className="card-name">{c.name}</p>
          {c.school && <div className="card-sub">{c.school}</div>}
          {c.strongest && <span className="card-tag">Edge: {c.strongest.label}</span>}
          <div className="stat-rows" style={{ marginTop: 8 }}>
            {rows.map(([k, v, hot]) => (
              <div key={k} className="stat-row"><span className="k">{k}</span><span className="v" style={hot ? { color: 'var(--red)' } : undefined}>{v}</span></div>
            ))}
          </div>
          {c.categories && (
            <div className="card-cats" aria-label="Content, style and strategy averages">
              {c.categories.map((r) => (
                <div key={r.key}>
                  <div className="c-lab">{r.label}</div>
                  <div className="c-num">{fmt1(r.value)}<span style={{ fontSize: 11, color: '#55555a' }}>/{r.scale}</span></div>
                  <div className="c-bar"><span style={{ width: `${(100 * r.value) / r.scale}%` }} /></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardShell>
      <Actions share={share} replayIndex={0} actions={actions} />
    </div>
  );
}

export function JudgeCardSlide({ slide, actions }) {
  const c = slide.data;
  const share = useShare(`dc-wrapped-${SEASON}-${c.firstName.toLowerCase()}-judge.png`, `${c.firstName}'s DC Wrapped ${SEASON}`, actions.toast);
  const harshPct = c.sentiment ? Math.round((100 * c.sentiment.harsh) / c.sentiment.total) : null;
  const rows = [
    ['Rounds judged', c.rounds],
    c.chaired ? ['Rounds chaired', c.chaired] : null,
    c.activityRank ? ['Activity rank', `${ordinal(c.activityRank)} of ${c.judges}`, true] : null,
    c.average != null ? ['Average speaker score given', fmt1(c.average)] : null,
    harshPct != null ? ['Harsh calls', `${harshPct}%`] : null,
    c.decider ? ['Your ballots turn on', c.decider.label] : null,
  ].filter(Boolean);
  return (
    <div className="s" style={{ paddingTop: 12 }}>
      <CardShell cardRef={share.ref} role="Adjudicator">
        <div className="card-body">
          <p className="card-name">{c.name}</p>
          <div className="card-sub">{c.tournaments} {c.tournaments === 1 ? 'tournament' : 'tournaments'} · 2026</div>
          {c.percentile != null && <span className="card-tag">Top {Math.max(1, Math.round(100 - c.percentile))}% most active</span>}
          <div className="stat-rows" style={{ marginTop: 8, marginBottom: 8 }}>
            {rows.map(([k, v, hot]) => (
              <div key={k} className="stat-row"><span className="k">{k}</span><span className="v" style={hot ? { color: 'var(--red)' } : undefined}>{v}</span></div>
            ))}
          </div>
        </div>
      </CardShell>
      <Actions share={share} replayIndex={0} actions={actions} />
    </div>
  );
}

export function ClosingSlide({ slide, actions }) {
  const { firstName, judge } = slide.data;
  return (
    <div className="s">
      <PixelLogo size={72} />
      <h2 className="headline rise" style={{ marginTop: 28, fontSize: 'clamp(44px, 14vw, 56px)' }}>That’s a wrap{firstName ? ',' : '.'}<br />{firstName && <span className="red">{firstName}.</span>}</h2>
      <p className="body rise d1" style={{ marginTop: 16 }}>
        {judge
          ? 'Thank you for every ballot, every oral and every early morning. See you on the panel in 2027.'
          : 'Thank you for every speech this season. See you on the circuit in 2027.'}
      </p>
      <div className="s-foot rise d2" style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 4 }}>
        <button type="button" className="cta" onClick={actions.onStartQuiz}>Take the speaker quiz <span aria-hidden="true">▸</span></button>
        <button type="button" className="ghost" onClick={() => actions.onJump(actions.total - 2)}>See my card again <span aria-hidden="true">▸</span></button>
        <button type="button" className="link-btn" style={{ alignSelf: 'flex-start' }} onClick={actions.onHome}>Start over</button>
      </div>
    </div>
  );
}
