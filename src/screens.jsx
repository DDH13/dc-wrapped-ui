// The screens around the slideshow: title, sign-in, not eligible, and errors.
import { useState } from 'react';
import { CONTACT_URL, MIN_ROUNDS, ORG_NAME, SEASON } from './constants';
import { CellGrid } from './ui/Charts';
import { PixelLogo } from './ui/Pixel';

const Arrow = () => <span className="px" style={{ fontSize: 20 }} aria-hidden="true">▸</span>;

function BackLink({ onClick, children = '◂ Back' }) {
  return (
    <button type="button" className="link-btn" style={{ textDecoration: 'none', color: 'var(--muted)', alignSelf: 'flex-start' }} onClick={onClick}>
      {children}
    </button>
  );
}

export function Landing({ onSelectRole, onStartQuiz, onViewSavedResults, hasSavedQuiz, onViewPersonalities }) {
  return (
    <div className="screen">
      <div className="screen-top" style={{ fontSize: 13, color: 'var(--dim)' }}>
        <span style={{ fontWeight: 500, color: 'var(--white)' }}>{ORG_NAME}</span>
        <span>Season {SEASON}</span>
      </div>
      <div style={{ position: 'relative', marginTop: 'clamp(24px, 6vh, 56px)', height: 'clamp(240px, 36vh, 300px)' }}>
        <PixelLogo size={300} className="pop" style={{ position: 'absolute', right: -40, top: 0, width: 'min(300px, 76vw)', height: 'auto' }} />
        <h1 className="px rise d1" style={{ position: 'absolute', left: 0, bottom: 0, margin: 0, fontSize: 'clamp(52px, 17vw, 64px)', lineHeight: 0.95 }}>
          DC<br />Wrapped<br /><span className="red">{SEASON}</span>
        </h1>
      </div>
      <p className="body rise d2" style={{ marginTop: 24, fontSize: 17, maxWidth: 320 }}>
        Your season in rounds, speeches and scores. Pick how you played this year.
      </p>
      <div className="rise d3" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 20 }}>
        <button type="button" className="cta" onClick={() => onSelectRole('debater')}><span>I debated</span><Arrow /></button>
        <button type="button" className="ghost" onClick={() => onSelectRole('judge')}><span>I judged</span><Arrow /></button>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <button type="button" className="link-btn" onClick={hasSavedQuiz ? onViewSavedResults : onStartQuiz}>
            {hasSavedQuiz ? 'My quiz result' : 'Personality quiz'}
          </button>
          <button type="button" className="link-btn" onClick={onViewPersonalities}>All 16 speaker types</button>
        </div>
      </div>
    </div>
  );
}

export function SignIn({ role, email, setEmail, onSubmit, loading, error, onBack, onSwitchRole }) {
  const judge = role === 'judge';
  const [touched, setTouched] = useState(false);
  const invalid = touched && !/^\S+@\S+\.\S+$/.test(email.trim());
  const submit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return;
    onSubmit();
  };
  return (
    <div className="screen">
      <BackLink onClick={onBack} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 'clamp(20px, 5vh, 48px)' }}>
        <PixelLogo size={40} />
        <span className="small">{judge ? 'Adjudicator' : 'Debater'}</span>
      </div>
      <h1 className="headline" style={{ marginTop: 20 }}>{judge ? <>Find your<br />ballots</> : <>Find your<br />season</>}</h1>
      <p className="body" style={{ marginTop: 14, fontSize: 17 }}>
        Use the email you registered with for tournaments this year. We only use it to look up your {SEASON} {judge ? 'judging' : 'rounds'}.
      </p>
      <form onSubmit={submit} noValidate style={{ marginTop: 32 }}>
        <label className="field-label" htmlFor="email">Email</label>
        <input
          id="email"
          className="field"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          aria-invalid={invalid || Boolean(error)}
          aria-describedby="email-help"
          disabled={loading}
        />
        <p id="email-help" className={invalid || error ? 'form-error' : 'hint'} style={{ margin: '10px 0 0' }}>
          {invalid ? 'That doesn’t look like an email address.' : error || 'Same email as your tournament registrations.'}
        </p>
        <button type="submit" className="cta" style={{ width: '100%', marginTop: 22 }} disabled={loading}>
          <span>{loading ? 'Looking you up…' : 'Load my Wrapped'}</span><Arrow />
        </button>
      </form>
      <p className="hint" style={{ marginTop: 'auto', paddingTop: 20 }}>
        {judge ? 'Debated this year? ' : 'Judged this year? '}
        <button type="button" className="link-btn" style={{ padding: 0 }} onClick={onSwitchRole}>
          {judge ? 'See your debater Wrapped' : 'See your judge Wrapped'}
        </button>
      </p>
    </div>
  );
}

