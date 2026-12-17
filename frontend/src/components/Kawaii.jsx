import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import Critters from './Critters';

const LINES = ['hii! main Mochi chick hoon 🐥', 'ek chhota step bhi kaafi hai', 'paani piya? (｡•ᴗ•｡)', 'you are doing great ✿', 'thoda stretch kar lo ☁'];
const CARDS = '.ms-card,.ms-metric-card,.ms-pin-tile,.ms-story-card,.ms-bento-link,.ms-note-card';

const burst = (x, y, n = 6) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i += 1) {
    const el = document.createElement('span');
    el.className = 'kw-bit';
    el.textContent = ['🌼', '🍋', '✦', '🐝', '⭐'][i % 5];
    el.style.color = ['#E0A200', '#E8853A', '#4F93BD'][i % 3];
    document.body.appendChild(el);
    gsap.fromTo(el, { x, y, scale: 0.4 }, {
      x: x + gsap.utils.random(-90, 90), y: y + gsap.utils.random(-110, 30),
      rotation: gsap.utils.random(-90, 90), scale: 1.2, opacity: 0, duration: 0.9,
      ease: 'power2.out', onComplete: () => el.remove(),
    });
  }
};

/* Visual layer only: no API calls and no app state. */
const Kawaii = () => {
  const skyRef = useRef(null);
  const petRef = useRef(null);
  const [say, setSay] = useState(LINES[0]);

  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: 0, y: 0 };
    const mat = (color) => new THREE.MeshToonMaterial({ color });
    const ball = (r, color, x, y, z, parent) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), mat(color));
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };
    const stage = (host, w, h, z) => {
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(w, h);
      host.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
      camera.position.z = z;
      const sun = new THREE.DirectionalLight(0xffffff, 1.6);
      sun.position.set(2, 4, 5);
      scene.add(sun, new THREE.AmbientLight(0xffffff, 1.5));
      return { renderer, scene, camera };
    };

    let sky;
    let pet;
    try {
      sky = stage(skyRef.current, innerWidth, innerHeight, 14);
      pet = stage(petRef.current, petRef.current.clientWidth, petRef.current.clientHeight, 5.2);
    } catch {
      sky?.renderer.dispose();
      return undefined; // no WebGL: app works as normal
    }

    const heart = new THREE.Shape();
    heart.moveTo(0, -0.6);
    heart.bezierCurveTo(-1.1, 0.1, -0.55, 0.95, 0, 0.35);
    heart.bezierCurveTo(0.55, 0.95, 1.1, 0.1, 0, -0.6);
    const star = new THREE.Shape();
    for (let i = 0; i < 10; i += 1) {
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      const r = i % 2 ? 0.3 : 0.65;
      star[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    const shapes = [heart, star].map((s) => new THREE.ExtrudeGeometry(s, { depth: 0.2, bevelSize: 0.1, bevelThickness: 0.1 }));
    const floaters = Array.from({ length: 16 }, (_, i) => {
      const m = new THREE.Mesh(shapes[i % 2], mat(['#FFD84D', '#FFB86B', '#FFF3B0', '#AFD8F2'][i % 4]));
      m.position.set((i % 2 ? 1 : -1) * gsap.utils.random(5, 11), gsap.utils.random(-7, 7), gsap.utils.random(-5, 0));
      m.scale.setScalar(gsap.utils.random(0.35, 0.75));
      sky.scene.add(m);
      return m;
    });

    const mochi = new THREE.Group();
    pet.scene.add(mochi);
    ball(1.15, '#FFE066', 0, 0, 0, mochi).scale.set(1.1, 0.95, 1);
    [-1, 1].forEach((s) => {
      ball(0.34, '#FFE066', s * 0.72, 0.95, 0, mochi);
      ball(0.23, '#FFFEF8', s * 0.72, 0.99, 0.18, mochi);
      ball(0.1, '#4A352C', s * 0.72, 0.99, 0.39, mochi);
      ball(0.17, '#F7A58C', s * 0.66, -0.16, 0.92, mochi).scale.set(1, 0.6, 0.4);
    });
    ball(0.17, '#F59A23', 0, -0.14, 1.13, mochi).scale.set(1.5, 0.7, 1);

    let frame;
    const tick = (t) => {
      const s = calm ? 0 : t / 1000;
      floaters.forEach((m, i) => {
        m.rotation.y = s * 0.5 + i;
        m.position.y += calm ? 0 : 0.006;
        if (m.position.y > 8) m.position.y = -8;
      });
      sky.camera.position.x += (mouse.x * 0.8 - sky.camera.position.x) * 0.04;
      mochi.position.y = Math.sin(s * 2) * 0.08 - 0.1;
      mochi.rotation.y += (mouse.x * 0.6 - mochi.rotation.y) * 0.08;
      mochi.rotation.x += (mouse.y * 0.3 - mochi.rotation.x) * 0.08;
      sky.renderer.render(sky.scene, sky.camera);
      pet.renderer.render(pet.scene, pet.camera);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    const hop = () => gsap.fromTo(mochi.scale, { x: 1.2, y: 0.75 }, { x: 1, y: 1, duration: 0.8, ease: 'elastic.out(1,0.35)' });
    let card;
    const reset = () => {
      if (card) gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.5 });
      card = null;
    };
    const move = (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.y = (e.clientY / innerHeight) * 2 - 1;
      if (calm || e.pointerType !== 'mouse') return;
      const next = e.target.closest?.(CARDS);
      if (next !== card) reset();
      // skip tilting anything that holds form fields
      if (!next || next.querySelector('input,textarea,select')) return;
      card = next;
      const r = card.getBoundingClientRect();
      gsap.to(card, {
        rotationY: ((e.clientX - r.left) / r.width - 0.5) * 6,
        rotationX: -((e.clientY - r.top) / r.height - 0.5) * 6,
        transformPerspective: 800, duration: 0.4,
      });
    };
    const click = (e) => {
      const hit = e.target.closest?.('button,a,.ms-chip');
      if (!hit) return;
      burst(e.clientX, e.clientY);
      if (!calm) gsap.fromTo(hit, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1,0.4)', clearProps: 'scale' });
    };
    // celebrate whenever the app shows its own toast
    const watch = new MutationObserver((list) => {
      if (list.some((m) => [...m.addedNodes].some((n) => n.matches?.('.ms-toast')))) {
        hop();
        burst(innerWidth - 80, innerHeight - 100, 14);
        setSay('yayy! ho gaya 🌼');
      }
    });
    watch.observe(document.body, { childList: true, subtree: true });
    const resize = () => {
      sky.renderer.setSize(innerWidth, innerHeight);
      sky.camera.aspect = innerWidth / innerHeight;
      sky.camera.updateProjectionMatrix();
    };
    const btn = petRef.current;
    btn.addEventListener('click', hop);
    addEventListener('pointermove', move);
    addEventListener('click', click, true);
    addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      reset();
      btn.removeEventListener('click', hop);
      removeEventListener('pointermove', move);
      removeEventListener('click', click, true);
      removeEventListener('resize', resize);
      [sky, pet].forEach(({ renderer }) => {
        renderer.dispose();
        renderer.domElement.remove();
      });
    };
  }, []);

  useEffect(() => {
    if (!say) return undefined;
    const id = setTimeout(() => setSay(''), 3000);
    return () => clearTimeout(id);
  }, [say]);

  return (
    <>
      <Critters />
      <div ref={skyRef} className="kw-sky" aria-hidden="true" />
      {say && <div className="kw-say" role="status">{say}</div>}
      <button
        type="button"
        ref={petRef}
        className="kw-pet"
        aria-label="Mochi se baat karo"
        onClick={() => setSay(LINES[Math.floor(Math.random() * LINES.length)])}
      />
    </>
  );
};

export default Kawaii;
