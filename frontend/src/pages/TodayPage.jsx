import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Flame, Plus } from 'lucide-react';
import ProgressRing from '../components/ProgressRing';
import FocusTimer from '../components/FocusTimer';
import BreathingReset from '../components/BreathingReset';
import { initScrollTriggers } from '../utils/scrollReveal';

const TodayPage = ({ habits, notes, stats, onToggleHabit }) => {
  const pageRef = useRef(null);

  useEffect(() => {
    return initScrollTriggers(pageRef.current);
  }, []);

  const recentNotes = notes.slice(0, 3);
  const todayPct = stats.totalHabits > 0
    ? Math.round((stats.completedToday / stats.totalHabits) * 100)
    : 0;

  return (
    <div ref={pageRef}>
      <section className="ms-hero-card ms-anim">
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <ProgressRing
            value={todayPct}
            size={84}
            strokeWidth={8}
            color="#D9940B"
            trackColor="#FFF0B8"
          />
          <div>
            <h1 className="ms-page-title" style={{ marginBottom: '4px' }}>Today</h1>
            <p className="ms-page-sub">
              {stats.totalHabits === 0
                ? 'Start with one small routine to build momentum.'
                : `${stats.completedToday} of ${stats.totalHabits} routines completed so far.`}
            </p>
          </div>
        </div>

        <div className="ms-hero-actions">
          <Link to="/habits" className="ms-btn-sage">
            <Plus size={15} /> Add habit
          </Link>
          <Link to="/notes" className="ms-btn-soft">
            Write a note
          </Link>
        </div>
      </section>

      <section className="ms-metrics-grid" aria-label="Summary metrics">
        <div className="ms-metric-card is-sage ms-anim">
          <div className="ms-metric-label">Done today</div>
          <div className="ms-metric-value">
            {stats.completedToday}/{stats.totalHabits}
          </div>
        </div>
        <div className="ms-metric-card is-lavender ms-anim">
          <div className="ms-metric-label">Active streaks</div>
          <div className="ms-metric-value">{stats.activeStreaks}</div>
        </div>
        <div className="ms-metric-card is-peach ms-anim">
          <div className="ms-metric-label">Best streak</div>
          <div className="ms-metric-value">{stats.longestStreak}d</div>
        </div>
        <div className="ms-metric-card is-sky ms-anim">
          <div className="ms-metric-label">7-day consistency</div>
          <div className="ms-metric-value">{stats.weeklyRate}%</div>
        </div>
      </section>

      <div className="ms-two-col">
        <section className="ms-card ms-reveal">
          <div className="ms-card-head">
            <h2 className="ms-card-title">Daily checklist</h2>
            <Link to="/habits" className="ms-link-inline">
              Manage habits <ArrowRight size={14} />
            </Link>
          </div>

          {habits.length === 0 ? (
            <div className="ms-empty">
              <p style={{ margin: '0 0 8px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                Your checklist is empty.
              </p>
              <Link to="/habits" className="ms-link-inline">
                Add your first habit <ArrowRight size={14} />
              </Link>
            </div>
          ) : (
            <div className="ms-stack">
              {habits.slice(0, 6).map((habit) => (
                <div
                  key={habit.id}
                  className={`ms-habit-item ${habit.completedToday ? 'is-done' : ''}`}
                >
                  <div className="ms-habit-row">
                    <div className="ms-habit-left">
                      <button
                        type="button"
                        className={`ms-check ${habit.completedToday ? 'is-checked' : ''}`}
                        onClick={() => onToggleHabit(habit.id)}
                        aria-label={`Toggle ${habit.title}`}
                      >
                        {habit.completedToday && <Check size={14} strokeWidth={2.6} />}
                      </button>
                      <div>
                        <p className="ms-habit-title">{habit.title}</p>
                        <div className="ms-habit-meta">
                          <span className={`ms-badge ms-badge-${habit.category || 'Focus'}`}>
                            {habit.category || 'Focus'}
                          </span>
                          {habit.note && <span>{habit.note}</span>}
                        </div>
                      </div>
                    </div>

                    <span className={`ms-streak-pill ${habit.streak === 0 ? 'is-zero' : ''}`}>
                      {habit.streak > 0 && <Flame size={12} />}
                      {habit.streak}d
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div>
          <FocusTimer />
          <BreathingReset />

          <section className="ms-card ms-reveal">
            <div className="ms-card-head">
              <h2 className="ms-card-title">Recent notes</h2>
              <Link to="/notes" className="ms-link-inline">
                Open notes <ArrowRight size={14} />
              </Link>
            </div>

            {recentNotes.length === 0 ? (
              <div className="ms-empty">
                <p style={{ margin: '0 0 8px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                  No notes written yet.
                </p>
                <Link to="/notes" className="ms-link-inline">
                  Write a note <ArrowRight size={14} />
                </Link>
              </div>
            ) : (
              <div className="ms-stack">
                {recentNotes.map((item) => {
                  const moodName = item.mood || 'Calm';
                  return (
                    <article key={item.id} className={`ms-note-card mood-${moodName}`}>
                      <div className="ms-note-head">
                        <span className={`ms-mood-tag mood-${moodName}`}>{moodName}</span>
                      </div>
                      {item.title && <h3 className="ms-note-title">{item.title}</h3>}
                      <p className="ms-note-body">{item.content}</p>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default TodayPage;
