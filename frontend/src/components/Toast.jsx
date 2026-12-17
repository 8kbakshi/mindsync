import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CheckCircle2, Info } from 'lucide-react';

const Toast = ({ toast }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!toast || !ref.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 18, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }
      );
    }, ref);
    return () => ctx.revert();
  }, [toast]);

  if (!toast) return null;

  return (
    <div
      ref={ref}
      className={`ms-toast ${toast.tone === 'lavender' ? 'is-lavender' : 'is-sage'}`}
      role="status"
      aria-live="polite"
    >
      {toast.tone === 'lavender' ? <Info size={15} /> : <CheckCircle2 size={15} />}
      <span>{toast.message}</span>
    </div>
  );
};

export default Toast;
