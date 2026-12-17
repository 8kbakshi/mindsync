import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initScrollTriggers = (scopeEl) => {
  if (!scopeEl) return () => {};

  const ctx = gsap.context(() => {
    // Immediate entrance elements above the fold
    const immediate = gsap.utils.toArray('.ms-anim');
    if (immediate.length) {
      gsap.from(immediate, {
        y: 16,
        opacity: 0,
        duration: 0.48,
        stagger: 0.055,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }

    // Viewport-triggered scroll reveals
    const revealEls = gsap.utils.toArray('.ms-reveal');
    revealEls.forEach((el, index) => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.62,
          delay: (index % 3) * 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    // Scrubbed subtle parallax drift on decorative collage / cards
    const parallaxEls = gsap.utils.toArray('.ms-scroll-float');
    parallaxEls.forEach((el) => {
      gsap.to(el, {
        y: -18,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.7,
        },
      });
    });

    // Scroll-triggered width fill for progress bars
    const barEls = gsap.utils.toArray('.ms-bar-fill');
    barEls.forEach((bar) => {
      const targetWidth = bar.dataset.width || '0%';
      gsap.fromTo(
        bar,
        { width: '0%' },
        {
          width: targetWidth,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bar,
            start: 'top 92%',
            once: true,
          },
        }
      );
    });
  }, scopeEl);

  return () => ctx.revert();
};
