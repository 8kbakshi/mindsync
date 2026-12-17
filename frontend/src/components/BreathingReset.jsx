import { useEffect, useState } from 'react';
import { Wind } from 'lucide-react';

const PHASES = [
  { label: 'Breathe in', duration: 4, state: 'inhale' },
  { label: 'Hold gently', duration: 4, state: 'inhale' },
  { label: 'Breathe out', duration: 4, state: 'exhale' },
];

const BreathingReset = () => {
  const [active, setActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].duration);

  useEffect(() => {
    if (!active) return undefined;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhaseIndex((idx) => {
          const next = (idx + 1) % PHASES.length;
          return next;
        });
        return PHASES[(phaseIndex + 1) % PHASES.length].duration;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [active, phaseIndex]);

  const currentPhase = PHASES[phaseIndex];

  const handleToggle = () => {
    if (active) {
      setActive(false);
      setPhaseIndex(0);
      setSecondsLeft(PHASES[0].duration);
    } else {
      setActive(true);
    }
  };

  return (
    <section className="ms-breath-card ms-anim">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div
          className={`ms-breath-orb ${
            active ? (currentPhase.state === 'inhale' ? 'is-inhale' : 'is-exhale') : ''
          }`}
          aria-hidden="true"
        />
        <div>
          <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--ink-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Wind size={15} color="#B3345F" />
            <span>{active ? currentPhase.label : 'Calm breath'}</span>
          </div>
          <p style={{ margin: '2px 0 0', fontSize: '13px', color: 'var(--ink-secondary)' }}>
            {active ? `${secondsLeft}s · steady pace` : 'A quick 4-4-4 reset anytime.'}
          </p>
        </div>
      </div>

      <button
        type="button"
        className="ms-btn-soft"
        onClick={handleToggle}
      >
        {active ? 'Stop' : 'Start'}
      </button>
    </section>
  );
};

export default BreathingReset;