/** reason: 'not-found' | 'not-enough-rounds' */
export function NotEligible({ reason, rounds = 0, email, role, onRetry, onHome }) {
  const notFound = reason === 'not-found';
  return (
    <div className="screen">
      <BackLink onClick={onHome} />
      <div style={{ marginTop: 'clamp(24px, 6vh, 56px)' }}><PixelLogo size={56} /></div>
      <h1 className="headline" style={{ marginTop: 24, fontSize: 48, lineHeight: 0.95 }}>
        {notFound ? <>No match<br />found.</> : <>Almost<br />there.</>}
      </h1>
      {notFound ? (
        <p className="body" style={{ marginTop: 16, fontSize: 17 }}>
          We couldn’t find a {role === 'judge' ? 'judge' : 'debater'} registered as <b style={{ color: 'var(--white)', overflowWrap: 'anywhere' }}>{email}</b> this season.
          Check for typos, or try the email you used on your tournament registrations.
        </p>
      ) : (
        <>
          <p className="body" style={{ marginTop: 16, fontSize: 17 }}>
            A Wrapped needs at least <b style={{ color: 'var(--white)' }}>{MIN_ROUNDS} rounds</b>. We found {rounds} this season.
          </p>
          <div style={{ marginTop: 28 }}>
            <CellGrid
              columns={MIN_ROUNDS}
              groups={[{ count: Math.min(rounds, MIN_ROUNDS), color: 'var(--white)' }, { count: Math.max(MIN_ROUNDS - rounds, 0), color: 'var(--line)' }]}
              label={`${rounds} of ${MIN_ROUNDS} rounds`}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }} className="small">
              <span>{rounds} rounds</span><span>{MIN_ROUNDS} to unlock</span>
            </div>
          </div>
        </>
      )}
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 20 }}>
        <button type="button" className="cta" onClick={onRetry}><span>Try another email</span><Arrow /></button>
        <button type="button" className="ghost" onClick={onHome}><span>Back to start</span><Arrow /></button>
        <p className="hint" style={{ margin: '6px 0 0' }}>
          Think rounds are missing? <a href={CONTACT_URL} target="_blank" rel="noreferrer" style={{ color: 'var(--white)' }}>Tell the Council</a> and we’ll check the tab.
        </p>
      </div>
    </div>
  );
}

export function ErrorScreen({ rateLimited, onRetry, onHome }) {
  return (
    <div className="screen">
      <BackLink onClick={onHome} />
      <div style={{ marginTop: 'clamp(24px, 6vh, 56px)' }}><PixelLogo size={56} /></div>
      <h1 className="headline" style={{ marginTop: 24 }}>{rateLimited ? <>Slow down a<br />little.</> : <>Something went<br />wrong.</>}</h1>
      <p className="body" style={{ marginTop: 16, fontSize: 17 }}>
        {rateLimited
          ? 'That’s a lot of lookups in a short time. Wait a few minutes, then try again.'
          : 'We couldn’t reach the tab just now. Your data is fine. Check your connection and try again.'}
      </p>
      <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <button type="button" className="cta" onClick={onRetry}><span>Try again</span><Arrow /></button>
        <button type="button" className="ghost" onClick={onHome}><span>Back to start</span><Arrow /></button>
      </div>
    </div>
  );
}
