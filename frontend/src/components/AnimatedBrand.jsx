import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';

const AnimatedBrand = () => {
  const navigate = useNavigate();
  const rootRef = useRef(null);
  const textRef = useRef(null);
  const strokeRef = useRef(null);

  const playWriteAnimation = () => {
    const textEl = textRef.current;
    const pathEl = strokeRef.current;
    if (!textEl || !pathEl) return;

    const length = pathEl.getTotalLength();
    gsap.killTweensOf([textEl, pathEl]);

    gsap.set(textEl, {
      clipPath: 'inset(0 100% 0 0)',
      opacity: 0.2,
      y: 4,
    });
    gsap.set(pathEl, {
      strokeDasharray: length,
      strokeDashoffset: length,
      opacity: 0.95,
    });

    const tl = gsap.timeline();
    tl.to(textEl, {
      clipPath: 'inset(0 0% 0 0)',
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power2.out',
    }).to(
      pathEl,
      {
        strokeDashoffset: 0,
        duration: 0.85,
        ease: 'power2.inOut',
      },
      '-=0.72'
    );
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      playWriteAnimation();
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="ms-brand-wrap"
      onClick={() => {
        playWriteAnimation();
        navigate('/');
      }}
      title="Mind Sync"
    >
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="11" fill="#FFF0B8" />
        <circle cx="14.5" cy="18" r="6" stroke="#D9940B" strokeWidth="2.3" />
        <circle cx="21.5" cy="18" r="6" stroke="#F26B4B" strokeWidth="2.3" />
      </svg>

      <div className="ms-cursive-box">
        <span ref={textRef} className="ms-cursive-title">
          Mind Sync
        </span>
        <svg className="ms-cursive-stroke" viewBox="0 0 140 12" fill="none" aria-hidden="true">
          <path
            ref={strokeRef}
            d="M3 8.5C34 3.5 64 11 96 6C114 3.2 126 5.5 137 4.2"
            stroke="url(#mindSyncUnderline)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient
              id="mindSyncUnderline"
              x1="0"
              y1="0"
              x2="140"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#D9940B" />
              <stop offset="52%" stopColor="#6C5CE7" />
              <stop offset="100%" stopColor="#F26B4B" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default AnimatedBrand;
