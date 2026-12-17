import { useEffect, useMemo, useRef } from 'react';
import { CATEGORIES, MOODS } from '../utils/dateTrail';
import ProgressRing from '../components/ProgressRing';
import { initScrollTriggers } from '../utils/scrollReveal';

const CATEGORY_COLORS = {
  Focus: '#6C5CE7',
  Health: '#D9940B',
  Reading: '#E9A825',
  Calm: '#2E86DE',
  Movement: '#F26B4B',
};

const MOOD_COLORS = {
  Calm: '#2E86DE',
  Gentle: '#D9940B',
  Focused: '#6C5CE7',
  Tired: '#E9A825',
  Restless: '#F26B4B',
};

const ProgressPage = ({ habits, notes, stats }) => {
  const pageRef = useRef(null);

  useEffect(() => {
    return initScrollTriggers(pageRef.current);
  }, []);

  const todayPct = stats.totalHabits > 0
    ? Math.round((stats.completedToday / stats.totalHabits) * 100)
    : 0;

  const categoryBreakdown = useMemo(() => {
    return CATEGORIES.map((cat) => {
      const items = habits.filter((h) => (h.category || 'Focus') === cat);
      const doneToday = items.filter((h) => h.completedToday).length;
      const pct = items.length ? Math.round((doneToday / items.length) * 100) : 0;
      return {
        category: cat,
        total: items.length,
        doneToday,
        pct,
        color: CATEGORY_COLORS[cat],
      };
    });
  }, [habits]);

  const moodBreakdown = useMemo(() => {
    const total = notes.length;
    return MOODS.map((m) => {
      const count = notes.filter((n) => (n.mood || 'Calm') === m).length;
      const pct = total ? Math.round((count / total) * 100) : 0;
      return {
        mood: m,
        count,
        pct,
        color: MOOD_COLORS[m],
      };
    });
  }, [notes]);

  const topHabits = useMemo(() => {
    return [...habits]
      .sort((a, b) => (b.bestStreak || 0) - (a.bestStreak || 0))
      .slice(0, 5);
  }, [habits]);

  return (
    <div ref={pageRef}>
      <div className="ms-page-head ms-anim">
        <div>
          <h1 className="ms-page-title">Progress</h1>
          <p className="ms-page-sub">
            Category balance, consistency, and top streaks.
          </p>
        </div>
      </div>

      <section className="ms-hero-card ms-anim">
        <div className="ms-rings-row">
          <ProgressRing
            value={todayPct}
            size={80}
            strokeWidth={7}
            color="#D9940B"
            trackColor="#FFF0B8"
            label="Completed today"
          />
          <ProgressRing
            value={stats.weeklyRate}
            size={80}
            strokeWidth={7}
            color="#6C5CE7"
            trackColor="#EAE4FF"
            label="7-day consistency"
          />
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>Best recorded streak</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '28px', fontWeight: 500, color: 'var(--peach-ink)' }}>
            {stats.longestStreak}d
          </div>
        </div>
      </section>

      <section className="ms-metrics-grid" aria-label="Overall progress">
        <div className="ms-metric-card is-sage ms-anim">
          <div className="ms-metric-label">Total habits</div>
          <div className="ms-metric-value">{stats.totalHabits}</div>
        </div>
        <div className="ms-metric-card is-lavender ms-anim">
          <div className="ms-metric-label">Saved notes</div>
          <div className="ms-metric-value">{notes.length}</div>
        </div>
        <div className="ms-metric-card is-peach ms-anim">
          <div className="ms-metric-label">Active streaks</div>
          <div className="ms-metric-value">{stats.activeStreaks}</div>
        </div>
        <div className="ms-metric-card is-sky ms-anim">
          <div className="ms-metric-label">Done today</div>
          <div className="ms-metric-value">{stats.completedToday}</div>
        </div>
      </section>

      <div className="ms-two-col">
        <div>
          <section className="ms-card ms-reveal">
            <div className="ms-card-head">
              <h2 className="ms-card-title">Category breakdown</h2>
            </div>

            {categoryBreakdown.map((row) => (
              <div key={row.category} className="ms-bar-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px' }}>
                  <span style={{ fontWeight: 600 }}>{row.category}</span>
                  <span style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                    {row.doneToday}/{row.total} done
                  </span>
                </div>
                <div className="ms-bar-track">
                  <div
                    className="ms-bar-fill"
                    data-width={`${row.pct}%`}
                    style={{
                      width: `${row.pct}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </section>

          <section className="ms-card ms-reveal">
            <div className="ms-card-head">
              <h2 className="ms-card-title">Mood balance</h2>
            </div>

            {moodBreakdown.map((row) => (
              <div key={row.mood} className="ms-bar-row">
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px' }}>
                  <span style={{ fontWeight: 600 }}>{row.mood}</span>
                  <span style={{ color: 'var(--ink-secondary)', fontFamily: 'var(--font-mono)', fontSize: '12.5px' }}>
                    {row.count} {row.count === 1 ? 'note' : 'notes'}
                  </span>
                </div>
                <div className="ms-bar-track">
                  <div
                    className="ms-bar-fill"
                    data-width={`${row.pct}%`}
                    style={{
                      width: `${row.pct}%`,
                      backgroundColor: row.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </section>
        </div>

        <section className="ms-card ms-reveal">
          <div className="ms-card-head">
            <h2 className="ms-card-title">Longest runs</h2>
          </div>

          {topHabits.length === 0 ? (
            <div className="ms-empty">
              <p style={{ margin: 0, fontSize: '13.5px' }}>
                Add habits to start building streak history.
              </p>
            </div>
          ) : (
            <div className="ms-stack">
              {topHabits.map((habit, index) => (
                <div key={habit.id} className="ms-habit-item">
                  <div className="ms-habit-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
                      <span className="ms-rank-badge">#{index + 1}</span>
                      <div>
                        <p className="ms-habit-title">{habit.title}</p>
                        <div className="ms-habit-meta">
                          <span className={`ms-badge ms-badge-${habit.category || 'Focus'}`}>
                            {habit.category || 'Focus'}
                          </span>
                          <span>Current: {habit.streak}d</span>
                        </div>
                      </div>
                    </div>
                    <span className={`ms-streak-pill ${habit.bestStreak === 0 ? 'is-zero' : ''}`}>
                      Best {habit.bestStreak}d
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProgressPage;
