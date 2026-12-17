import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

const PRESETS = [
  { label: '5m', seconds: 5 * 60 },
  { label: '15m', seconds: 15 * 60 },
  { label: '25m', seconds: 25 * 60 },
];

const formatClock = (totalSeconds) => {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
};

const FocusTimer = () => {
  const [selectedSeconds, setSelectedSeconds] = useState(15 * 60);
  const [remaining, setRemaining] = useState(15 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;

    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [running]);

  const choosePreset = (seconds) => {
    setRunning(false);
    setSelectedSeconds(seconds);
    setRemaining(seconds);
  };

  const reset = () => {
    setRunning(false);
    setRemaining(selectedSeconds);
  };

  return (
    <section className="ms-timer-card ms-anim">
      <div className="ms-card-head" style={{ marginBottom: '4px' }}>
        <h2 className="ms-card-title">Focus session</h2>
        <div className="ms-chips">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className={`ms-chip ${selectedSeconds === p.seconds ? 'is-lavender-active' : ''}`}
              onClick={() => choosePreset(p.seconds)}
              style={{ padding: '3px 10px', fontSize: '12px' }}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="ms-timer-clock">{formatClock(remaining)}</div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button
          type="button"
          className="ms-btn-sage"
          onClick={() => setRunning((prev) => !prev)}
          style={{ padding: '8px 15px', fontSize: '13px' }}
        >
          {running ? <Pause size={14} /> : <Play size={14} />}
          {running ? 'Pause' : remaining === 0 ? 'Restart' : 'Start'}
        </button>

        <button
          type="button"
          className="ms-btn-soft"
          onClick={reset}
          aria-label="Reset timer"
        >
          <RotateCcw size={14} /> Reset
        </button>
      </div>
    </section>
  );
};

export default FocusTimer;
