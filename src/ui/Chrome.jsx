import { PixelLogo } from './Pixel';

/** Story progress: one button per slide; the current one fills over the slide's duration. */
export function ProgressSegments({ count, current, paused, held, onJump }) {
  return (
    <ol className={`progress${paused ? ' paused' : ''}`} aria-label="Slides">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <button
            type="button"
            className={i < current ? 'done' : i === current ? `current${held ? ' held' : ''}` : undefined}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === current ? 'step' : undefined}
            onClick={() => onJump(i)}
          />
        </li>
      ))}
    </ol>
  );
}

export function SlideMeta({ label, index, total, onHome }) {
  return (
    <div className="slide-meta">
      <button type="button" className="home-btn" onClick={onHome} aria-label="Back to the start">
        <PixelLogo size={20} />
      </button>
      <span>{label}</span>
      <span className="count">
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
    </div>
  );
}

export function NavBar({ onPrev, onNext, paused, onTogglePause, atStart, atEnd, held }) {
  return (
    <div className="navbar">
      <button type="button" className="nav-btn" onClick={onPrev} disabled={atStart} aria-label="Previous slide">◂</button>
      {held ? (
        <span className="kbd-hint">← → to move</span>
      ) : (
        <button type="button" className="nav-btn text" onClick={onTogglePause} aria-pressed={paused}>
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
      <button type="button" className="nav-btn" onClick={onNext} disabled={atEnd} aria-label="Next slide">▸</button>
    </div>
  );
}
