import { useEffect, useState } from 'react';

/* Page-themed header strip. Visual only. */
const THEMES = {
  home: ['my cozy corner', ['🌻', '🧸', '🕯️', '📎', '🍋']],
  today: ['aaj ka planner', ['☀️', '☕', '⏰', '📝', '🥐']],
  habits: ['habit sticker jar', ['🌱', '💧', '📚', '🧘', '⭐']],
  notes: ['dear diary…', ['📔', '🖋️', '🌼', '💌', '🔖']],
  progress: ['little wins album', ['🏆', '📈', '🏅', '✨', '🎉']],
};

const PageDecor = ({ page }) => {
  const [caption, items] = THEMES[page] || THEMES.home;
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date();
      setDate((prev) => (prev.toDateString() === now.toDateString() ? prev : now));
    }, 30000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="kw-decor" key={page}>
      <div className="kw-date" aria-label={date.toDateString()}>
        <span>{date.toLocaleDateString('en-IN', { month: 'short' })}</span>
        <b>{date.getDate()}</b>
      </div>
      <p>{caption}</p>
      <div className="kw-stickers" aria-hidden="true">
        {items.map((s) => <span key={s}>{s}</span>)}
      </div>
    </div>
  );
};

export default PageDecor;
