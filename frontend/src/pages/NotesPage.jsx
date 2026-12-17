import { useEffect, useMemo, useRef, useState } from 'react';
import { Pencil, Plus, Save, Search, Trash2, X } from 'lucide-react';
import { MOODS } from '../utils/dateTrail';
import { initScrollTriggers } from '../utils/scrollReveal';

const MOOD_DOT_COLORS = {
  Calm: '#3B6B8E',
  Gentle: '#8A6310',
  Focused: '#574896',
  Tired: '#88671D',
  Restless: '#B5573D',
};

const NotesPage = ({ notes, onCreateNote, onUpdateNote, onDeleteNote }) => {
  const pageRef = useRef(null);

  const [mood, setMood] = useState('Calm');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [moodFilter, setMoodFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editMood, setEditMood] = useState('Calm');
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    return initScrollTriggers(pageRef.current);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSubmitting(true);
    const ok = await onCreateNote({ mood, title, content });
    setSubmitting(false);
    if (ok) {
      setTitle('');
      setContent('');
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditMood(item.mood || 'Calm');
    setEditTitle(item.title || '');
    setEditContent(item.content || '');
  };

  const handleSaveEdit = async (id) => {
    if (!editContent.trim()) return;
    const ok = await onUpdateNote(id, {
      mood: editMood,
      title: editTitle,
      content: editContent,
    });
    if (ok) {
      setEditingId(null);
    }
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((n) => {
      const moodOk = moodFilter === 'All' || n.mood === moodFilter;
      const queryOk =
        !q ||
        (n.title || '').toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q);
      return moodOk && queryOk;
    });
  }, [notes, moodFilter, searchQuery]);

  return (
    <div ref={pageRef}>
      <div className="ms-page-head ms-anim">
        <div>
          <h1 className="ms-page-title">Notes</h1>
          <p className="ms-page-sub">
            Capture thoughts, mood check-ins, and personal reminders.
          </p>
        </div>
      </div>

      <form className="ms-card ms-anim" onSubmit={handleSubmit}>
        <div className="ms-chips" style={{ marginBottom: '12px' }}>
          {MOODS.map((m) => (
            <button
              key={m}
              type="button"
              className={`ms-chip ${mood === m ? 'is-lavender-active' : ''}`}
              onClick={() => setMood(m)}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: MOOD_DOT_COLORS[m],
                }}
              />
              {m}
            </button>
          ))}
        </div>

        <input
          className="ms-input"
          type="text"
          placeholder="Short title (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          style={{ marginBottom: '10px' }}
        />

        <textarea
          className="ms-textarea"
          placeholder="Write a thought or reflection..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          maxLength={600}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '12px',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: 'var(--ink-muted)',
            }}
          >
            {content.length}/600
          </span>

          <button
            type="submit"
            className="ms-btn-lavender"
            disabled={submitting || !content.trim()}
          >
            <Plus size={15} />
            {submitting ? 'Saving...' : 'Save note'}
          </button>
        </div>
      </form>

      <div className="ms-toolbar ms-anim">
        <div className="ms-chips" role="tablist" aria-label="Filter by mood">
          {['All', ...MOODS].map((m) => (
            <button
              key={m}
              type="button"
              className={`ms-chip ${moodFilter === m ? 'is-lavender-active' : ''}`}
              onClick={() => setMoodFilter(m)}
            >
              {m}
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
            placeholder="Search notes..."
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

      {filteredNotes.length === 0 ? (
        <div className="ms-empty ms-reveal">
          <p style={{ margin: '0 0 4px', fontWeight: 600, color: 'var(--ink-primary)' }}>
            {notes.length === 0 ? 'No notes saved yet.' : 'No notes match your filter.'}
          </p>
          <p style={{ margin: 0, fontSize: '13.5px' }}>
            {notes.length === 0
              ? 'Write your first note using the form above.'
              : 'Try another mood tag or clear the search input.'}
          </p>
        </div>
      ) : (
        <div className="ms-pinboard">
          {filteredNotes.map((item) => {
            const isEditing = editingId === item.id;
            const moodName = item.mood || 'Calm';

            return (
              <article key={item.id} className={`ms-note-card mood-${moodName}`}>
                <div className="ms-note-head">
                  <span className={`ms-mood-tag mood-${moodName}`}>{moodName}</span>
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <button
                      type="button"
                      className="ms-icon-btn"
                      onClick={() => (isEditing ? setEditingId(null) : startEdit(item))}
                      aria-label="Edit note"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      className="ms-icon-btn is-danger"
                      onClick={() => onDeleteNote(item.id)}
                      aria-label="Delete note"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {isEditing ? (
                  <div className="ms-edit-drawer" style={{ marginTop: '4px' }}>
                    <select
                      className="ms-select"
                      value={editMood}
                      onChange={(e) => setEditMood(e.target.value)}
                    >
                      {MOODS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                    <input
                      className="ms-input"
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      placeholder="Short title (optional)"
                    />
                    <textarea
                      className="ms-textarea"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                    />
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
                        className="ms-btn-lavender"
                        onClick={() => handleSaveEdit(item.id)}
                      >
                        <Save size={14} /> Save
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {item.title && <h3 className="ms-note-title">{item.title}</h3>}
                    <p className="ms-note-body">{item.content}</p>
                  </>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default NotesPage;
