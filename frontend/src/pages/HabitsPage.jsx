import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Flame, Pencil, Plus, Save, Search, Trash2, X } from 'lucide-react';
import { CATEGORIES, getLastSevenDayKeys } from '../utils/dateTrail';
import { initScrollTriggers } from '../utils/scrollReveal';

const STARTER_SUGGESTIONS = [
  { title: 'Morning walk for 20 mins', category: 'Movement', note: 'Right after tea' },
  { title: 'Read 15 pages', category: 'Reading', note: 'Before sleep' },
  { title: 'Drink 2L water', category: 'Health', note: 'Keep bottle on desk' },
  { title: '10 mins quiet breathing', category: 'Calm', note: 'Mid-afternoon reset' },
];

const HabitsPage = ({
  habits,
  onCreateHabit,
  onUpdateHabit,
  onToggleHabit,
  onDeleteHabit,
}) => {
  const pageRef = useRef(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Focus');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Focus');
  const [editNote, setEditNote] = useState('');

  const [sevenDayKeys] = useState(() => getLastSevenDayKeys());

  useEffect(() => {
    return initScrollTriggers(pageRef.current);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    const ok = await onCreateHabit({ title, category, note });
    setSubmitting(false);
    if (ok) {
      setTitle('');
      setNote('');
    }
  };

  const handleQuickCreate = async (item) => {
    setSubmitting(true);
    await onCreateHabit(item);
    setSubmitting(false);
  };

  const startEdit = (habit) => {
    setEditingId(habit.id);
    setEditTitle(habit.title);
    setEditCategory(habit.category || 'Focus');
    setEditNote(habit.note || '');
  };

  const handleSaveEdit = async (id) => {
    if (!editTitle.trim()) return;
    const ok = await onUpdateHabit(id, {
      title: editTitle,
      category: editCategory,
      note: editNote,
    });
    if (ok) {
      setEditingId(null);
    }
  };

  const categoryCounts = useMemo(() => {
    const counts = { All: habits.length };
    for (const cat of CATEGORIES) {
      counts[cat] = 0;
    }
    for (const h of habits) {
      const c = h.category || 'Focus';
      counts[c] = (counts[c] || 0) + 1;
    }
    return counts;
  }, [habits]);

  const filteredHabits = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return habits.filter((h) => {
      const matchesCategory = activeFilter === 'All' || h.category === activeFilter;
      const matchesSearch =
        !q ||
        h.title.toLowerCase().includes(q) ||
        (h.note || '').toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [habits, activeFilter, searchQuery]);

  return (
    <div ref={pageRef}>
      <div className="ms-page-head ms-anim">
        <div>
          <h1 className="ms-page-title">Habits</h1>
          <p className="ms-page-sub">
            Create, edit, filter, and check off your recurring routines.
          </p>
        </div>
      </div>

      <form className="ms-card ms-anim" onSubmit={handleSubmit}>
        <div className="ms-form-row">
          <input
            className="ms-input"
            type="text"
            placeholder="Add a habit — e.g. Read 15 pages before sleep"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={160}
          />
          <button
            className="ms-btn-sage"
            type="submit"
            disabled={submitting || !title.trim()}
          >
            <Plus size={16} />
            {submitting ? 'Adding...' : 'Add habit'}
          </button>
        </div>

        <div className="ms-form-subrow">
          <select
            className="ms-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Habit category"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            className="ms-input"
            type="text"
            placeholder="Optional cue (e.g. right after morning tea)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            maxLength={240}
            style={{ flex: 1, minWidth: '200px' }}
          />
        </div>
      </form>

      <div className="ms-toolbar ms-anim">
        <div className="ms-chips" role="tablist" aria-label="Filter by category">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`ms-chip ${activeFilter === cat ? 'is-sage-active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              <span>{cat}</span>
              <span style={{ opacity: 0.65, fontFamily: 'var(--font-mono)', fontSize: '11.5px' }}>
                {categoryCounts[cat] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: '210px' }}>
          <Search
            size={14}
            style={{
              position: 'absolute',
              left: '11px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--ink-muted)',
            }}
          />
          <input
            className="ms-input"
            type="text"
            placeholder="Search habits..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              paddingLeft: '32px',
              paddingTop: '8px',
              paddingBottom: '8px',
              fontSize: '13.5px',
            }}
          />
        </div>
      </div>

      {filteredHabits.length === 0 ? (
        <div className="ms-empty ms-reveal">
          <p style={{ margin: '0 0 6px', fontWeight: 600, color: 'var(--ink-primary)' }}>
            {habits.length === 0 ? 'No habits added yet.' : 'No habits match your filter.'}
          </p>
          <p style={{ margin: '0 0 14px', fontSize: '13.5px' }}>
            {habits.length === 0
              ? 'Type one above or click a starter routine to add it right away:'
              : 'Try selecting a different category or clearing the search box.'}
          </p>

          {habits.length === 0 && (
            <div className="ms-chips" style={{ justifyContent: 'center' }}>
              {STARTER_SUGGESTIONS.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className="ms-chip"
                  disabled={submitting}
                  onClick={() => handleQuickCreate(item)}
                >
                  + {item.title}
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="ms-stack">
          {filteredHabits.map((habit) => {
            const recentSet = new Set(habit.recentDates || []);
            const isEditing = editingId === habit.id;

            return (
              <article
                key={habit.id}
                className={`ms-habit-item ${habit.completedToday ? 'is-done' : ''}`}
              >
                <div className="ms-habit-row">
                  <div className="ms-habit-left">
                    <button
                      type="button"
                      className={`ms-check ${habit.completedToday ? 'is-checked' : ''}`}
                      onClick={() => onToggleHabit(habit.id)}
                      aria-label={
                        habit.completedToday
                          ? `Undo ${habit.title}`
                          : `Complete ${habit.title}`
                      }
                    >
                      {habit.completedToday && <Check size={14} strokeWidth={2.7} />}
                    </button>

                    <div>
                      <h3 className="ms-habit-title">{habit.title}</h3>
                      <div className="ms-habit-meta">
                        <span className={`ms-badge ms-badge-${habit.category || 'Focus'}`}>
                          {habit.category || 'Focus'}
                        </span>
                        {habit.note && <span>{habit.note}</span>}
                        {habit.bestStreak > 0 && (
                          <span style={{ color: 'var(--ink-muted)' }}>
                            Best: {habit.bestStreak}d
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="ms-habit-right">
                    <div className="ms-trail" title="7-day rhythm">
                      {sevenDayKeys.map((key) => (
                        <span
                          key={key}
                          className={`ms-trail-dot ${recentSet.has(key) ? 'is-filled' : ''}`}
                        />
                      ))}
                    </div>

                    <span className={`ms-streak-pill ${habit.streak === 0 ? 'is-zero' : ''}`}>
                      {habit.streak > 0 && <Flame size={12} />}
                      {habit.streak}d
                    </span>

                    <button
                      type="button"
                      className="ms-icon-btn"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(habit))}
                      aria-label={`Edit ${habit.title}`}
                      title="Edit habit"
                    >
                      <Pencil size={14} />
                    </button>

                    <button
                      type="button"
                      className="ms-icon-btn is-danger"
                      onClick={() => onDeleteHabit(habit.id)}
                      aria-label={`Delete ${habit.title}`}
                      title="Delete habit"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {isEditing && (
                  <div className="ms-edit-drawer">
                    <input
                      className="ms-input"
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Habit title"
                    />
                    <div className="ms-form-subrow" style={{ marginTop: 0 }}>
                      <select
                        className="ms-select"
                        value={editCategory}
                        onChange={(e) => setEditCategory(e.target.value)}
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        className="ms-input"
                        type="text"
                        value={editNote}
                        onChange={(e) => setEditNote(e.target.value)}
                        placeholder="Optional cue"
                        style={{ flex: 1, minWidth: '180px' }}
                      />
                    </div>
                    <div className="ms-edit-footer">
                      <button
                        type="button"
                        className="ms-btn-soft"
                        onClick={() => setEditingId(null)}
                      >
                        <X size={14} /> Cancel
                      </button>
                      <button
                        type="button"
                        className="ms-btn-sage"
                        onClick={() => handleSaveEdit(habit.id)}
                      >
                        <Save size={14} /> Save changes
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default HabitsPage;
