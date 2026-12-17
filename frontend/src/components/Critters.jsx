import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const INK = '#4A352C';
const Eye = ({ x, y }) => <circle className="kw-eye" cx={x} cy={y} r="3" fill={INK} />;

/* Original SVG animals. Decorative only: no app state, no API. */
const Critters = () => {
  const root = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const ctx = gsap.context(() => {
      gsap.to('.kw-eye', { scaleY: 0.1, transformOrigin: '50% 50%', duration: 0.09, yoyo: true, repeat: -1, repeatDelay: 2.8 });
      gsap.timeline({ repeat: -1 })
        .fromTo('.kw-duck', { x: -90 }, { x: () => innerWidth - 220, duration: 22, ease: 'none' })
        .set('.kw-duck svg', { scaleX: -1 })
        .to('.kw-duck', { x: -90, duration: 22, ease: 'none' })
        .set('.kw-duck svg', { scaleX: 1 });
      gsap.to('.kw-duck svg', { rotation: 7, y: -3, duration: 0.28, yoyo: true, repeat: -1, transformOrigin: '50% 100%' });
      gsap.to('.kw-cat', { y: 7, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.kw-bee', { keyframes: { x: [0, -60, 20, -30, 0], y: [0, 40, 80, 30, 0] }, duration: 9, repeat: -1, ease: 'sine.inOut' });
      gsap.to('.kw-wing', { scaleY: 0.4, transformOrigin: '50% 100%', duration: 0.08, yoyo: true, repeat: -1 });
    }, root);
    return () => ctx.revert();
  }, []);

  const hop = (e) => gsap.fromTo(e.currentTarget, { y: -34 }, { y: 0, duration: 0.8, ease: 'bounce.out' });

  return (
    <div ref={root} aria-hidden="true">
      <div className="kw-duck" onClick={hop}>
        <svg width="62" height="56" viewBox="0 0 62 56">
          <path d="M22 50v5M36 50v5" stroke="#E8913A" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="28" cy="38" rx="25" ry="15" fill="#FFD966" stroke={INK} strokeWidth="2" />
          <circle cx="42" cy="18" r="14" fill="#FFD966" stroke={INK} strokeWidth="2" />
          <path d="M53 18l9 4-9 5z" fill="#E8913A" />
          <path d="M14 36q10 12 22 0" fill="none" stroke={INK} strokeWidth="2" />
          <Eye x={45} y={15} />
        </svg>
      </div>
      <div className="kw-cat" onClick={hop}>
        <svg width="84" height="50" viewBox="0 0 84 50">
          <path d="M12 46V6l18 12h24L72 6v40z" fill="#F4C58A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <Eye x={30} y={30} />
          <Eye x={54} y={30} />
          <path d="M37 36q5 6 5 0q0 6 5 0" fill="none" stroke={INK} strokeWidth="2" />
          <ellipse cx="18" cy="45" rx="9" ry="5" fill="#FFF4DC" stroke={INK} strokeWidth="2" />
          <ellipse cx="66" cy="45" rx="9" ry="5" fill="#FFF4DC" stroke={INK} strokeWidth="2" />
        </svg>
      </div>
      <div className="kw-bee" onClick={hop}>
        <svg width="40" height="34" viewBox="0 0 40 34">
          <ellipse className="kw-wing" cx="18" cy="9" rx="8" ry="9" fill="#CBE8F8" stroke={INK} />
          <ellipse cx="20" cy="21" rx="17" ry="11" fill="#FFD966" stroke={INK} strokeWidth="2" />
          <path d="M15 11v20M23 11v20" stroke={INK} strokeWidth="4" />
          <Eye x={31} y={19} />
        </svg>
      </div>
    </div>
  );
};

export default Critters;
