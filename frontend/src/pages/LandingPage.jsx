import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckSquare,
  Flame,
  Sparkles,
  Sun,
} from 'lucide-react';
import { initScrollTriggers } from '../utils/scrollReveal';

const SAMPLE_ROUTINES = [
  { id: 'r1', label: 'Morning walk — 20m', tag: 'Movement' },
  { id: 'r2', label: 'Read 15 pages', tag: 'Reading' },
  { id: 'r3', label: 'Screen-free wind down', tag: 'Calm' },
];

const SAMPLE_MOODS = [
  { name: 'Calm', note: 'Slow morning, tea before emails.' },
  { name: 'Focused', note: 'One priority at a time today.' },
  { name: 'Cozy', note: 'Rain outside, playlist on, steady pace.' },
  { name: 'Energized', note: 'Ready to wrap up the big tasks.' },
];

const LandingPage = ({ stats, habits, notes }) => {
  const pageRef = useRef(null);
  const [checkedIds, setCheckedIds] = useState(['r1']);
  const [selectedMood, setSelectedMood] = useState(SAMPLE_MOODS[0]);

  useEffect(() => {
    return initScrollTriggers(pageRef.current);
  }, []);

  const toggleSample = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div ref={pageRef}>
      <section className="ms-landing-hero">
        <div className="ms-anim">
          <div className="ms-landing-badge">
            <Sparkles size={14} />
            <span>Personal habit &amp; mood board</span>
          </div>

          <h1 className="ms-landing-h1">
            Keep your days <em>calm,</em> colorful, and in rhythm.
          </h1>

          <p className="ms-landing-lead">
            Mind Sync brings your daily routines, focus timer, and quick headspace notes
            together on one quiet pastel board — ready whenever you open it.
          </p>

          <div className="ms-landing-ctas">
            <Link to="/today" className="ms-btn-sage">
              Open Today <ArrowRight size={16} />
            </Link>
            <Link to="/habits" className="ms-btn-soft">
              Build habits
            </Link>
          </div>
        </div>

        <div className="ms-collage-grid ms-anim ms-scroll-float">
          <div className="ms-pin-tile is-matcha">
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--matcha-ink)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Try checking off
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {SAMPLE_ROUTINES.map((item) => {
                const done = checkedIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleSample(item.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '9px',
                      padding: '8px 10px',
                      borderRadius: '11px',
                      border: '1px solid rgba(27,30,36,0.08)',
                      background: done ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.6)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '13px',
                      fontWeight: 600,
                      color: done ? 'var(--ink-secondary)' : 'var(--ink-primary)',
                      textDecoration: done ? 'line-through' : 'none',
                    }}
                  >
                    <span
                      style={{
                        width: '18px',
                        height: '18px',
                        borderRadius: '6px',
                        background: done ? 'var(--matcha-solid)' : '#FFFFFF',
                        border: done ? '1px solid var(--matcha-solid)' : '1.5px solid var(--border-strong)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                        flexShrink: 0,
                      }}
                    >
                      {done && <Check size={11} strokeWidth={3} />}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="ms-pin-tile is-wisteria">
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--wisteria-ink)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Pick a vibe
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
              {SAMPLE_MOODS.map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setSelectedMood(m)}
                  className={`ms-chip ${selectedMood.name === m.name ? 'is-lavender-active' : ''}`}
                  style={{ padding: '4px 10px', fontSize: '12px' }}
                >
                  {m.name}
                </button>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
              &ldquo;{selectedMood.note}&rdquo;
            </p>
          </div>

          <div className="ms-pin-tile is-tangerine">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--tangerine-ink)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Live board
              </span>
              <Flame size={16} color="#C5482B" />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 500, color: 'var(--ink-primary)' }}>
              {habits.length} habits · {notes.length} notes
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
              {stats.longestStreak > 0
                ? `Best streak on board: ${stats.longestStreak}d`
                : 'Ready for your first routine'}
            </p>
          </div>

          <div className="ms-pin-tile is-marigold">
            <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--marigold-ink)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Focus &amp; breathe
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '26px', fontWeight: 500, color: 'var(--ink-primary)' }}>
              15:00 · 4-4-4
            </div>
            <p style={{ margin: '4px 0 0', fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
              Built-in timer and guided breathing reset on your Today board.
            </p>
          </div>
        </div>
      </section>

      <section className="ms-bento-strip" aria-label="Workspace pages">
        <Link to="/today" className="ms-bento-link ms-reveal">
          <div className="ms-bento-icon" style={{ background: 'var(--matcha-bg)', color: 'var(--matcha-ink)' }}>
            <Sun size={18} />
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600 }}>Today</h2>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Daily checklist, focus timer, and breathing reset.
            </p>
          </div>
        </Link>

        <Link to="/habits" className="ms-bento-link ms-reveal">
          <div className="ms-bento-icon" style={{ background: 'var(--tangerine-bg)', color: 'var(--tangerine-ink)' }}>
            <CheckSquare size={18} />
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600 }}>Habits</h2>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Add, edit, search, and track 7-day trails.
            </p>
          </div>
        </Link>

        <Link to="/notes" className="ms-bento-link ms-reveal">
          <div className="ms-bento-icon" style={{ background: 'var(--wisteria-bg)', color: 'var(--wisteria-ink)' }}>
            <BookOpen size={18} />
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600 }}>Notes</h2>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Color-coded pinboard for mood check-ins.
            </p>
          </div>
        </Link>

        <Link to="/progress" className="ms-bento-link ms-reveal">
          <div className="ms-bento-icon" style={{ background: 'var(--sky-bg)', color: 'var(--sky-ink)' }}>
            <BarChart3 size={18} />
          </div>
          <div>
            <h2 style={{ margin: '0 0 4px', fontSize: '16px', fontWeight: 600 }}>Progress</h2>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Category balance, mood mix, and top runs.
            </p>
          </div>
        </Link>
      </section>

      <section className="ms-story-section">
        <div className="ms-story-head ms-reveal">
          <div>
            <h2 className="ms-story-title">Built for small, repeatable days</h2>
            <p className="ms-page-sub">
              Three quiet rooms designed to keep your routine light and easy to return to.
            </p>
          </div>
        </div>

        <div className="ms-story-grid">
          <article className="ms-story-card is-sky ms-reveal">
            <span className="ms-story-num" style={{ color: 'var(--sky-ink)' }}>01 · CUES</span>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 600 }}>
                Pair habits with everyday moments
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Attach a short cue like &ldquo;right after morning tea&rdquo; so habits feel
                natural instead of another item on a long checklist.
              </p>
            </div>
          </article>

          <article className="ms-story-card is-berry ms-reveal">
            <span className="ms-story-num" style={{ color: 'var(--berry-ink)' }}>02 · PINBOARD</span>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 600 }}>
                Sort your thoughts by mood
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Keep calm reflections, quick reminders, and tired-day notes pinned by tone —
                edit or clear them anytime.
              </p>
            </div>
          </article>

          <article className="ms-story-card is-matcha ms-reveal">
            <span className="ms-story-num" style={{ color: 'var(--matcha-ink)' }}>03 · RHYTHM</span>
            <div>
              <h3 style={{ margin: '0 0 6px', fontSize: '18px', fontWeight: 600 }}>
                See steady progress without noise
              </h3>
              <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                Watch 7-day trails fill up across Focus, Health, Reading, Calm, and Movement at
                your own pace.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="ms-closing-banner ms-reveal">
        <div>
          <h2 style={{ margin: '0 0 4px', fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 500 }}>
            Ready to check in for today?
          </h2>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
            Jump straight into your board — add a routine, start a 15-minute focus timer, or pin a note.
          </p>
        </div>

        <div className="ms-hero-actions">
          <Link to="/today" className="ms-btn-lavender">
            Go to Today <ArrowRight size={15} />
          </Link>
          <Link to="/notes" className="ms-btn-soft">
            Open Pinboard
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
