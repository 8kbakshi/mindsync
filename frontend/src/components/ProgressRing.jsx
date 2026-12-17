const ProgressRing = ({ value = 0, size = 76, strokeWidth = 7, color = '#3A7C63', trackColor = '#E2F0E8', label = '' }) => {
  const safeValue = Math.max(0, Math.min(100, Number(value) || 0));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeValue / 100) * circumference;

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px' }}>
      <div style={{ position: 'relative', width: size, height: size, flexShrink: 0 }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 0.55s ease' }}
          />
        </svg>
        <span
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: size >= 80 ? '16px' : '13.5px',
            fontWeight: 600,
            color: 'var(--ink-primary)',
          }}
        >
          {safeValue}%
        </span>
      </div>
      {label && (
        <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--ink-secondary)' }}>
          {label}
        </span>
      )}
    </div>
  );
};

export default ProgressRing;
